import React, {useEffect, useState, useRef} from 'react';
import {ArrowForwardIcon, UniqueIcon} from 'app/shared-components/svgs';
import {HoverMenu, StyledMenuItem, StyledScrollBox} from 'app/shared-components/StyleMenuComponents';
import {adsFilterInitialState, selectAdsFilters, setRangeFilter} from '../../../../store/filterSlice';
import { useSelector } from 'react-redux';
import { Box, useMediaQuery } from '@mui/material';
import StyledIcon from 'app/shared-components/StyledIcon';
import { makeKiroText } from 'app/utils';
import {useTheme} from '@mui/material/styles';
import StyledHoverMenu from 'app/shared-components/StyledHoverMenu';
import UniqueAdsFilterMenuCard from 'app/shared-components/Filters/UniqueAdsFilterMenuCard';

const MenuCard = () => {
	const {pageUniqueAds} = useSelector(selectAdsFilters);
	const initialState = [adsFilterInitialState.pageUniqueAds[0], adsFilterInitialState.pageUniqueAds[1]];

	return (
		<UniqueAdsFilterMenuCard uniqueAds={pageUniqueAds} initialState={initialState} setRangeFilter={setRangeFilter} filterName="pageUniqueAds"></UniqueAdsFilterMenuCard>
	);
};
export const UniqueAdsFilterMenu = ({open, handleClose, anchorEl, parentMenuItemRef, ...props}) => {
	return <HoverMenu {...{open, handleClose, anchorEl, parentMenuItemRef, ...props}} MenuCard={() => <MenuCard />} />;
};

export default function UniqueAdsFilter({active = false, handleOpen}) {
	const {pageUniqueAds} = useSelector(selectAdsFilters);
	const [showSelection, setShowSelection] = useState(false);
	const theme = useTheme();
	const [open, setOpen] = useState(false);
	const [uniqueAdsStyle, setUniqueAdsStyle] = useState('left-[-16px] sm:left-[280px]');

	const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
	const uniqueAdsFilterRef = useRef(null);

	const handleTooltipOpen = () => {
		setOpen(true);
		handleOpen(true);
	};

	const handleTooltipClose = () => {
		setOpen(false);
		handleOpen(false);
	};

	const handleHover = () => {
		const uniqueAdsFilterRect = uniqueAdsFilterRef.current.getBoundingClientRect();
		const windowWidth = window.innerWidth;

		if (windowWidth - uniqueAdsFilterRect.right < 300) {
			setUniqueAdsStyle('right-[-16px] sm:right-[280px]');
		} else {
			setUniqueAdsStyle('left-[-16px] sm:left-[280px]');
		}
	};

	useEffect(() => {}, [open]);
	useEffect(() => {
		if (pageUniqueAds[0] > 0 || pageUniqueAds[1] < 1000) {
			setShowSelection(true);
		} else {
			setShowSelection(false);
		}
	}, [pageUniqueAds]);

	return (
		<Box
			sx={{
				'&:hover .scroll_menu_container': {
					opacity: 1,
					width: 'max-content',
					transform: 'scale(1)',
					overflow: 'visible !important',
				},
				'&:hover .scroll_menu_container > div': {
					padding: '4px 8px',
					margin: '4px 4px 2px',
				},
			}}
			ref={uniqueAdsFilterRef}
		>
			<StyledHoverMenu>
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
								<StyledIcon active={showSelection}>
									<UniqueIcon stroke={theme.palette.text.primary} />
								</StyledIcon>
							</span>
							<span>
								Unique ads{' '}
								{showSelection &&
									`(${pageUniqueAds.map((item) => makeKiroText(item)).join(' - ')}${
										adsFilterInitialState.pageUniqueAds[1] == pageUniqueAds[1] ? '+' : ''
									})`}
							</span>
						</Box>
						<Box className="mr-4">
							<ArrowForwardIcon />
						</Box>
					</Box>
					<StyledScrollBox
						className={`scroll_menu_container ${uniqueAdsStyle} top-[32px] sm:top-[-12px] pt-[4px] w-0 scale-95 opacity-0 transition-all overflow-hidden`}
					>
						<Box className="menu-card border dark:border-transparent min-w-[298px]">
							<Box className="menu-body">
								<MenuCard />
							</Box>
						</Box>
					</StyledScrollBox>
				</StyledMenuItem>
			</StyledHoverMenu>
		</Box>
	);
}
