import React, { useState, useRef } from 'react';
import {Box, useMediaQuery, useTheme} from '@mui/material';
import { ArrowForwardIcon, ShopFilterIcon } from 'app/shared-components/svgs';
import {HoverMenu, StyledMenuItem, StyledScrollBox} from 'app/shared-components/StyleMenuComponents';
import {selectAdsFilters, setPublisherFilter} from '../../../store/filterSlice';
import { useSelector } from 'react-redux';
import {ThemeColor} from '../util';
import StyledIcon from 'app/shared-components/StyledIcon';
import StyledCheckboxFilterMenuItem from 'app/shared-components/Filters/StyledCheckboxFilterMenuItem';

const platFormList = [
	{
		id: 1,
		value: 'fa',
		label: 'Facebook',
	},
	{
		id: 2,
		value: 'in',
		label: 'Instagram',
	},
	{
		id: 3,
		value: 'au',
		label: 'Audience Network',
	},
	{
		id: 4,
		value: 'me',
		label: 'Messenger',
	},
];

const PlatformMenuItem = ({platform, disabled, publisherPlatform}) => {
	return (
		<StyledCheckboxFilterMenuItem
			item={platform}
			disabled={disabled}
			list={publisherPlatform}
			setFilter={setPublisherFilter}
		></StyledCheckboxFilterMenuItem>
	);
};

const MenuCard = () => {
	const {publisherPlatform} = useSelector(selectAdsFilters);

	return (
		<Box className="p-4">
			{platFormList.map((platform, key) => (
				<PlatformMenuItem platform={platform} key={key} publisherPlatform={publisherPlatform} />
			))}
		</Box>
	);
};

export const PublisherPlatformMenu = ({open, handleClose, anchorEl, parentMenuItemRef, ...props}) => {
	return <HoverMenu {...{open, handleClose, anchorEl, parentMenuItemRef, ...props}} MenuCard={() => <MenuCard />} />;
};

const PublisherPlatformFilter = React.memo(({active = false}) => {
	const {publisherPlatform} = useSelector(selectAdsFilters);
	const theme = useTheme();
	const [open, setOpen] = useState(false);
	const [publisherStyle, setPublisherStyle] = useState('left-[-16px] sm:left-[266px]');

	const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
	const publisherFilterRef = useRef(null);

	const handleTooltipOpen = () => {
		setOpen(true);
	};

	const handleTooltipClose = () => {
		setOpen(false);
	};

	const handleHover = () => {
		const publisherFilterRect = publisherFilterRef.current.getBoundingClientRect();
		const windowWidth = window.innerWidth;

		if (windowWidth - publisherFilterRect.right < 300) {
			setPublisherStyle('right-[-16px] sm:right-[266px]');
		} else {
			setPublisherStyle('left-[-16px] sm:left-[266px]');
		}
	};

	return (
		<Box className="group" ref={publisherFilterRef}>
			<StyledMenuItem
				className="flex items-center justify-between"
				id="platform-list-menu"
				aria-haspopup="true"
				onClick={handleTooltipOpen}
				onMouseEnter={handleHover}
			>
				<Box className="flex items-center justify-between w-full">
					<Box className="flex items-center space-x-10 font-medium">
						<span className="flex items-center justify-center w-20 h-20 relative">
							<StyledIcon active={active}>
								<ShopFilterIcon stroke={ThemeColor('primary')} />
							</StyledIcon>
						</span>
						<span>Publisher Platform</span>
					</Box>
					<Box className="mx-8">
						<ArrowForwardIcon />
					</Box>
				</Box>
				<StyledScrollBox
					className={`${publisherStyle} top-[32px] sm:top-[-12px] pt-[4px] w-0 group-hover:w-max scale-95 group-hover:scale-100 opacity-0 group-hover:opacity-100 transition-all overflow-hidden`}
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

export default PublisherPlatformFilter;
