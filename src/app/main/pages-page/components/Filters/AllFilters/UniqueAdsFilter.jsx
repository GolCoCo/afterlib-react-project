import React, { useState, useRef } from 'react';
import {ArrowForwardIcon, UniqueIcon} from 'app/shared-components/svgs';
import {HoverMenu, StyledMenuItem, StyledScrollBox} from 'app/shared-components/StyleMenuComponents';
import {pageInitialState, selectPagesFilter, setRangeFilter} from '../../../store/filterSlice';
import { useSelector } from 'react-redux';
import { Box, useMediaQuery } from '@mui/material';
import StyledIcon from 'app/shared-components/StyledIcon';
import { makeKiroText } from 'app/utils';
import {useTheme} from '@mui/material/styles';
import UniqueAdsFilterMenuCard from 'app/shared-components/Filters/UniqueAdsFilterMenuCard';

const MenuCard = () => {
	const {uniqueAds} = useSelector(selectPagesFilter);
	const initialState = [pageInitialState.uniqueAds[0], pageInitialState.uniqueAds[1]];

	return (
		<UniqueAdsFilterMenuCard uniqueAds={uniqueAds} initialState={initialState} setRangeFilter={setRangeFilter} filterName="uniqueAds"></UniqueAdsFilterMenuCard>
	);
};
export const UniqueAdsFilterMenu = ({open, handleClose, anchorEl, parentMenuItemRef, ...props}) => {
	return <HoverMenu {...{open, handleClose, anchorEl, parentMenuItemRef, ...props}} MenuCard={() => <MenuCard />} />;
};

export default function UniqueAdsFilter({active = false}) {
	const {uniqueAds} = useSelector(selectPagesFilter);
	const theme = useTheme();
	const [open, setOpen] = useState(false);
	const [uniqueAdsStyle, setUniqueAdsStyle] = useState('left-[-16px] sm:left-[286px]');

	const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

	const uniqueAdsFilterRef = useRef(null);

	const handleTooltipOpen = () => {
		setOpen(true);
	};

	const handleTooltipClose = () => {
		setOpen(false);
	};

	const handleHover = () => {
		const uniqueAdsFilterRect = uniqueAdsFilterRef.current.getBoundingClientRect();
		const windowWidth = window.innerWidth;

		if (windowWidth - uniqueAdsFilterRect.right < 300 && uniqueAdsFilterRect.left > 300) {
			setUniqueAdsStyle('right-[-16px] sm:right-[266px]');
		} else {
			setUniqueAdsStyle('left-[-16px] sm:left-[286px]');
		}
	};

	return (
		<Box className="group" ref={uniqueAdsFilterRef}>
			<StyledMenuItem
				className="flex items-center justify-between"
				id="unique-ads-menu-item"
				aria-haspopup="true"
				onClick={handleTooltipOpen}
				onMouseEnter={handleHover}
			>
				<Box className="flex items-center justify-between w-full">
					<Box className="flex items-center space-x-10">
						<span className="flex items-center justify-center w-20 h-20">
							<StyledIcon active={active}>
								<UniqueIcon stroke={theme.palette.text.primary} />
							</StyledIcon>
						</span>
						<span>
							Unique ads{' '}
							{active && `(${uniqueAds.map((item) => makeKiroText(item)).join(' - ')}${pageInitialState.uniqueAds[1] == uniqueAds[1] ? '+' : ''})`}
						</span>
					</Box>
					<Box>
						<ArrowForwardIcon />
					</Box>
				</Box>
				<StyledScrollBox
					className={`${uniqueAdsStyle} top-[32px] sm:top-[-12px] pt-[4px] w-0 group-hover:w-max scale-95 group-hover:scale-100 opacity-0 group-hover:opacity-100 transition-all overflow-hidden`}
				>
					<Box className="menu-card group-hover:p-[4px_8px] group-hover:m-[4px_4px_2px] w-[298px] border dark:border-transparent">
						<Box className="menu-body">
							<MenuCard />
						</Box>
					</Box>
				</StyledScrollBox>
			</StyledMenuItem>
		</Box>
	);
}
