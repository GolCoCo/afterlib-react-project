import React, {useEffect, useState, useRef} from 'react';
import {Box, useMediaQuery} from '@mui/material';
import {ArrowForwardIcon, AudienceAgeIcon, AudienceReachIcon, EuropeIcon} from 'app/shared-components/svgs';
import {HoverMenu, StyledMenuItem, StyledScrollBox} from 'app/shared-components/StyleMenuComponents';
import {useDispatch, useSelector} from 'react-redux';
import {adsFilterInitialState, selectAdsFilters} from '../../../store/filterSlice';
import {filterUpdatedValuesExt, getPageLastFilter} from 'app/utils/index';
import {useTheme} from '@mui/material/styles';
import {selectAdsState, setShowEuropeFilter as setShowEuropeFilterAds} from '../../../store/adsSlice';
import EuropeanTargetedFilter from './EuropeanTargeted';
import EuropeanSliderFilter from './EuropeanSlider';
import AudienceGenderFilter from './AudienceGender';

const MenuCard = ({activeReach = false, activeGender = false, activeAge = false}) => {
	const {showEuropeFilter} = useSelector(selectAdsState);
	const dispatch = useDispatch();

	const handleCloseFilter = () => {
		dispatch(setShowEuropeFilterAds(false));
	};

	return (
		<>
			{showEuropeFilter && <EuropeanTargetedFilter handleCloseFilter={handleCloseFilter} />}
			<EuropeanSliderFilter
				title="Audience reach"
				filterField="audienceReach"
				IconComponent={AudienceReachIcon}
				SecondIconComponent={AudienceReachIcon}
				minVal={0}
				maxVal={10000000}
				noLimit={true}
				mid1={1000000}
				mid2={3000000}
				active={activeReach}
			/>
			<EuropeanSliderFilter
				title="Audience age"
				filterField="audienceAge"
				IconComponent={AudienceAgeIcon}
				SecondIconComponent={AudienceAgeIcon}
				minVal={13}
				maxVal={65}
				noLimit={true}
				active={activeAge}
			/>
			<AudienceGenderFilter active={activeGender} />
		</>
	);
};

export const EuropeanFilterMenu = ({open, handleClose, anchorEl, parentMenuItemRef, ...props}) => {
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

const EuropeanFilter = React.memo(({activeReach = false, activeGender = false, activeAge = false}) => {
	const theme = useTheme();
	const [open, setOpen] = useState(false);
	const [openSubTooltip, setOpenSubTooltip] = useState(false);
	const [europeanStyle, setEuropeanStyle] = useState('left-[-16px] sm:left-[266px]');

	const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
	const europeanFilterRef = useRef(null);

	const filters = useSelector(selectAdsFilters);

	const handleTooltipOpen = () => {
		setOpen(true);
	};

	const handleTooltipClose = () => {
		if (!openSubTooltip) setOpen(false);
	};

	const handleOpenSubTooltip = (isOpen) => {
		setOpenSubTooltip(isOpen);
	};

	const handleHover = () => {
		const europeanFilterRect = europeanFilterRef.current.getBoundingClientRect();
		const windowWidth = window.innerWidth;

		if (windowWidth - europeanFilterRect.right < 300) {
			setEuropeanStyle('right-[-16px] sm:right-[266px]');
		} else {
			setEuropeanStyle('left-[-16px] sm:left-[266px]');
		}
	};

	return (
		<Box className="group" ref={europeanFilterRef}>
			<StyledMenuItem
				className="flex items-center justify-between"
				id="format-list-menu"
				aria-haspopup="true"
				onClick={handleTooltipOpen}
				onMouseEnter={handleHover}
			>
				<Box className="flex items-center justify-between w-full">
					<Box className="flex items-center space-x-10">
						<span className="flex items-center justify-center w-20 h-20 relative">
							<span
								style={{
									background: activeReach || activeGender || activeAge ? '#50CD89' : 'none',
									width: 4,
									height: 4,
									borderRadius: 4,
									top: -2,
									left: -2,
									position: 'absolute',
								}}
							></span>
							<EuropeIcon size="18" stroke={theme.palette.text.primary} />
						</span>
						<span>EU ads filters</span>
					</Box>
					<Box className="mr-8">
						<ArrowForwardIcon />
					</Box>
				</Box>
				<StyledScrollBox
					className={`${europeanStyle} top-[32px] sm:top-[-12px] pt-[4px] w-0 group-hover:w-max scale-95 group-hover:scale-100 opacity-0 group-hover:opacity-100 transition-all overflow-hidden group-hover:overflow-visible`}
				>
					<Box className="menu-card group-hover:p-[4px_8px] group-hover:m-[4px_4px_2px] border dark:border-transparent min-w-[298px]">
						<Box className="menu-body">
							<MenuCard handleOpenSubTooltip={handleOpenSubTooltip} activeReach={activeReach} activeGender={activeGender} activeAge={activeAge} />
						</Box>
					</Box>
				</StyledScrollBox>
			</StyledMenuItem>
		</Box>
	);
});

export default EuropeanFilter;
