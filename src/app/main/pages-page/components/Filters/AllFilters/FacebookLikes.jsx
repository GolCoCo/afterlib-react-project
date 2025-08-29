import React, { useState, useRef } from 'react';
import Box from '@mui/material/Box';
import {ArrowForwardIcon, FacebookIconAds} from 'app/shared-components/svgs';
import {HoverMenu, StyledMenuItem, StyledScrollBox} from 'app/shared-components/StyleMenuComponents';
import { useSelector } from 'react-redux';
import {pageInitialState, selectPagesFilter, setRangeFilter} from '../../../store/filterSlice';
import { useMediaQuery } from '@mui/material';
import { formatLikes } from 'app/utils/index';
import StyledIcon from 'app/shared-components/StyledIcon';
import {useTheme} from '@mui/material/styles';
import FacebookLikesMenuCard from 'app/shared-components/Filters/FacebookLikesMenuCard';

const MenuCard = () => {
	const {pageLikes} = useSelector(selectPagesFilter);

	return (
		<FacebookLikesMenuCard pageLikes={pageLikes} initialState={pageInitialState} setRangeFilter={setRangeFilter} displayText="Facebook Likes"></FacebookLikesMenuCard>
	);
};

export const FacebookLikesMenu = ({open, handleClose, anchorEl, parentMenuItemRef, ...props}) => {
	return <HoverMenu {...{open, handleClose, anchorEl, parentMenuItemRef, ...props}} MenuCard={() => <MenuCard />} />;
};

export default function FacebookLikesFilter({active = false}) {
	const {pageLikes} = useSelector(selectPagesFilter);
	const theme = useTheme();
	const [open, setOpen] = useState(false);
	const [facebookLikeStyle, setFacebookLikeStyle] = useState('left-[-16px] sm:left-[286px]');

	const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
	const facebookLikeFilterRef = useRef(null);

	const handleTooltipOpen = () => {
		setOpen(true);
	};

	const handleTooltipClose = () => {
		setOpen(false);
	};

	const handleHover = () => {
		const facebookLikeFilterRect = facebookLikeFilterRef.current.getBoundingClientRect();
		const windowWidth = window.innerWidth;

		if (windowWidth - facebookLikeFilterRect.right < 300 && facebookLikeFilterRect.left > 300) {
			setFacebookLikeStyle('right-[-16px] sm:right-[266px]');
		} else {
			setFacebookLikeStyle('left-[-16px] sm:left-[286px]');
		}
	};

	return (
		<Box className="group" ref={facebookLikeFilterRef}>
			<StyledMenuItem
				className="flex items-center justify-between"
				id="average-facebook-likes-item"
				aria-haspopup="true"
				onClick={handleTooltipOpen}
				onMouseEnter={handleHover}
			>
				<Box className="flex items-center justify-between w-full">
					<Box className="flex items-center space-x-10">
						<span className="flex items-center justify-center w-20 h-20">
							<StyledIcon active={active}>
								<FacebookIconAds stroke={theme.palette.text.primary} />
							</StyledIcon>
						</span>
						<span>
							Facebook Followers{' '}
							{active && `(${pageLikes.map((val) => formatLikes(val)).join(' - ')}${pageInitialState.pageLikes[1] == pageLikes[1] ? '+' : ''})`}
						</span>
					</Box>
					<Box>
						<ArrowForwardIcon />
					</Box>
				</Box>
				<StyledScrollBox
					className={`${facebookLikeStyle} top-[32px] sm:top-[-12px] pt-[4px] w-0 group-hover:w-max scale-95 group-hover:scale-100 opacity-0 group-hover:opacity-100 transition-all overflow-hidden`}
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
