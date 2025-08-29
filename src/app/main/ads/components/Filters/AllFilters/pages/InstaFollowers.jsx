import React, {useEffect, useState, useRef} from 'react';
import { useSelector } from 'react-redux';
import {adsFilterInitialState, selectAdsFilters, setRangeFilter} from '../../../../store/filterSlice';
import {ArrowForwardIcon, InstagramIconAds} from 'app/shared-components/svgs';
import {HoverMenu, StyledMenuItem, StyledScrollBox} from 'app/shared-components/StyleMenuComponents';
import { Box } from '@mui/material';
import StyledIcon from 'app/shared-components/StyledIcon';
import {useTheme} from '@mui/material/styles';
import StyledHoverMenu from 'app/shared-components/StyledHoverMenu';
import { makeKiroText } from 'app/utils';
import InstaFollowersFilterMenuCard from 'app/shared-components/Filters/InstaFollowersFilterMenuCard';

const MenuCard = () => {
	const {pageIGLikes} = useSelector(selectAdsFilters);
	const initialState = [adsFilterInitialState.pageIGLikes[0], adsFilterInitialState.pageIGLikes[1]];
	
	return (
		<InstaFollowersFilterMenuCard pageIG={pageIGLikes} initialState={initialState} setRangeFilter={setRangeFilter} filterName="pageIGLikes"></InstaFollowersFilterMenuCard>
	);
};

export const InstaFollowersFilterMenu = ({open, handleClose, anchorEl, parentMenuItemRef, ...props}) => {
	return <HoverMenu {...{open, handleClose, anchorEl, parentMenuItemRef, ...props}} MenuCard={() => <MenuCard />} />;
};

export default function InstaFollowersFilter({active = false, handleOpen}) {
	const {pageIGLikes} = useSelector(selectAdsFilters);
	const [showSelection, setShowSelection] = useState(false);
	const theme = useTheme();
	const [instaFollowerStyle, setInstaFollowerStyle] = useState('left-[-16px] sm:left-[280px]');
	const [instaFollowerInline, setInstaFollowerInline] = useState({});

	const instaFollowerFilterRef = useRef(null);

	const handleTooltipOpen = () => {
		handleOpen(true);
	};

	const handleHover = () => {
		const instaFollowerFilterRect = instaFollowerFilterRef.current.getBoundingClientRect();
		const windowWidth = window.innerWidth,
			windowHeight = window.innerHeight;

		if (windowWidth - instaFollowerFilterRect.right < 300) {
			setInstaFollowerStyle('right-[-16px] sm:right-[280px]');
		} else {
			setInstaFollowerStyle('left-[-16px] sm:left-[280px]');
		}

		if (instaFollowerFilterRect.bottom + 150 < windowHeight) {
			setInstaFollowerInline({top: -12});
		} else {
			const offset = windowHeight - instaFollowerFilterRect.bottom - 150;
			setInstaFollowerInline({top: offset});
		}
	};

	useEffect(() => {
		if (pageIGLikes[0] > adsFilterInitialState.pageIGLikes[0] || pageIGLikes[1] < adsFilterInitialState.pageIGLikes[1]) {
			setShowSelection(true);
		} else {
			setShowSelection(false);
		}
	}, [pageIGLikes]);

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
			ref={instaFollowerFilterRef}
		>
			<StyledHoverMenu>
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
								<StyledIcon active={showSelection}>
									<InstagramIconAds stroke={theme.palette.text.primary} />
								</StyledIcon>
							</span>
							<span>
								Instagram followers{' '}
								{showSelection &&
									`(${pageIGLikes.map((item) => makeKiroText(item)).join(' - ')}${
										adsFilterInitialState.pageIGLikes[1] == pageIGLikes[1] ? '+' : ''
									})`}
							</span>
						</Box>
						<Box className="mr-4">
							<ArrowForwardIcon />
						</Box>
					</Box>
					<StyledScrollBox
						className={`scroll_menu_container ${instaFollowerStyle} pt-[4px] w-0 scale-95 opacity-0 transition-all overflow-hidden`}
						style={{...instaFollowerInline}}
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
