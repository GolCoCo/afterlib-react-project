import React, { useState, useRef } from 'react';
import {ArrowForwardIcon, DuplicationIcon} from 'app/shared-components/svgs';
import {HoverMenu, StyledMenuItem, StyledScrollBox} from 'app/shared-components/StyleMenuComponents';
import {pageInitialState, selectPagesFilter, setRangeFilter} from '../../../store/filterSlice';
import { useSelector } from 'react-redux';
import {Box, useTheme, useMediaQuery} from '@mui/material';
import StyledIcon from 'app/shared-components/StyledIcon';
import { makeKiroText } from 'app/utils';
import AdsFilterMenuCard from 'app/shared-components/Filters/AdsFilterMenuCard';

const MenuCard = () => {
	const {ads} = useSelector(selectPagesFilter);
	const initialState = [pageInitialState.ads[0], pageInitialState.ads[1]];

	return (
		<AdsFilterMenuCard ads={ads} initialState={initialState} setRangeFilter={setRangeFilter} filterName="ads"></AdsFilterMenuCard>
	);
};

export const AdsFilterMenu = ({open, handleClose, anchorEl, parentMenuItemRef, ...props}) => {
	return <HoverMenu {...{open, handleClose, anchorEl, parentMenuItemRef, ...props}} MenuCard={() => <MenuCard />} />;
};

export default function AdsFilter({active = false}) {
	const {ads} = useSelector(selectPagesFilter);
	const theme = useTheme();
	const [adsStyle, setAdsStyle] = useState('left-[-16px] sm:left-[286px]');
	const [open, setOpen] = useState(false);

	const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
	const adsFilterRef = useRef(null);

	const handleTooltipOpen = () => {
		setOpen(true);
	};

	const handleTooltipClose = () => {
		setOpen(false);
	};

	const handleHover = () => {
		const adsFilterRect = adsFilterRef.current.getBoundingClientRect();
		const windowWidth = window.innerWidth;

		if (windowWidth - adsFilterRect.right < 300 && adsFilterRect.left > 300) {
			setAdsStyle('right-[-16px] sm:right-[266px]');
		} else {
			setAdsStyle('left-[-16px] sm:left-[286px]');
		}
	};

	return (
		<Box className="group" ref={adsFilterRef}>
			<StyledMenuItem
				className="flex items-center justify-between"
				id="ads-filter-menu-item"
				onClick={handleTooltipOpen}
				aria-haspopup="true"
				onMouseEnter={handleHover}
			>
				<Box className="flex items-center justify-between w-full">
					<Box className="flex items-center space-x-10">
						<span className="flex items-center justify-center w-20 h-20">
							<StyledIcon active={active}>
								<DuplicationIcon stroke={theme.palette.text.primary} />
							</StyledIcon>
						</span>
						<span>Ads {active && `(${ads.map((item) => makeKiroText(item)).join(' - ')}${pageInitialState.ads[1] == ads[1] ? '+' : ''})`}</span>
					</Box>
					<Box>
						<ArrowForwardIcon />
					</Box>
				</Box>
				<StyledScrollBox
					className={`${adsStyle} top-[32px] sm:top-[-12px] pt-[4px] w-0 group-hover:w-max scale-95 group-hover:scale-100 opacity-0 group-hover:opacity-100 transition-all overflow-hidden`}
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
