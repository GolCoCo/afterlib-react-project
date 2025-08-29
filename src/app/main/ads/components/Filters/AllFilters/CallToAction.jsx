import React, { useState, useRef } from 'react';
import {Box, useMediaQuery, useTheme} from '@mui/material';
import {ArrowForwardIcon, CursorFilterIcon, CursorIcon} from 'app/shared-components/svgs';
import {HoverMenu, StyledMenuItem, StyledScrollBox} from 'app/shared-components/StyleMenuComponents';
import { useSelector } from 'react-redux';
import {selectAdsFilters, setCTAFilter} from '../../../store/filterSlice';
import {ThemeColor} from '../util';
import StyledIcon from 'app/shared-components/StyledIcon';
import StyledCheckboxFilterMenuItem from 'app/shared-components/Filters/StyledCheckboxFilterMenuItem';

export const actionsList = [
	{
		id: 2,
		value: 'SHOP_NOW',
		label: 'Shop Now',
	},
	{
		id: 15,
		value: 'LEARN_MORE',
		label: 'Learn More',
	},
	{
		id: 1,
		value: 'LIKE_PAGE',
		label: 'Like Page',
	},
	{
		id: 16,
		value: 'SIGN_UP',
		label: 'Sign up',
	},
	{
		id: 41,
		value: 'GET_OFFER',
		label: 'Get Offer',
	},
];

const CallToActionMenuItem = ({format, disabled, cta}) => {
	return (
		<StyledCheckboxFilterMenuItem
			item={format}
			disabled={disabled}
			list={cta}
			setFilter={setCTAFilter}
		></StyledCheckboxFilterMenuItem>
	);
};

const MenuCard = () => {
	const {cta} = useSelector(selectAdsFilters);

	return (
		<Box className="p-4">
			{actionsList.map((format, key) => (
				<CallToActionMenuItem format={format} key={key} cta={cta} />
			))}
		</Box>
	);
};

export const CallToActionMenu = ({open, handleClose, anchorEl, parentMenuItemRef, ...props}) => {
	return <HoverMenu {...{open, handleClose, anchorEl, parentMenuItemRef, ...props}} MenuCard={() => <MenuCard />} />;
};

const CallToActionFilter = React.memo(({active = false}) => {
	const {cta} = useSelector(selectAdsFilters);
	const theme = useTheme();
	const [open, setOpen] = useState(false);
	const [callToActionStyle, setCallToActionStyle] = useState('left-[-16px] sm:left-[266px]');

	const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
	const callToActionFilterRef = useRef(null);

	const handleTooltipOpen = () => {
		setOpen(true);
	};

	const handleTooltipClose = () => {
		setOpen(false);
	};

	const handleHover = () => {
		const callToActionFilterRect = callToActionFilterRef.current.getBoundingClientRect();
		const windowWidth = window.innerWidth;

		if (windowWidth - callToActionFilterRect.right < 300) {
			setCallToActionStyle('right-[-16px] sm:right-[266px]');
		} else {
			setCallToActionStyle('left-[-16px] sm:left-[266px]');
		}
	};

	return (
		<Box className="group" ref={callToActionFilterRef}>
			<StyledMenuItem
				className="flex items-center justify-between"
				id="format-list-menu"
				aria-haspopup="true"
				onClick={handleTooltipOpen}
				onMouseEnter={handleHover}
			>
				<Box className="flex items-center justify-between w-full">
					<Box className="flex items-center space-x-10 font-medium">
						<span className="relative flex items-center justify-center w-20 h-20">
							<StyledIcon active={active}>
								<CursorFilterIcon stroke={ThemeColor('primary')} />
							</StyledIcon>
						</span>
						<span>Call To Action</span>
					</Box>
					<Box className="mx-8">
						<ArrowForwardIcon />
					</Box>
				</Box>
				<StyledScrollBox
					className={`${callToActionStyle} top-[32px] sm:top-[-12px] pt-[4px] w-0 group-hover:w-max scale-95 group-hover:scale-100 opacity-0 group-hover:opacity-100 transition-all overflow-hidden`}
				>
					<Box className="menu-card group-hover:p-[4px_8px] group-hover:m-[4px_4px_2px] border dark:border-transparent min-w-[298px]">
						<Box className="menu-body">
							<MenuCard />
						</Box>
					</Box>
				</StyledScrollBox>
			</StyledMenuItem>
		</Box>
	);
});

export default CallToActionFilter;
