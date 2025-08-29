import React, {useEffect, useState, useRef} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {Box, Divider, useMediaQuery} from '@mui/material';
import {ArrowForwardIcon, ClockIcon, CurrentProgressionIcon, InfoIcon, EuropeIcon, CloseIcon} from 'app/shared-components/svgs';
import {HoverMenu, StyledMenuItem, StyledScrollBox} from 'app/shared-components/StyleMenuComponents';
import StyledSlider from 'app/shared-components/StyledSlider';
import {Typography} from '@mui/material';
import StyledIcon from 'app/shared-components/StyledIcon';
import {pageInitialState, selectPagesFilter, setPercentageChangesFilter, setTimePeriodFilter} from '../../../store/filterSlice';
import {selectPagesData, setShowEuropeFilter} from '../../../store/pagesSlice';
import {setShowEuropeFilter as setShowEuropeFilterAds} from '../../../../ads/store/adsSlice';
import {useTheme} from '@mui/material/styles';
import StyledCheckBox from 'app/shared-components/StyledCheckbox';
import StyledTooltip, {ComingSoonTooltip} from 'app/shared-components/StyledTooltip';
import moment from 'moment';
import StyledHoverMenu from 'app/shared-components/StyledHoverMenu';
import {makeKiroText, getSliderPercentV, getSliderPercentValue, getSliderRealValue} from 'app/utils/index';

const timePeriodList = [
	{value: '3', label: '3 days'},
	{value: '7', label: '7 days'},
	{value: '30', label: '30 days'},
	{value: 'all', label: 'All time'},
];

export const PercentageTimePeriodMenu = ({
	open,
	handleClose,
	anchorEl,
	field,
	parentMenuItemRef,

	handleTooltipClose,
	handleTooltipOpen,
	tooltipRef,
}) => {
	const dispatch = useDispatch();
	const pagesFilters = useSelector(selectPagesFilter);
	const [states, setStates] = useState(pagesFilters.percentageChange);

	useEffect(() => {
		setStates(pagesFilters.percentageChange);
	}, [pagesFilters.percentageChange]);

	return (
		<HoverMenu
			{...{
				open,
				handleClose,
				anchorEl,
				parentMenuItemRef,
				handleTooltipClose,
				handleTooltipOpen,
				tooltipRef,
			}}
			MenuCard={() =>
				timePeriodList.map((period, key) => (
					<StyledMenuItem
						key={key}
						className="flex justify-between h-32"
						onClick={() => dispatch(setTimePeriodFilter({field: field, value: period.value}))}
					>
						<Box className="flex items-center">{period.label}</Box>
						<Box>
							<StyledCheckBox checked={period.value === pagesFilters.timePeriod[field]} />
						</Box>
					</StyledMenuItem>
				))
			}
		/>
	);
};

const MenuCard = ({disabledSub}) => {
	const {percentageChange, timePeriod} = useSelector(selectPagesFilter);
	const dispatch = useDispatch();
	const theme = useTheme();
	const [reachStates, setReachStates] = useState(percentageChange.audienceReach);
	const [uniqueStates, setUniqueStates] = useState(percentageChange.uniqueAds);
	const [adsStates, setAdsStates] = useState(percentageChange.ads);
	const {showEuropeFilter} = useSelector(selectPagesData);
	const [timePeriodTitle, setTimePeriodTitle] = useState({
		ads: 'Changes time period',
		unique: 'Changes time period',
		reach: 'Changes time period',
	});

	const [timePeriodAnchorEl, setAnchorEl] = useState({
		ads: null,
		unique: null,
		reach: null,
	});
	const [isTooltipAds, setIsTooltipAds] = useState(false);
	const [isTooltipReach, setIsTooltipReach] = useState(false);
	const [isTooltipUnique, setIsTooltipUnique] = useState(false);

	const menuItemRefAds = useRef(null);
	const menuItemRefUnique = useRef(null);
	const menuItemRefReach = useRef(null);
	const tooltipAdsRef = useRef(null);
	const tooltipReachRef = useRef(null);
	const tooltipUniqueRef = useRef(null);

	useEffect(() => {
		setReachStates(percentageChange.audienceReach);
		setUniqueStates(percentageChange.uniqueAds);
		setAdsStates(percentageChange.ads);
	}, [percentageChange]);

	useEffect(() => {
		let titleObj = {
			ads: 'Changes time period',
			unique: 'Changes time period',
			reach: 'Changes time period',
		};
		for (let key in titleObj) {
			if (timePeriod[key] !== 'all') {
				let dtNow = moment().format('DD.MM.YYYY');
				let dtBefore = moment().subtract(timePeriod[key], 'd').format('DD.MM.YYYY');
				titleObj[key] = dtNow + '-' + dtBefore;
			}
		}
		setTimePeriodTitle(titleObj);
	}, [timePeriod]);

	const handleCloseFilter = () => {
		dispatch(setShowEuropeFilter(false));
		dispatch(setShowEuropeFilterAds(false));
	};
	const handleClickSubMenu = (event, type) => {
		setAnchorEl({...timePeriodAnchorEl, [type]: event.currentTarget});
	};
	const handleClosePeriodAnchorEl = (type) => {
		setAnchorEl({...timePeriodAnchorEl, [type]: null});
	};

	const handleTooltipAdsClose = () => {
		setIsTooltipAds(false);
	};

	const handleTooltipAdsOpen = () => {
		setIsTooltipAds(true);
	};

	const handleTooltipUniqueClose = () => {
		setIsTooltipUnique(false);
	};

	const handleTooltipUniqueOpen = () => {
		setIsTooltipUnique(true);
	};

	const handleTooltipReachClose = () => {
		setIsTooltipReach(false);
	};

	const handleTooltipReachOpen = () => {
		setIsTooltipReach(true);
	};

	const evtPropsAds = disabledSub
		? {}
		: {
				onMouseEnter: (evt) => handleClickSubMenu(evt, 'ads'),
		  };

	const evtPropsUnique = disabledSub
		? {}
		: {
				onMouseEnter: (evt) => handleClickSubMenu(evt, 'unique'),
		  };

	const evtPropsReach = disabledSub
		? {}
		: {
				onMouseEnter: (evt) => handleClickSubMenu(evt, 'reach'),
		  };

	const handleAdsSliderChange = (e, value, saveValue = false) => {
		let selectedValue = getSliderPercentValue(
			value,
			pageInitialState.percentageChange.ads[0],
			pageInitialState.percentageChange.ads[1],
			50,
			200,
		);
		setAdsStates(selectedValue);
		if (saveValue) {
			dispatch(
				setPercentageChangesFilter({
					name: 'ads',
					value: selectedValue,
				}),
			);
		}
	};

	const handleUniqueSliderChange = (e, value, saveValue = false) => {
		let selectedValue = getSliderPercentValue(
			value,
			pageInitialState.percentageChange.uniqueAds[0],
			pageInitialState.percentageChange.uniqueAds[1],
			50,
			200,
		);
		setUniqueStates(selectedValue);
		if (saveValue) {
			dispatch(
				setPercentageChangesFilter({
					name: 'uniqueAds',
					value: selectedValue,
				}),
			);
		}
	};

	const showAdsValuesLabel = (value) => {
		let ret = getSliderPercentV(value, pageInitialState.percentageChange.ads[0], pageInitialState.percentageChange.ads[1], 50, 200);
		return <Box>{makeKiroText(ret, 0) + '' + (ret === pageInitialState.percentageChange.ads[1] ? '+' : '')}</Box>;
	};

	return (
		<>
			<Typography color="text.primary" className="px-8 pt-10 font-medium text-14">
				Percentage change for Ads
			</Typography>
			<Box className="px-16 pb-20">
				<StyledSlider
					min={pageInitialState.percentageChange.ads[0]}
					max={pageInitialState.percentageChange.ads[1]}
					inputVal={adsStates}
					onChangeInputVal={(val) => dispatch(setPercentageChangesFilter({name: 'ads', value: val}))}
					value={getSliderRealValue(adsStates, pageInitialState.percentageChange.ads[0], pageInitialState.percentageChange.ads[1], 50, 200)}
					onChange={(e, value) => handleAdsSliderChange(e, value, false)}
					onChangeCommitted={(e, value) => handleAdsSliderChange(e, value, true)}
					showValuesLabel={showAdsValuesLabel}
				/>
			</Box>
			<StyledMenuItem
				ref={menuItemRefAds}
				className={'flex items-center justify-between ' + (disabledSub ? 'disabled' : '')}
				id="format-list-menu"
				aria-controls={Boolean(timePeriodAnchorEl.ads) ? 'format-menu' : undefined}
				aria-haspopup="true"
				aria-expanded={Boolean(timePeriodAnchorEl.ads) ? 'true' : undefined}
				itemstate={Boolean(timePeriodAnchorEl.ads) ? 'active' : undefined}
				sx={{background: theme.palette.background.paper + ' !important'}}
				{...evtPropsAds}
			>
				<ComingSoonTooltip disabled={true}>
					<Box className="flex w-full">
						<Box className="flex items-center flex-1 space-x-8 font-medium">
							<span className="flex items-center justify-center w-20 h-20">
								<ClockIcon stroke={theme.palette.text.primary} />
							</span>
							<span>{timePeriodTitle.ads}</span>
							<StyledTooltip
								title={
									<>
										it is not tight to the creation date,
										<br /> it just time frame
									</>
								}
								placement="bottom"
								open={isTooltipAds}
								onClose={handleTooltipAdsClose}
							>
								<span ref={tooltipAdsRef} className="flex items-center justify-center w-20 h-20">
									<InfoIcon size={20} stroke={theme.palette.text.primary} />
								</span>
							</StyledTooltip>
						</Box>
						<Box>
							<ArrowForwardIcon />
						</Box>
					</Box>
				</ComingSoonTooltip>
			</StyledMenuItem>
			<PercentageTimePeriodMenu
				{...{
					open: Boolean(timePeriodAnchorEl.ads),
					handleClose: () => handleClosePeriodAnchorEl('ads'),
					anchorEl: timePeriodAnchorEl.ads,
				}}
				field="ads"
				parentMenuItemRef={menuItemRefAds}
				handleTooltipClose={handleTooltipAdsClose}
				handleTooltipOpen={handleTooltipAdsOpen}
				tooltipRef={tooltipAdsRef}
			/>
			<Divider />
			<Typography color="text.primary" className="px-8 pt-10 font-medium text-14">
				Percentage change for Unique Ads
			</Typography>
			<Box className="px-16 pb-20">
				<StyledSlider
					min={pageInitialState.percentageChange.uniqueAds[0]}
					max={pageInitialState.percentageChange.uniqueAds[1]}
					inputVal={uniqueStates}
					onChangeInputVal={(val) => dispatch(setPercentageChangesFilter({name: 'uniqueAds', value: val}))}
					value={getSliderRealValue(
						uniqueStates,
						pageInitialState.percentageChange.uniqueAds[0],
						pageInitialState.percentageChange.uniqueAds[1],
						50,
						200,
					)}
					onChange={(e, value) => handleUniqueSliderChange(e, value, false)}
					onChangeCommitted={(e, value) => handleUniqueSliderChange(e, value, true)}
					showValuesLabel={showAdsValuesLabel}
				/>
			</Box>
			<StyledMenuItem
				ref={menuItemRefUnique}
				className={'flex items-center justify-between ' + (disabledSub ? 'disabled' : '')}
				id="format-list-menu"
				aria-controls={Boolean(timePeriodAnchorEl.unique) ? 'format-menu' : undefined}
				aria-haspopup="true"
				aria-expanded={Boolean(timePeriodAnchorEl.unique) ? 'true' : undefined}
				itemstate={Boolean(timePeriodAnchorEl.unique) ? 'active' : undefined}
				sx={{background: theme.palette.background.paper + ' !important'}}
				{...evtPropsUnique}
			>
				<ComingSoonTooltip disabled={true}>
					<Box className="flex w-full">
						<Box className="flex items-center flex-1 space-x-8 font-medium">
							<span className="flex items-center justify-center w-20 h-20">
								<ClockIcon stroke={theme.palette.text.primary} />
							</span>
							<span>{timePeriodTitle.unique}</span>
							<StyledTooltip
								title={
									<>
										it is not tight to the creation date,
										<br /> it just time frame
									</>
								}
								placement="bottom"
								open={isTooltipUnique}
								onClose={handleTooltipUniqueClose}
							>
								<span ref={tooltipUniqueRef} className="flex items-center justify-center w-20 h-20">
									<InfoIcon size={20} stroke={theme.palette.text.primary} />
								</span>
							</StyledTooltip>
						</Box>
						<Box>
							<ArrowForwardIcon />
						</Box>
					</Box>
				</ComingSoonTooltip>
			</StyledMenuItem>
			<PercentageTimePeriodMenu
				{...{
					open: Boolean(timePeriodAnchorEl.unique),
					handleClose: () => handleClosePeriodAnchorEl('unique'),
					anchorEl: timePeriodAnchorEl.unique,
				}}
				field="unique"
				parentMenuItemRef={menuItemRefUnique}
				handleTooltipClose={handleTooltipUniqueClose}
				handleTooltipOpen={handleTooltipUniqueOpen}
				tooltipRef={tooltipUniqueRef}
			/>
			{showEuropeFilter && <Divider />}
			{showEuropeFilter && (
				<ComingSoonTooltip disabled={true}>
					<Box
						className={'flex items-start justify-between w-full px-4 py-6 mt-4 ' + (disabledSub ? '' : 'cursor-pointer')}
						style={{
							background: theme.palette.background.default,
							borderRadius: 4,
							opacity: disabledSub ? 0.35 : 1,
						}}
					>
						<Box className="flex items-start space-x-10 font-medium max-w-256">
							<span className="flex justify-center w-20 h-20">
								<EuropeIcon />
							</span>
							<span
								className="pr-24 font-normal text-12"
								style={{
									wordWrap: 'break-word',
									whiteSpace: 'normal',
									color: theme.palette.text.disabled,
								}}
							>
								This filter shows ads that have any kind of activity in European Union countries.
							</span>
						</Box>
						<Box className="w-20 h-20 px-6 py-6" style={{marginRight: 2}} onClick={handleCloseFilter}>
							<CloseIcon stroke="#9696B2" />
						</Box>
					</Box>
				</ComingSoonTooltip>
			)}
			{showEuropeFilter && (
				<ComingSoonTooltip disabled={true}>
					<Box>
						<Typography color={disabledSub ? 'text.disabled' : 'text.primary'} className="px-8 pt-10 font-medium text-14">
							Percentage change for Reach
						</Typography>
						<Box className="px-16 pb-20">
							<StyledSlider
								min={pageInitialState.percentageChange.audienceReach[0]}
								max={pageInitialState.percentageChange.audienceReach[1]}
								inputVal={adsStates}
								onChangeInputVal={(val) =>
									dispatch(
										setPercentageChangesFilter({
											name: 'audienceReach',
											value: val,
										}),
									)
								}
								value={reachStates}
								onChange={(e, values) => setReachStates(values)}
								onChangeCommitted={(e, value) =>
									dispatch(
										setPercentageChangesFilter({
											name: 'audienceReach',
											value: reachStates,
										}),
									)
								}
								disabled={disabledSub}
							/>
						</Box>
					</Box>
				</ComingSoonTooltip>
			)}
			{showEuropeFilter && (
				<StyledMenuItem
					ref={menuItemRefReach}
					className={'flex items-center justify-between ' + (disabledSub ? 'disabled' : '')}
					id="format-list-menu"
					aria-controls={Boolean(timePeriodAnchorEl.reach) ? 'format-menu' : undefined}
					aria-haspopup="true"
					aria-expanded={Boolean(timePeriodAnchorEl.reach) ? 'true' : undefined}
					itemstate={Boolean(timePeriodAnchorEl.reach) ? 'active' : undefined}
					sx={{
						background: theme.palette.background.paper + ' !important',
					}}
					{...evtPropsReach}
				>
					<ComingSoonTooltip disabled={true}>
						<Box className="flex w-full">
							<Box className="flex items-center flex-1 space-x-8 font-medium">
								<span className="flex items-center justify-center w-20 h-20">
									<ClockIcon stroke={theme.palette.text.primary} />
								</span>
								<span>{timePeriodTitle.reach}</span>
								<StyledTooltip
									title={
										<>
											it is not tight to the creation date,
											<br /> it just time frame
										</>
									}
									placement="bottom"
									open={isTooltipReach}
									onClose={handleTooltipReachClose}
								>
									<span ref={tooltipReachRef} className="flex items-center justify-center w-20 h-20">
										<InfoIcon size={20} stroke={theme.palette.text.primary} />
									</span>
								</StyledTooltip>
							</Box>
							<Box>
								<ArrowForwardIcon />
							</Box>
						</Box>
					</ComingSoonTooltip>
				</StyledMenuItem>
			)}
			{showEuropeFilter && (
				<PercentageTimePeriodMenu
					{...{
						open: Boolean(timePeriodAnchorEl.reach),
						handleClose: () => handleClosePeriodAnchorEl('reach'),
						anchorEl: timePeriodAnchorEl.reach,
					}}
					field="reach"
					parentMenuItemRef={menuItemRefReach}
					handleTooltipClose={handleTooltipReachClose}
					handleTooltipOpen={handleTooltipReachOpen}
					tooltipRef={tooltipReachRef}
				/>
			)}
		</>
	);
};

export function PercentageChangeMenu({open, handleClose, anchorEl, parentMenuItemRef, disabledSub, ...props}) {
	return (
		<HoverMenu {...{open, handleClose, anchorEl, parentMenuItemRef, ...props}} MenuCard={() => <MenuCard disabledSub={disabledSub} />} />
	);
}

export default function PercentageChange({active = false, disabledSub = true}) {
	const {percentageChange} = useSelector(selectPagesFilter);
	const theme = useTheme();
	const [open, setOpen] = useState(false);
	const [percentageChangeStyle, setPercentageChangeStyle] = useState('left-[-16px] sm:left-[286px]');

	const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
	const percentageChangeFilterRef = useRef(null);

	const handleTooltipOpen = () => {
		setOpen(true);
	};

	const handleTooltipClose = () => {
		setOpen(false);
	};

	const handleHover = () => {
		const percentageChangeFilterRect = percentageChangeFilterRef.current.getBoundingClientRect();
		const windowWidth = window.innerWidth;

		if (windowWidth - percentageChangeFilterRect.right < 300 && percentageChangeFilterRect.left > 300) {
			setPercentageChangeStyle('right-[-16px] sm:right-[266px]');
		} else {
			setPercentageChangeStyle('left-[-16px] sm:left-[286px]');
		}
	};

	return (
		<Box className="group" ref={percentageChangeFilterRef}>
			<StyledMenuItem
				className="flex items-center justify-between"
				id="average-duplication-menu-item"
				aria-haspopup="true"
				onClick={handleTooltipOpen}
				onMouseEnter={handleHover}
			>
				<Box className="flex items-center justify-between w-full">
					<Box className="flex items-center space-x-10">
						<span className="flex items-center justify-center w-20 h-20">
							<StyledIcon active={active}>
								<CurrentProgressionIcon stroke={theme.palette.text.primary} />
							</StyledIcon>
						</span>
						<span>
							Percentage Change{' '}
							{active &&
								`(${percentageChange.map((item) => makeKiroText(item)).join(' - ')}${
									pageInitialState.percentageChange[1] == percentageChange[1] ? '+' : ''
								})`}
						</span>
					</Box>
					<Box>
						<ArrowForwardIcon />
					</Box>
				</Box>
				<StyledScrollBox
					className={`${percentageChangeStyle} top-[32px] sm:top-[-12px] pt-[4px] w-0 group-hover:w-max scale-95 group-hover:scale-100 opacity-0 group-hover:opacity-100 transition-all overflow-hidden`}
				>
					<Box className="menu-card group-hover:p-[4px_8px] group-hover:m-[4px_4px_2px] w-[298px] border dark:border-transparent">
						<Box className="menu-body">
							<MenuCard disabledSub={disabledSub} />
						</Box>
					</Box>
				</StyledScrollBox>
			</StyledMenuItem>
		</Box>
	);
}
