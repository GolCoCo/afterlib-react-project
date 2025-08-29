import React, {useEffect, useState, useRef} from 'react';
import {ArrowForwardIcon} from 'app/shared-components/svgs';
import {isEqual} from 'lodash';
import {HoverMenu, StyledMenuItem, StyledScrollBox} from 'app/shared-components/StyleMenuComponents';
import StyledSlider from 'app/shared-components/StyledSlider';
import {useDispatch, useSelector} from 'react-redux';
import {adsFilterInitialState, selectAdsFilters, setSliderFilter} from '../../../store/filterSlice';
import {Box, Typography, useMediaQuery} from '@mui/material';
import {ThemeColor} from '../util';
import {useTheme} from '@mui/material/styles';
import StyledTooltip, {ComingSoonTooltip} from 'app/shared-components/StyledTooltip';
import {
	makeKiroText,
	getSliderPercentV,
	getSliderPercentValue,
	getSliderRealValue,
	getPageLastFilter,
	setPageLastFilter,
} from 'app/utils/index';
import StyledIcon from 'app/shared-components/StyledIcon';

let tempAdsFiltersField;

const MenuCard = ({title, sliderTitle, filterField, minVal, maxVal, noLimit, mid1 = 50, mid2 = 200}) => {
	const dispatch = useDispatch();
	const adsFilters = useSelector(selectAdsFilters);
	const [states, setStates] = useState(adsFilters[filterField]);
	const [values, setValues] = useState([]);

	useEffect(() => {
		if (tempAdsFiltersField != adsFilters[filterField]) {
			setStates(adsFilters[filterField]);
			tempAdsFiltersField = adsFilters[filterField];
		}
	}, [adsFilters[filterField]]);

	useEffect(() => {
		setValues(getSliderRealValue(states.slice(0, 2), minVal, adsFilterInitialState[filterField][1], mid1, mid2));
	}, [states]);
  
	const updateStates = (val, isDispatch) => {
		if (maxVal < 200) {
			setStates(val);
			if (isDispatch) {
				dispatch(setSliderFilter({filterField, value: val}));
			}
		} else {
			let selectedValue = getSliderPercentValue(val, minVal, adsFilterInitialState[filterField][1], mid1, mid2);

			let updateValues = [states[0], states[1]];
			if (values[0] !== val[0]) {
				updateValues = [selectedValue[0], states[1]];
			} else if (values[1] !== val[1]) {
				updateValues = [states[0], selectedValue[1]];
			}

			setStates(updateValues);
			if (isDispatch) {
				dispatch(setSliderFilter({filterField, value: updateValues}));
			}
		}
	};

	const showValuesLabel = (value) => {
		let ret = maxVal < 200 ? value : getSliderPercentV(value, minVal, adsFilterInitialState[filterField][1], mid1, mid2);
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
					showPlus={filterField != 'trendFactor' && filterField != 'performance'}
					inputVal={states}
					onChangeInputVal={(val) => dispatch(setSliderFilter({filterField, value: val}))}
					value={maxVal < 200 ? states : getSliderRealValue(states.slice(0, 2), minVal, adsFilterInitialState[filterField][1], mid1, mid2)}
					onChange={(e, val) => updateStates(val, false)}
					onChangeCommitted={(e, val) => updateStates(val, true)}
					noLimit={adsFilterInitialState[filterField][1]}
					showValuesLabel={showValuesLabel}
				/>
			</Box>
		</Box>
	);
};

export const SliderMenu = ({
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

const SliderFilter = React.memo(
	({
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
		disabled = false,
		active = false,
	}) => {
		const filters = useSelector(selectAdsFilters);
		const theme = useTheme();
		const [open, setOpen] = useState(false);
		const [sliderStyle, setSliderStyle] = useState('left-[-16px] sm:left-[266px]');

		const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
		const sliderFilterRef = useRef(null);

		const handleTooltipOpen = () => {
			setOpen(true);
		};

		const handleTooltipClose = () => {
			setOpen(false);
		};

		const handleHover = () => {
			const sliderFilterRect = sliderFilterRef.current.getBoundingClientRect();
			const windowWidth = window.innerWidth;

			if (windowWidth - sliderFilterRect.right < 300) {
				setSliderStyle('right-[-16px] sm:right-[266px]');
			} else {
				setSliderStyle('left-[-16px] sm:left-[266px]');
			}
		};

		let selection = filters[filterField].join(' - ');
		if (['duplicates', 'trendFactor', 'performance', 'audienceReach', 'audienceAge'].indexOf(filterField) >= 0) {
			const maxVal = adsFilterInitialState[filterField][1];
			const maxValText = makeKiroText(maxVal) + (filterField == 'trendFactor' || filterField == 'performance' ? '' : '+');
			selection = filters[filterField][0] + ' - ' + (filters[filterField][1] === maxVal ? maxValText : filters[filterField][1]);
		}

		return (
			<Box className="group" ref={sliderFilterRef}>
				<StyledMenuItem
					className={'flex items-center justify-between' + (disabled ? 'disabled' : '')}
					id="format-list-menu"
					aria-haspopup="true"
					onClick={handleTooltipOpen}
					onMouseEnter={handleHover}
				>
					<ComingSoonTooltip disabled={disabled}>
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
					</ComingSoonTooltip>
					{disabled ? (
						''
					) : (
						<StyledScrollBox
							className={`${sliderStyle} top-[32px] sm:top-[-12px] pt-[4px] w-0 group-hover:w-max scale-95 group-hover:scale-100 opacity-0 group-hover:opacity-100 transition-all overflow-hidden`}
						>
							<Box className="menu-card group-hover:p-[4px_8px] group-hover:m-[4px_4px_2px] w-[298px] border dark:border-transparent">
								<Box className="menu-body">
									<MenuCard title={title} sliderTitle={sliderTitle} filterField={filterField} minVal={minVal} maxVal={maxVal} noLimit={noLimit} />
								</Box>
							</Box>
						</StyledScrollBox>
					)}
				</StyledMenuItem>
			</Box>
		);
	},
);

export default SliderFilter;
