import React, {useEffect, useState, useRef} from 'react';
import {ArrowForwardIcon} from 'app/shared-components/svgs';
import {HoverMenu, StyledMenuItem, StyledScrollBox} from 'app/shared-components/StyleMenuComponents';
import StyledSlider from 'app/shared-components/StyledSlider';
import StyledHoverMenu from 'app/shared-components/StyledHoverMenu';
import {useDispatch, useSelector} from 'react-redux';
import {adsFilterInitialState, selectAdsFilters, setSliderFilter} from '../../../store/filterSlice';
import {Box, Typography, useMediaQuery} from '@mui/material';
import {ThemeColor} from '../util';
import {useTheme} from '@mui/material/styles';
import {
	makeKiroText,
	getSliderPercentV,
	getSliderPercentValue,
	getSliderRealValue,
	getSliderPercentValueAudienceReach,
	getSliderRealValueAudienceReach,
	getPageLastFilter,
	setPageLastFilter,
} from 'app/utils/index';
import StyledIcon from 'app/shared-components/StyledIcon';

let tempAdsFiltersField;

const MenuCard = ({title, sliderTitle, filterField, minVal, maxVal, noLimit, mid1 = 50, mid2 = 200}) => {
	const dispatch = useDispatch();
	const adsFilters = useSelector(selectAdsFilters);
	const [states, setStates] = useState(adsFilters[filterField]);

	useEffect(() => {
		if (tempAdsFiltersField != adsFilters[filterField]) {
			setStates(adsFilters[filterField]);
			tempAdsFiltersField = adsFilters[filterField];
		}
	}, [adsFilters[filterField]]);

	const updateStates = (val, isDispatch) => {
		if (maxVal < 100) {
			setStates(val);
			if (isDispatch) {
				dispatch(setSliderFilter({filterField, value: val}));
			}
		} else {
			let selectedValue =
				filterField === 'audienceReach'
					? getSliderPercentValueAudienceReach(val, minVal, adsFilterInitialState[filterField][1], 10000, 100000, 1000000)
					: getSliderPercentValue(val, minVal, adsFilterInitialState[filterField][1], mid1, mid2);
			setStates(selectedValue);
			if (isDispatch) {
				dispatch(setSliderFilter({filterField, value: selectedValue}));
			}
		}
	};

	const showValuesLabel = (value) => {
		let ret =
			maxVal < 100
				? value
				: filterField === 'audienceReach'
				? getSliderPercentValueAudienceReach(value, minVal, adsFilterInitialState[filterField][1], 10000, 100000, 1000000)
				: getSliderPercentV(value, minVal, adsFilterInitialState[filterField][1], mid1, mid2);
		return <Box>{makeKiroText(ret, 2) + '' + (ret === adsFilterInitialState[filterField][1] ? '+' : '')}</Box>;
	};

	return (
		<Box sx={{overflow: 'hidden'}}>
			<Typography color="text.primary" className="px-8 pt-6 font-medium text-14">
				{title}
			</Typography>
			<Box className="px-16 pb-16 pr-24">
				<StyledSlider
					min={minVal}
					max={adsFilterInitialState[filterField][1]}
					inputVal={states}
					onChangeInputVal={(val) => dispatch(setSliderFilter({filterField, value: val}))}
					value={
						maxVal < 100
							? states
							: filterField === 'audienceReach'
							? getSliderRealValueAudienceReach(states.slice(0, 2), minVal, adsFilterInitialState[filterField][1], 10000, 100000, 1000000)
							: getSliderRealValue(states.slice(0, 2), minVal, adsFilterInitialState[filterField][1], mid1, mid2)
					}
					onChange={(e, val) => updateStates(val, false)}
					onChangeCommitted={(e, val) => updateStates(val, true)}
					noLimit={adsFilterInitialState[filterField][1]}
					showValuesLabel={showValuesLabel}
				/>
			</Box>
		</Box>
	);
};

export const EuropeanSliderMenu = ({
	open,
	handleClose,
	anchorEl,
	parentMenuItemRef,
	title,
	sliderTitle,
	filterField,
	minVal,
	maxVal,
	noLimit,
	mid1 = 50,
	mid2 = 200,
	...props
}) => {
	return (
		<HoverMenu
			{...{open, handleClose, anchorEl, parentMenuItemRef, ...props}}
			MenuCard={() => (
				<MenuCard
					title={title}
					sliderTitle={sliderTitle}
					filterField={filterField}
					minVal={minVal}
					maxVal={maxVal}
					noLimit={noLimit}
					mid1={mid1}
					mid2={mid2}
				/>
			)}
		/>
	);
};

export default function SliderFilter({
	title,
	sliderTitle,
	filterField,
	IconComponent,
	SecondIconComponent,
	minVal,
	maxVal,
	noLimit,
	mid1 = 50,
	mid2 = 200,
	active = false,
}) {
	const filters = useSelector(selectAdsFilters);

	const theme = useTheme();
	const [europeanSliderStyle, setEuropeanSliderStyle] = useState('left-[-16px] sm:left-[266px]');

	const europeanSliderFilterRef = useRef(null);

	const handleHover = () => {
		const ueropeanSliderFilterRect = europeanSliderFilterRef.current.getBoundingClientRect();
		const windowWidth = window.innerWidth;

		if (windowWidth - ueropeanSliderFilterRect.right < 300) {
			setEuropeanSliderStyle('right-[-16px] sm:right-[280px]');
		} else {
			setEuropeanSliderStyle('left-[-16px] sm:left-[280px]');
		}
	};

	let selection = filters[filterField].join(' - ');
	if (['duplicates', 'trendFactor', 'performance', 'audienceReach', 'audienceAge'].indexOf(filterField) >= 0) {
		const maxVal = adsFilterInitialState[filterField][1];
		const maxValText = makeKiroText(maxVal) + '+';
		selection = makeKiroText(filters[filterField][0]) + ' - ' + (filters[filterField][1] === maxVal ? maxValText : filters[filterField][1]);
	}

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
			ref={europeanSliderFilterRef}
		>
			<StyledHoverMenu>
				<StyledMenuItem className="flex items-center justify-between" id="format-list-menu" aria-haspopup="true" onMouseEnter={handleHover}>
					<Box className="flex items-center justify-between w-full">
						<Box className="flex items-center space-x-10 font-medium">
							<span className="flex items-center justify-center w-20 h-20">
								<StyledIcon active={active}>
									<IconComponent stroke={ThemeColor('primary')} />
								</StyledIcon>
							</span>
							<span>
								{title} {active && `(${selection})`}
							</span>
						</Box>
						<Box className="mx-8">
							<ArrowForwardIcon />
						</Box>
					</Box>
					<StyledScrollBox
						className={`scroll_menu_container ${europeanSliderStyle} top-[32px] sm:top-[-12px] pt-[4px] w-0 scale-95 opacity-0 transition-all overflow-hidden`}
					>
						<Box className="menu-card border dark:border-transparent min-w-[298px]">
							<Box className="menu-body">
								<MenuCard
									title={title}
									sliderTitle={sliderTitle}
									filterField={filterField}
									minVal={minVal}
									maxVal={maxVal}
									noLimit={noLimit}
									mid1={mid1}
									mid2={mid2}
								/>
							</Box>
						</Box>
					</StyledScrollBox>
				</StyledMenuItem>
			</StyledHoverMenu>
		</Box>
	);
}
