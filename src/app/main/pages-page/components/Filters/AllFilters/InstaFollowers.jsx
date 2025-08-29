import React, { useState, useRef } from 'react';
import Box from '@mui/material/Box';
import {ArrowForwardIcon, InstagramIconAds} from 'app/shared-components/svgs';
import {HoverMenu, StyledMenuItem, StyledScrollBox} from 'app/shared-components/StyleMenuComponents';
import {pageInitialState, selectPagesFilter, setRangeFilter} from '../../../store/filterSlice';
import { useSelector } from 'react-redux';
import { useMediaQuery } from '@mui/material';
import StyledIcon from 'app/shared-components/StyledIcon';
import { makeKiroText } from 'app/utils';
import {useTheme} from '@mui/material/styles';
import InstaFollowersFilterMenuCard from 'app/shared-components/Filters/InstaFollowersFilterMenuCard';

const MenuCard = () => {
	const {pageIgFollowers} = useSelector(selectPagesFilter);
	const initialState = [pageInitialState.pageIgFollowers[0], pageInitialState.pageIgFollowers[1]];
	
	return (
		<InstaFollowersFilterMenuCard pageIG={pageIgFollowers} initialState={initialState} setRangeFilter={setRangeFilter} filterName="pageIgFollowers"></InstaFollowersFilterMenuCard>
	);
};

export const InstaFollowersFilterMenu = ({open, handleClose, anchorEl, parentMenuItemRef, ...props}) => {
	return <HoverMenu {...{open, handleClose, anchorEl, parentMenuItemRef, ...props}} MenuCard={() => <MenuCard />} />;
};

export default function InstaFollowersFilter({active = false}) {
	const {pageIgFollowers} = useSelector(selectPagesFilter);
	const theme = useTheme();
	const [open, setOpen] = useState(false);
	const [instaFollowerStyle, setInstaFollowerStyle] = useState('left-[-16px] sm:left-[286px]');

	const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
	const instaFollowerFilterRef = useRef(null);

	const handleTooltipOpen = () => {
		setOpen(true);
	};

	const handleTooltipClose = () => {
		setOpen(false);
	};

	const handleHover = () => {
		const instaFollowerFilterRect = instaFollowerFilterRef.current.getBoundingClientRect();
		const windowWidth = window.innerWidth;

		if (windowWidth - instaFollowerFilterRect.right < 300 && instaFollowerFilterRect.left > 300) {
			setInstaFollowerStyle('right-[-16px] sm:right-[266px]');
		} else {
			setInstaFollowerStyle('left-[-16px] sm:left-[286px]');
		}
	};

	return (
		<Box className="group" ref={instaFollowerFilterRef}>
			<StyledMenuItem
				className="flex items-center justify-between"
				id="insta-followers-menu-item"
				aria-haspopup="true"
				onClick={handleTooltipOpen}
				onMouseEnter={handleHover}
			>
				<Box className="flex items-center justify-between w-full">
					<Box className="flex items-center space-x-10">
						<span className="flex items-center justify-center w-20 h-20">
							<StyledIcon active={active}>
								<InstagramIconAds stroke={theme.palette.text.primary} />
							</StyledIcon>
						</span>
						<span>
							Instagram followers{' '}
							{active &&
								`(${pageIgFollowers.map((item) => makeKiroText(item)).join(' - ')}${
									pageInitialState.pageIgFollowers[1] == pageIgFollowers[1] ? '+' : ''
								})`}
						</span>
					</Box>
					<Box>
						<ArrowForwardIcon />
					</Box>
				</Box>
				<StyledScrollBox
					className={`${instaFollowerStyle} top-[32px] sm:top-[-12px] pt-[4px] w-0 group-hover:w-max scale-95 group-hover:scale-100 opacity-0 group-hover:opacity-100 transition-all overflow-hidden`}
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
