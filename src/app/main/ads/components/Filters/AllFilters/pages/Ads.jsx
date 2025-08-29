import React, {useEffect, useState, useRef} from 'react';
import {ArrowForwardIcon, DuplicationIcon} from 'app/shared-components/svgs';
import {HoverMenu, StyledMenuItem, StyledScrollBox} from 'app/shared-components/StyleMenuComponents';
import {adsFilterInitialState, selectAdsFilters, setRangeFilter} from '../../../../store/filterSlice';
import { useSelector } from 'react-redux';
import {Box, useTheme, useMediaQuery} from '@mui/material';
import StyledIcon from 'app/shared-components/StyledIcon';
import {makeKiroText} from 'app/utils';
import StyledHoverMenu from 'app/shared-components/StyledHoverMenu';
import AdsFilterMenuCard from 'app/shared-components/Filters/AdsFilterMenuCard';

const MenuCard = () => {
	const {pageTotalAds} = useSelector(selectAdsFilters);
	const initialState = [adsFilterInitialState.pageTotalAds[0], adsFilterInitialState.pageTotalAds[1]];

	return (
		<AdsFilterMenuCard ads={pageTotalAds} initialState={initialState} setRangeFilter={setRangeFilter} filterName="pageTotalAds"></AdsFilterMenuCard>
	);
};

export const AdsFilterMenu = ({open, handleClose, anchorEl, parentMenuItemRef, ...props}) => {
	return <HoverMenu {...{open, handleClose, anchorEl, parentMenuItemRef, ...props}} MenuCard={() => <MenuCard />} />;
};

export default function AdsFilter({active = false, handleOpen}) {
	const {pageTotalAds} = useSelector(selectAdsFilters);
	const [showSelection, setShowSelection] = useState(false);
	const theme = useTheme();
	const [open, setOpen] = useState(false);
	const [adsStyle, setAdsStyle] = useState('left-[-16px] sm:left-[280px]');

	const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
	const adsFilterRef = useRef(null);

	const handleTooltipOpen = () => {
		setOpen(true);
		handleOpen(true);
	};

	const handleTooltipClose = () => {
		setOpen(false);
		handleOpen(false);
	};

	const handleHover = () => {
		const adsFilterRect = adsFilterRef.current.getBoundingClientRect();
		const windowWidth = window.innerWidth;

		if (windowWidth - adsFilterRect.right < 300) {
			setAdsStyle('right-[-16px] sm:right-[280px]');
		} else {
			setAdsStyle('left-[-16px] sm:left-[280px]');
		}
	};

	useEffect(() => {
		if (pageTotalAds[0] > 0 || pageTotalAds[1] < 10000) {
			setShowSelection(true);
		} else {
			setShowSelection(false);
		}
	}, [pageTotalAds]);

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
			ref={adsFilterRef}
		>
			<StyledHoverMenu>
				<StyledMenuItem
					className="flex items-center justify-between"
					id="ads-filter-menu-item"
					onClick={handleTooltipOpen}
					onMouseEnter={handleHover}
				>
					<Box className="flex items-center justify-between w-full">
						<Box className="flex items-center space-x-10">
							<span className="flex items-center justify-center w-20 h-20">
								<StyledIcon active={showSelection}>
									<DuplicationIcon stroke={theme.palette.text.primary} />
								</StyledIcon>
							</span>
							<span>
								Ads{' '}
								{showSelection &&
									`(${pageTotalAds.map((item) => makeKiroText(item)).join(' - ')}${
										adsFilterInitialState.pageTotalAds[1] == pageTotalAds[1] ? '+' : ''
									})`}
							</span>
						</Box>
						<Box className="mr-4">
							<ArrowForwardIcon />
						</Box>
					</Box>
					<StyledScrollBox
						className={`scroll_menu_container ${adsStyle} top-[32px] sm:top-[-12px] pt-[4px] w-0 scale-95 opacity-0 transition-all overflow-hidden`}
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
