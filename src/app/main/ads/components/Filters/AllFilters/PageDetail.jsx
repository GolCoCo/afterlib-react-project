import React, {useEffect, useState, useRef} from 'react';
import {Box, Divider, useMediaQuery} from '@mui/material';
import {ArrowForwardIcon, PageDetailFilterIcon} from 'app/shared-components/svgs';
import {HoverMenu, StyledMenuItem, StyledScrollBox} from 'app/shared-components/StyleMenuComponents';
import {useDispatch, useSelector} from 'react-redux';
import {filterUpdatedValuesExt} from 'app/utils/index';
import {useTheme} from '@mui/material/styles';
import {selectAdsState} from '../../../store/adsSlice';
import AdsFilter from './pages/Ads';
import UniqueAdsFilter from './pages/UniqueAdsFilter';
import AverageDuplication from './pages/AverageDuplication';
import EuropeanTargetedFilter from './pages/EuropeanTargeted';
import AudienceReachFilter from './pages/AudienceReach';
import FacebookLikesFilter from './pages/FacebookLikes';
import InstaFollowersFilter from './pages/InstaFollowers';
import StyledIcon from 'app/shared-components/StyledIcon';
import TimePeriodFilter from './pages/TimePeriod';

const MenuCard = ({handleOpenSubTooltip}) => {
	const {showEuropeFilter} = useSelector(selectAdsState);

	return (
		<Box>
			<AdsFilter handleOpen={handleOpenSubTooltip} />
			<UniqueAdsFilter handleOpen={handleOpenSubTooltip} />
			<AverageDuplication handleOpen={handleOpenSubTooltip} />
			<Divider className="!my-4 -mx-8" />
			{showEuropeFilter && <EuropeanTargetedFilter />}
			<AudienceReachFilter active={false} handleOpen={handleOpenSubTooltip} />
			<Divider className="!my-4 -mx-8" />
			<FacebookLikesFilter handleOpen={handleOpenSubTooltip} />
			<InstaFollowersFilter handleOpen={handleOpenSubTooltip} />
			<TimePeriodFilter handleOpen={handleOpenSubTooltip}/>
		</Box>
	);
};

export const PageDetailFilterMenu = ({open, handleClose, anchorEl, parentMenuItemRef, ...props}) => {
	return (
		<HoverMenu
			{...{
				open,
				handleClose,
				overFlow: 'visible',
				anchorEl,
				parentMenuItemRef,
				...props,
			}}
			MenuCard={() => <MenuCard handleOpenSubTooltip={() => {}} />}
		/>
	);
};

const PageDetailFilter = React.memo(({active = false}) => {
	const theme = useTheme();
	const [openSubTooltip, setOpenSubTooltip] = useState(false);
	const [pageDetailStyle, setPageDetailStyle] = useState('left-[-16px] sm:left-[266px]');
	const [pageDetailInline, setPageDetailInline] = useState({});

	const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
	const pageDetailFilterRef = useRef(null);

	const handleHover = () => {
		const pageDetailFilterRect = pageDetailFilterRef.current.getBoundingClientRect();
		const windowWidth = window.innerWidth,
			windowHeight = window.innerHeight;

		if (windowWidth - pageDetailFilterRect.right < 300) {
			setPageDetailStyle('right-[-16px] sm:right-[266px]');
		} else {
			setPageDetailStyle('left-[-16px] sm:left-[266px]');
		}

		if (pageDetailFilterRect.bottom + 320 < windowHeight) {
			setPageDetailInline({top: -12});
		} else {
			const offset = windowHeight - pageDetailFilterRect.bottom - 320;
			setPageDetailInline({top: offset});
		}
	};

	const handleOpenSubTooltip = (isOpen) => {
		setOpenSubTooltip(isOpen);
	};

	return (
		<Box className="group" ref={pageDetailFilterRef}>
			<StyledMenuItem className="flex items-center justify-between" id="format-list-menu" aria-haspopup="true" onMouseEnter={handleHover}>
				<Box className="flex items-center justify-between w-full">
					<Box className="flex items-center space-x-10">
						<span className="flex items-center justify-center w-20 h-20">
							<StyledIcon active={active}>
								<PageDetailFilterIcon stroke={theme.palette.text.primary} />
							</StyledIcon>
						</span>
						<span>Page details</span>
					</Box>
					<Box className="mr-8">
						<ArrowForwardIcon />
					</Box>
				</Box>
				<StyledScrollBox
					className={`${pageDetailStyle} pt-[4px] w-0 group-hover:w-max scale-95 group-hover:scale-100 opacity-0 group-hover:opacity-100 transition-all overflow-hidden group-hover:overflow-visible`}
					style={{...pageDetailInline}}
				>
					<Box className="menu-card group-hover:p-[4px_8px] group-hover:m-[4px_4px_2px] border dark:border-transparent min-w-[298px]">
						<Box className="menu-body">
							<MenuCard handleOpenSubTooltip={handleOpenSubTooltip} />
						</Box>
					</Box>
				</StyledScrollBox>
			</StyledMenuItem>
		</Box>
	);
});

export default PageDetailFilter;
