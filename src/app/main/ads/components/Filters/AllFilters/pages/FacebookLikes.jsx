import React, {useEffect, useState, useRef} from 'react';
import Box from '@mui/material/Box';
import {ArrowForwardIcon, FacebookIconAds} from 'app/shared-components/svgs';
import {HoverMenu, StyledMenuItem, StyledScrollBox} from 'app/shared-components/StyleMenuComponents';
import { useSelector } from 'react-redux';
import {adsFilterInitialState, selectAdsFilters, setRangeFilter} from '../../../../store/filterSlice';
import StyledIcon from 'app/shared-components/StyledIcon';
import {makeKiroText} from 'app/utils';
import {useTheme} from '@mui/material/styles';
import StyledHoverMenu from 'app/shared-components/StyledHoverMenu';
import FacebookLikesMenuCard from 'app/shared-components/Filters/FacebookLikesMenuCard';

const MenuCard = () => {
	const {pageLikes} = useSelector(selectAdsFilters);

	return (
		<FacebookLikesMenuCard pageLikes={pageLikes} initialState={adsFilterInitialState} setRangeFilter={setRangeFilter} displayText="Facebook Followers"></FacebookLikesMenuCard>
	);
};

export const FacebookLikesMenu = ({open, handleClose, anchorEl, parentMenuItemRef, ...props}) => {
	return <HoverMenu {...{open, handleClose, anchorEl, parentMenuItemRef, ...props}} MenuCard={() => <MenuCard />} />;
};

export default function FacebookLikesFilter({active = false, handleOpen}) {
	const {pageLikes} = useSelector(selectAdsFilters);
	const [showSelection, setShowSelection] = useState(false);
	const theme = useTheme();

	const [facebookLikeStyle, setFacebookLikeStyle] = useState('left-[-16px] sm:left-[280px]');
	const [facebookLikeInline, setFacebookLikeInline] = useState({});

	const facebookLikeRef = useRef(null);

	const handleHover = () => {
		const facebookLikeFilterRect = facebookLikeRef.current.getBoundingClientRect();
		const windowWidth = window.innerWidth,
			windowHeight = window.innerHeight;

		if (windowWidth - facebookLikeFilterRect.right < 300) {
			setFacebookLikeStyle('right-[-16px] sm:right-[280px]');
		} else {
			setFacebookLikeStyle('left-[-16px] sm:left-[280px]');
		}

		if (facebookLikeFilterRect.bottom + 150 < windowHeight) {
			setFacebookLikeInline({top: -12});
		} else {
			const offset = windowHeight - facebookLikeFilterRect.bottom - 150;
			setFacebookLikeInline({top: offset});
		}
	};

	useEffect(() => {
		if (pageLikes[0] > adsFilterInitialState.pageLikes[0] || pageLikes[1] < adsFilterInitialState.pageLikes[1]) {
			setShowSelection(true);
		} else {
			setShowSelection(false);
		}
	}, [pageLikes]);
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
			ref={facebookLikeRef}
		>
			<StyledHoverMenu>
				<StyledMenuItem
					className="flex items-center justify-between"
					id="average-facebook-likes-item"
					aria-haspopup="true"
					onMouseEnter={handleHover}
				>
					<Box className="flex items-center justify-between w-full">
						<Box className="flex items-center space-x-10">
							<span className="flex items-center justify-center w-20 h-20">
								{active ? (
									<StyledIcon active={showSelection}>
										<FacebookIconAds stroke={theme.palette.text.primary} />
									</StyledIcon>
								) : (
									<FacebookIconAds stroke={theme.palette.text.primary} />
								)}
							</span>
							<span>
								Facebook followers{' '}
								{showSelection &&
									`(${pageLikes.map((val) => makeKiroText(val)).join(' - ')}${adsFilterInitialState.pageLikes[1] == pageLikes[1] ? '+' : ''})`}
							</span>
						</Box>
						<Box className="mr-4">
							<ArrowForwardIcon />
						</Box>
					</Box>
					<StyledScrollBox
						className={`scroll_menu_container ${facebookLikeStyle} pt-[4px] w-0 scale-95 opacity-0 transition-all overflow-hidden`}
						style={{...facebookLikeInline}}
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
