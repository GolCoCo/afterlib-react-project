import React, {useEffect, useState, useRef} from 'react';
import {ArrowForwardIcon, ClockIcon, CloseIcon, EuropeIcon, HelpIcon, InfoIcon, TimePeriodFilterIcon} from 'app/shared-components/svgs';
import {HoverMenu, StyledMenuItem, StyledScrollBox} from 'app/shared-components/StyleMenuComponents';
import StyledSlider from 'app/shared-components/StyledSlider';
import {useDispatch, useSelector} from 'react-redux';
import {adsFilterInitialState, selectAdsFilters, setSliderFilter, setSortBy, setTimePeriodFilter} from '../../../store/filterSlice';
import {Box, Divider, Typography, useMediaQuery} from '@mui/material';
import {ThemeColor} from '../util';
import {selectAdsState, setShowEuropeFilter} from '../../../store/adsSlice';
import {setShowEuropeFilter as setShowEuropeFilterPage} from '../../../../pages-page/store/pagesSlice';
import {useTheme} from '@mui/material/styles';
import StyledCheckBox from 'app/shared-components/StyledCheckbox';
import StyledTooltip, {ComingSoonTooltip} from 'app/shared-components/StyledTooltip';
import moment from 'moment';
import StyledHoverMenu from 'app/shared-components/StyledHoverMenu';
import {
	makeKiroText,
	getSliderPercentV,
	getSliderPercentValue,
	getSliderRealValue,
	getSliderRealValue4Step,
	getSliderPercentV4Step,
	getSliderPercentValue4Step,
	getPageLastFilter,
	setPageLastFilter,
} from 'app/utils/index';
import StyledIcon from 'app/shared-components/StyledIcon';

const timePeriodList = [
	{value: '3', label: '3 days'},
	{value: '7', label: '7 days'},
	{value: '30', label: '30 days'},
	{value: 'all', label: 'All time'},
];

const PercentageTimePeriodMenu = ({}) => {
	const dispatch = useDispatch();
	const adsFilters = useSelector(selectAdsFilters);

	return (
		<Box>
			{timePeriodList.map((period, key) => (
				<StyledMenuItem key={key} className="flex justify-between h-32" onClick={() => dispatch(setTimePeriodFilter({value: period.value}))}>
					<Box className="flex items-center">{period.label}</Box>
					<Box>
						<StyledCheckBox checked={period.value === adsFilters['timePeriodAds']} />
					</Box>
				</StyledMenuItem>
			))}
		</Box>
	);
};

const MenuCard = ({disableSub, title, minVal, maxVal, noLimit}) => {
	const dispatch = useDispatch();
	const theme = useTheme();
	const adsFilters = useSelector(selectAdsFilters);
	const {showEuropeFilter} = useSelector(selectAdsState);
	const [states, setStates] = useState(adsFilters.percentage_change);
	const [timePeriodTitle, setTimePeriodTitle] = useState('Percentage change overtime');
	const [adsStyle, setAdsStyle] = useState('left-[-16px] sm:left-[280px]');
	const adsFilterRef = useRef(null);

	const [timePeriodAnchorElAds, setAnchorElAds] = useState(null);
	const openTimePeriodAds = Boolean(timePeriodAnchorElAds);

	useEffect(() => {
		setStates(adsFilters.percentage_change);
	}, [adsFilters.percentage_change]);

	useEffect(() => {
		let title = 'Percentage change overtime';
		if (adsFilters.timePeriodAds !== 'all') {
			let dtNow = moment().format('DD.MM.YYYY');
			let dtBefore = moment().subtract(adsFilters.timePeriodAds, 'd').format('DD.MM.YYYY');
			title = dtNow + '-' + dtBefore;
		}
		setTimePeriodTitle(title);
	}, [adsFilters.timePeriodAds]);

	const updateStates = (idx, val, isDispatch) => {
		let newStates = [...states];
		let selectedValue =
			idx === 0
				? getSliderPercentValue(val, minVal, adsFilterInitialState.percentage_change[1 + 2 * idx], 50, 200)
				: getSliderPercentValue4Step(val, minVal, adsFilterInitialState.percentage_change[1 + 2 * idx], 5000, 100000, 500000);
		newStates.splice(idx * 2, 2, ...selectedValue);

		setStates(newStates);
		if (isDispatch) {
			dispatch(setSliderFilter({filterField: 'percentage_change', value: newStates}));
		}
	};

	const showValuesLabel = (value, type) => {
		const idx = 1 + 2 * type;
		let ret = getSliderPercentV(value, minVal, adsFilterInitialState.percentage_change[idx], 50, 200);
		return <Box>{makeKiroText(ret, 0) + '' + (ret === adsFilterInitialState.percentage_change[idx] ? '+' : '')}</Box>;
	};

	const showValuesLabel4Step = (value, type) => {
		const idx = 1 + 2 * type;
		let ret = getSliderPercentV4Step(value, minVal, adsFilterInitialState.percentage_change[idx], 5000, 100000, 500000);
		return <Box>{makeKiroText(ret, 0) + '' + (ret === adsFilterInitialState.percentage_change[idx] ? '+' : '')}</Box>;
	};

	const handleCloseFilter = () => {
		dispatch(setShowEuropeFilter(false));
		dispatch(setShowEuropeFilterPage(false));
		if (adsFilters.sortBy === 'audience_reach') {
			dispatch(setSortBy('moved_percentage'));
		}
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

	return (
		<>
			{/* <Box 
        sx={{
          "&:hover .scroll_menu_container" : {
            opacity: 1,
            width: 'max-content',
            transform: "scale(1)",
            overflow: 'visible !important'
          },
          "&:hover .scroll_menu_container > div" : {
            padding: '4px 8px',
            margin: '4px 4px 2px'
          }
        }}
        ref={adsFilterRef}
      >
        <StyledHoverMenu>
          <StyledMenuItem
            className="flex items-center justify-between"
            id="format-list-menu"
            onMouseEnter={handleHover}
          >
            <Box className="flex items-center justify-between w-full">
              <Box className="flex items-center space-x-10">
                <span className="flex items-center justify-center w-20 h-20">
                  <TimePeriodFilterIcon stroke={theme.palette.text.primary} />
                </span>
                <span>{timePeriodTitle}</span>
              </Box>
              <Box>
                <ArrowForwardIcon />
              </Box>
            </Box>
            <StyledScrollBox className={`scroll_menu_container ${adsStyle} top-[32px] sm:top-[-12px] pt-[4px] w-0 scale-95 opacity-0 transition-all overflow-hidden`}>
              <Box className="menu-card border dark:border-transparent min-w-[298px]">
                <Box className="menu-body">
                  <PercentageTimePeriodMenu />
                </Box>
              </Box>
            </StyledScrollBox>
          </StyledMenuItem>
        </StyledHoverMenu>
      </Box>
      <Divider className="-mx-8 mt-4" /> */}
			<Box>
				<Typography color="text.primary" className="px-8 pt-6 font-medium text-14">
					Active ads change
				</Typography>
				<Box className="px-16 pb-8">
					<StyledSlider
						min={minVal}
						max={adsFilterInitialState.percentage_change[1]}
						inputVal={states.slice(0, 2)}
						onChangeInputVal={(val) =>
							dispatch(
								setSliderFilter({
									filterField: 'percentage_change',
									value: [...val, states[2], states[3]],
								}),
							)
						}
						value={getSliderRealValue(states.slice(0, 2), minVal, adsFilterInitialState.percentage_change[1], 50, 200)}
						onChange={(e, val) => updateStates(0, val, false)}
						onChangeCommitted={(e, val) => updateStates(0, val, true)}
						noLimit={1000}
						showValuesLabel={(val) => showValuesLabel(val, 0)}
					/>
				</Box>
			</Box>
			<Divider className="-mx-8" />
			{showEuropeFilter && (
				<Box
					className="flex items-start justify-between w-full px-8 py-6 rounded mt-4"
					style={{
						background: theme.palette.background.default,
					}}
				>
					<Box className="flex items-start space-x-10 font-medium">
						<span
							className="pr-24 font-normal text-12"
							style={{
								wordWrap: 'break-word',
								whiteSpace: 'normal',
								width: 244,
							}}
						>
							This filter show ads that have any kind of activity in EU countries
						</span>
					</Box>
					<Box className="w-20 h-20 px-6 py-6" style={{marginRight: 2}} onClick={handleCloseFilter}>
						<CloseIcon stroke="#9696B2" />
					</Box>
				</Box>
			)}
			<Box className="w-full">
				<Typography color="text.primary" className="px-8 pt-6 font-medium text-14">
					Reach change
				</Typography>
				<Box className="px-16 pb-8">
					<StyledSlider
						min={minVal}
						max={adsFilterInitialState.percentage_change[3]}
						inputVal={states.slice(2, 4)}
						onChangeInputVal={(val) =>
							dispatch(
								setSliderFilter({
									filterField: 'percentage_change',
									value: [states[0], states[1], ...val],
								}),
							)
						}
						value={getSliderRealValue4Step(states.slice(2, 4), minVal, adsFilterInitialState.percentage_change[3], 5000, 100000, 500000)}
						onChange={(e, val) => updateStates(1, val, false)}
						onChangeCommitted={(e, val) => updateStates(1, val, true)}
						noLimit={adsFilterInitialState.percentage_change[3]}
						showValuesLabel={(val) => showValuesLabel4Step(val, 1)}
					/>
				</Box>
			</Box>
		</>
	);
};

export const PercentageFilterMenu = ({
	open,
	handleClose,
	anchorEl,
	parentMenuItemRef,
	title,
	minVal,
	maxVal,
	noLimit,
	disableSub,
	...props
}) => {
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
			MenuCard={() => <MenuCard disableSub={disableSub} title={title} minVal={minVal} maxVal={maxVal} noLimit={noLimit} />}
		/>
	);
};

const PercentageFilter = React.memo(({title, IconComponent, SecondIconComponent, minVal, maxVal, noLimit, disableSub, active = false}) => {
	const filters = useSelector(selectAdsFilters);
	const theme = useTheme();
	const [open, setOpen] = useState(false);
	const [percentageStyle, setPercentageStyle] = useState('left-[-16px] sm:left-[266px]');

	const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
	const percentageFilterRef = useRef(null);

	const handleTooltipOpen = () => {
		setOpen(true);
	};

	const handleTooltipClose = () => {
		setOpen(false);
	};

	const handleHover = () => {
		const percentageFilterRect = percentageFilterRef.current.getBoundingClientRect();
		const windowWidth = window.innerWidth;

		if (windowWidth - percentageFilterRect.right < 300) {
			setPercentageStyle('right-[-16px] sm:right-[266px]');
		} else {
			setPercentageStyle('left-[-16px] sm:left-[266px]');
		}
	};

	return (
		<Box className="group" ref={percentageFilterRef}>
			<StyledMenuItem
				className="flex items-center justify-between"
				id="format-list-menu"
				aria-haspopup="true"
				onClick={handleTooltipOpen}
				onMouseEnter={handleHover}
			>
				<Box className="flex items-center justify-between w-full">
					<Box className="flex items-center space-x-10 font-medium">
						<span className="flex items-center justify-center w-20 h-20 relative">
							<StyledIcon active={active}>
								<SecondIconComponent size="20" stroke={ThemeColor('primary')} />
							</StyledIcon>
						</span>
						<span>{title}</span>
					</Box>
					<Box className="mx-8">
						<ArrowForwardIcon />
					</Box>
				</Box>
				<StyledScrollBox
					className={`${percentageStyle} top-[32px] sm:top-[-12px] pt-[4px] w-0 group-hover:w-max scale-95 group-hover:scale-100 opacity-0 group-hover:opacity-100 transition-all overflow-hidden group-hover:overflow-visible`}
				>
					<Box className="menu-card group-hover:p-[4px_8px] group-hover:m-[4px_4px_2px] w-[298px] border dark:border-transparent">
						<Box className="menu-body">
							<MenuCard disableSub={disableSub} />
						</Box>
					</Box>
				</StyledScrollBox>
			</StyledMenuItem>
		</Box>
	);
});

export default PercentageFilter;
