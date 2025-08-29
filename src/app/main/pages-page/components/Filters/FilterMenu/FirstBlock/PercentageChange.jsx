import React, {useEffect, useState, useRef} from 'react';
import {useSelector} from 'react-redux';
import {useDispatch} from 'react-redux';
import {Box, Typography, Grid, Popover, styled, Divider, List, ListItemButton, ListItemText, Collapse, useTheme} from '@mui/material';
import {PercentageChangeIcon, ResetIcon, CheckIcon, CloseIcon, UniqueIcon} from 'app/shared-components/svgs';
import FilterSubMenuItem from 'app/shared-components/Filters/FilterSubMenuItem';
import {ExpandLess, ExpandMore} from '@mui/icons-material';
import StyledSlider from 'app/shared-components/StyledSlider';
import {
	selectPagesFilter,
	pageInitialState,
	setPercentageChangesFilter,
	setSortBy,
	setSortDirection,
} from 'app/main/pages-page/store/filterSlice';
import {selectPagesData, setShowEuropeFilter} from 'app/main/Mylibrary/store/pagesSlice';
import {setShowEuropeFilter as setShowEuropeFilterPage} from '../../../../../pages-page/store/pagesSlice';
import {ArrowForwardIcon, DuplicationIcon, AudienceReachIcon} from 'app/shared-components/svgs';
import {StyledMenuItem, StyledScrollBox} from 'app/shared-components/StyleMenuComponents';
import {
	makeKiroText,
	getSliderPercentV,
	getSliderPercentValue,
	getSliderRealValue,
	getSliderRealValue4Step,
	getSliderPercentValue4Step,
	getSliderPercentV4Step,
} from 'app/utils/index';

const ActiveAdsChange = ({handlePopoverClose, setMin, setMax}) => {
	const dispatch = useDispatch();
	const minVal = 0;
	const pagesFilter = useSelector(selectPagesFilter);
	const [selected, setSelected] = useState(null);
	const [openCustom, setOpenCustom] = useState(false);
	const [isRange, setIsRange] = useState(false);
	const [states, setStates] = useState(pagesFilter.percentageChange);

	const ranges = [
		{label: '20 - 100', value: [20, 100]},
		{label: '100 - 300', value: [100, 300]},
		{label: '300 - 500', value: [300, 500]},
		{label: '500 - 1000', value: [500, 1000]},
	];

	const handleSelect = (range) => {
		setSelected(range.label);
		const temp = {audienceReach: [0, 1000000], ads: range.value, uniqueAds: [0, 1000]};
		setStates(temp);
		setIsRange(false);
	};

	const updateStates = (idx, val, isDispatch) => {
		// let newStates = [...states];
		// let selectedValue =
		// 	idx === 0
		// 		? getSliderPercentValue(val, minVal, pageInitialState.percentageChange.ads[1 + 2 * idx], 50, 200)
		// 		: getSliderPercentValue4Step(val, minVal, pageInitialState.percentageChange.ads[1 + 2 * idx], 5000, 100000, 500000);
		// newStates.ads.splice(idx * 2, 2, ...selectedValue);

		// setStates(newStates);
		// setIsRange(true);
		// setSelected(null);
	};

	const showValuesLabel = (value, type) => {
		const idx = 1 + 2 * type;
		let ret = getSliderPercentV(value, minVal, pageInitialState.percentageChange[idx], 50, 200);
		return <Box>{makeKiroText(ret, 0) + '' + (ret === pageInitialState.percentageChange[idx] ? '+' : '')}</Box>;
	};

	const handleCustomClick = () => {
		setOpenCustom(!openCustom);
	};

	const handleReset = () => {
		dispatch(setPercentageChangesFilter(pageInitialState.percentageChange));
		setOpenCustom(false);
		setMin(0);
		setMax(1000);
		handlePopoverClose();
	};

	const handleConfirm = () => {
		dispatch(setPercentageChangesFilter({name: 'ads', value: states.ads}));
		setOpenCustom(false);
		setMin(states.ads[0]);
		setMax(states.ads[1]);
		handlePopoverClose();
	};

	const StyledBox = styled(Box)(({theme}) => ({
		background: '#F5F5F5',
		color: '#242424',
		fontWeight: '500',
		fontSize: '12px',
		'&:hover': {
			background: '#EBEBEB',
		},
		'&.greenbg': {
			background: '#50CD89',
		},
	}));

	return (
		<Box className="border">
			<Box className="p-10 rounded-8 w-[280px]" width={300} sx={{width: '300px !important'}}>
				<Typography className="text-12 font-medium pb-5" color="#999999">
					Active ads change
				</Typography>
				<Grid container spacing={1}>
					{ranges.map((range) => (
						<Grid item xs={6} key={range.label}>
							<StyledBox
								className={`flex items-center justify-between p-8 rounded-8 ${selected === range.label ? 'greenbg' : ''}`}
								onClick={() => handleSelect(range)}
							>
								{range.label}
								{selected === range.label && <CheckIcon size="16" stroke="#052C17" />}
							</StyledBox>
						</Grid>
					))}
				</Grid>
				<Box
					className="mt-8 rounded-8"
					sx={{
						background: '#F5F5F5',
						color: '#242424',
						fontWeight: '500',
						fontSize: '12px',
						'& .MuiList-root': {
							padding: 'unset',
						},
						'& .MuiListItemText-root > span': {
							color: '#242424 !important',
							fontWeight: '500 !important',
							fontSize: '12px !important',
						},
						'& .custome-range-item': {
							padding: '8px !important',
						},
						'& .MuiListItemButton-root:hover': {
							borderRadius: '8px !important',
						},
						'& .MuiListItemButton-root > svg': {
							width: '16px !important',
						},
						'& .MuiInput-root': {
							background: 'white',
						},
					}}
				>
					<List className="pt-4">
						<ListItemButton
							className="custome-range-item"
							onClick={handleCustomClick}
							sx={{
								'&:hover': {
									background: '#EBEBEB',
								},
								...(isRange && {
									background: '#50CD89',
									borderRadius: '8px',
								}),
							}}
						>
							<ListItemText primary={`Custom range${isRange ? ` (${states.ads[0]}-${states.ads[1]})` : ''}`} />
							{openCustom ? <ExpandLess /> : <ExpandMore />}
						</ListItemButton>
						<Collapse in={openCustom} timeout="auto" unmountOnExit>
							<List component="div" disablePadding>
								<ListItemButton>
									<StyledSlider
										min={minVal}
										max={pageInitialState.percentageChange.ads[1]}
										inputVal={states.ads[0]}
										onChangeInputVal={(val) => {
											const temp = {audienceReach: [0, 1000000], ads: val, uniqueAds: [0, 1000]};
											setStates(temp);
											setIsRange(true);
											setSelected(null);
										}}
										value={getSliderRealValue(states.ads[0], minVal, pageInitialState.percentageChange.ads[1], 50, 200)}
										onChange={(e, val) => updateStates(0, val, false)}
										onChangeCommitted={(e, val) => updateStates(0, val, true)}
										noLimit={1000}
										showValuesLabel={(val) => showValuesLabel(val, 0)}
									/>
								</ListItemButton>
							</List>
						</Collapse>
					</List>
				</Box>
			</Box>
			<Divider className="mt-12" />
			<Box className="flex items-center justify-between p-6" sx={{background: '#F5F5F5'}}>
				<Box
					className="flex items-center space-x-4 p-4"
					sx={{
						'&:hover': {
							background: 'white',
							borderRadius: '4px',
							border: '1px solid #BFBFBF',
						},
					}}
					onClick={handleReset}
				>
					<ResetIcon stroke="#242424" width="10" height="12" />
					<Typography className="text-10 font-medium" color="#3D3D3D">
						Reset
					</Typography>
				</Box>
				<Box
					className="flex items-center space-x-4 p-4"
					sx={{
						'&:hover': {
							background: 'white',
							borderRadius: '4px',
							border: '1px solid #BFBFBF',
						},
					}}
					onClick={handleConfirm}
				>
					<ResetIcon stroke="#242424" width="10" height="12" />
					<Typography className="text-10 font-medium" color="#3D3D3D">
						Confirm
					</Typography>
				</Box>
			</Box>
		</Box>
	);
};

const ReachChange = ({handlePopoverClose, setMin, setMax}) => {
	const theme = useTheme();
	const dispatch = useDispatch();
	const minVal = 0;
	const {showEuropeFilter} = useSelector(selectPagesData);
	const pagesFilter = useSelector(selectPagesFilter);
	const [selected, setSelected] = useState(null);
	const [openCustom, setOpenCustom] = useState(false);
	const [isRange, setIsRange] = useState(false);
	const [states, setStates] = useState(pagesFilter.percentageChange);
	const ranges = [
		{label: '20 - 100', value: [20, 100]},
		{label: '100 - 300', value: [100, 300]},
		{label: '300 - 500', value: [300, 500]},
		{label: '500 - 1000', value: [500, 1000]},
	];

	const handleSelect = (range) => {
		setSelected(range.label);
		const temp = {audienceReach: range.value, ads: [0, 1000], uniqueAds: [0, 1000]};
		setStates(temp);
		setIsRange(false);
	};

	const updateStates = (idx, val, isDispatch) => {
		let newStates = [...states];
		let selectedValue =
			idx === 0
				? getSliderPercentValue(val, minVal, pageInitialState.percentageChange[1 + 2 * idx], 50, 200)
				: getSliderPercentValue4Step(val, minVal, pageInitialState.percentageChange[1 + 2 * idx], 5000, 100000, 500000);
		newStates.splice(idx * 2, 2, ...selectedValue);

		setStates(newStates);
		setIsRange(true);
		setSelected(null);
	};

	const showValuesLabel4Step = (value, type) => {
		const idx = 1 + 2 * type;
		let ret = getSliderPercentV4Step(value, minVal, pageInitialState.percentageChange[idx], 5000, 100000, 500000);
		return <Box>{makeKiroText(ret, 0) + '' + (ret === pageInitialState.percentageChange[idx] ? '+' : '')}</Box>;
	};

	const handleCustomClick = () => {
		// setOpenCustom(!openCustom);
	};

	const handleReset = () => {
		dispatch(setPercentageChangesFilter(pageInitialState.percentageChange));
		setOpenCustom(false);
		setMin(0);
		setMax(1000000);
		handlePopoverClose();
	};

	const handleConfirm = () => {
		dispatch(setPercentageChangesFilter({name: 'audienceReach', value: states.audienceReach}));
		setOpenCustom(false);
		setMin(states.audienceReach[0]);
		setMax(states.audienceReach[1]);
		handlePopoverClose();
	};

	const handleCloseFilter = () => {
		dispatch(setShowEuropeFilter(false));
		dispatch(setShowEuropeFilterPage(false));
		if (adsFilters.sortBy === 'audience_reach') {
			dispatch(setSortBy('moved_percentage'));
		}
	};

	const StyledBox = styled(Box)(({theme}) => ({
		background: '#F5F5F5',
		color: '#242424',
		fontWeight: '500',
		fontSize: '12px',
		'&:hover': {
			background: '#EBEBEB',
		},
		'&.greenbg': {
			background: '#50CD89',
		},
	}));

	return (
		<Box className="border">
			<Box className="p-10 rounded-8 w-[280px]" width={300} sx={{width: '300px !important'}}>
				<Typography className="text-12 font-medium pb-5" color="#999999">
					Reach change
				</Typography>
				{showEuropeFilter && (
					<Box
						className="flex items-start justify-between w-full px-8 py-6 rounded mt-4"
						style={{
							background: '#F2F2F2',
						}}
					>
						<Box className="flex items-start space-x-10 font-medium">
							<span
								className="pr-24 font-400 text-12"
								style={{
									wordWrap: 'break-word',
									whiteSpace: 'normal',
									width: 234,
									color: '#3D3D3D',
								}}
							>
								This filter show ads that have any kind of activity in EU countries
							</span>
						</Box>
						<Box className="w-20 h-20 px-6 py-6" style={{marginRight: 2}} onClick={handleCloseFilter}>
							<CloseIcon stroke="#999999" />
						</Box>
					</Box>
				)}
				<Grid container spacing={1} className="mt-4">
					{ranges.map((range) => (
						<Grid item xs={6} key={range.label}>
							<StyledBox
								className={`flex items-center justify-between p-8 rounded-8 ${selected === range.label ? 'greenbg' : ''}`}
								onClick={() => handleSelect(range)}
							>
								{range.label}
								{selected === range.label && <CheckIcon size="16" stroke="#052C17" />}
							</StyledBox>
						</Grid>
					))}
				</Grid>
				<Box
					className="mt-8 rounded-8"
					sx={{
						background: '#F5F5F5',
						color: '#242424',
						fontWeight: '500',
						fontSize: '12px',
						'& .MuiList-root': {
							padding: 'unset',
						},
						'& .MuiListItemText-root > span': {
							color: '#242424 !important',
							fontWeight: '500 !important',
							fontSize: '12px !important',
						},
						'& .custome-range-item': {
							padding: '8px !important',
						},
						'& .MuiListItemButton-root:hover': {
							borderRadius: '8px !important',
						},
						'& .MuiListItemButton-root > svg': {
							width: '16px !important',
						},
						'& .MuiInput-root': {
							background: 'white',
						},
					}}
				>
					<List className="pt-4">
						<ListItemButton
							className="custome-range-item"
							onClick={handleCustomClick}
							sx={{
								'&:hover': {
									background: '#EBEBEB',
								},
								...(isRange && {
									background: '#50CD89',
									borderRadius: '8px',
								}),
							}}
						>
							<ListItemText primary={`Custom range${isRange ? ` (${states[0]}-${states[1]})` : ''}`} />
							{openCustom ? <ExpandLess /> : <ExpandMore />}
						</ListItemButton>
						<Collapse in={openCustom} timeout="auto" unmountOnExit>
							<List component="div" disablePadding>
								<ListItemButton>
									<StyledSlider
										min={minVal}
										max={pageInitialState.percentageChange[3]}
										inputVal={states[1]}
										onChangeInputVal={(val) => {
											const temp = [states[0], states[1], ...val];
											setStates(temp);
											setIsRange(true);
											setSelected(null);
										}}
										// value={getSliderRealValue4Step(states[1], minVal, pageInitialState.percentageChange[3], 5000, 100000, 500000)}
										onChange={(e, val) => updateStates(1, val, false)}
										onChangeCommitted={(e, val) => updateStates(1, val, true)}
										noLimit={pageInitialState.percentageChange[3]}
										showValuesLabel={(val) => showValuesLabel4Step(val, 1)}
									/>
								</ListItemButton>
							</List>
						</Collapse>
					</List>
				</Box>
			</Box>
			<Divider className="mt-12" />
			<Box className="flex items-center justify-between p-6" sx={{background: '#F5F5F5'}}>
				<Box
					className="flex items-center space-x-4 p-4"
					sx={{
						'&:hover': {
							background: 'white',
							borderRadius: '4px',
							border: '1px solid #BFBFBF',
						},
					}}
					onClick={handleReset}
				>
					<ResetIcon stroke="#242424" width="10" height="12" />
					<Typography className="text-10 font-medium" color="#3D3D3D">
						Reset
					</Typography>
				</Box>
				<Box
					className="flex items-center space-x-4 p-4"
					sx={{
						'&:hover': {
							background: 'white',
							borderRadius: '4px',
							border: '1px solid #BFBFBF',
						},
					}}
					onClick={handleConfirm}
				>
					<ResetIcon stroke="#242424" width="10" height="12" />
					<Typography className="text-10 font-medium" color="#3D3D3D">
						Confirm
					</Typography>
				</Box>
			</Box>
		</Box>
	);
};

const UniqueAdsChange = ({handlePopoverClose, setMin, setMax}) => {
	const theme = useTheme();
	const dispatch = useDispatch();
	const minVal = 0;
	const pagesFilter = useSelector(selectPagesFilter);
	const [selected, setSelected] = useState(null);
	const [openCustom, setOpenCustom] = useState(false);
	const [isRange, setIsRange] = useState(false);
	const [states, setStates] = useState(pagesFilter.percentageChange);
	const ranges = [
		{label: '20 - 100', value: [20, 100]},
		{label: '100 - 300', value: [100, 300]},
		{label: '300 - 500', value: [300, 500]},
		{label: '500 - 1000', value: [500, 1000]},
	];

	const handleSelect = (range) => {
		setSelected(range.label);
		const temp = {audienceReach: [0, 1000000], ads: [0, 1000], uniqueAds: range.value};
		setStates(temp);
		setIsRange(false);
	};

	const updateStates = (idx, val, isDispatch) => {
		let newStates = [...states];
		let selectedValue =
			idx === 0
				? getSliderPercentValue(val, minVal, pageInitialState.percentageChange[1 + 2 * idx], 50, 200)
				: getSliderPercentValue4Step(val, minVal, pageInitialState.percentageChange[1 + 2 * idx], 5000, 100000, 500000);
		newStates.splice(idx * 2, 2, ...selectedValue);

		setStates(newStates);
		setIsRange(true);
		setSelected(null);
	};

	const showValuesLabel4Step = (value, type) => {
		const idx = 1 + 2 * type;
		let ret = getSliderPercentV4Step(value, minVal, pageInitialState.percentageChange[idx], 5000, 100000, 500000);
		return <Box>{makeKiroText(ret, 0) + '' + (ret === pageInitialState.percentageChange[idx] ? '+' : '')}</Box>;
	};

	const handleCustomClick = () => {
		// setOpenCustom(!openCustom);
	};

	const handleReset = () => {
		dispatch(setPercentageChangesFilter(pageInitialState.percentageChange));
		setOpenCustom(false);
		setMin(0);
		setMax(1000);
		handlePopoverClose();
	};

	const handleConfirm = () => {
		dispatch(setPercentageChangesFilter({name: 'uniqueAds', value: states.uniqueAds}));
		setOpenCustom(false);
		setMin(states.uniqueAds[0]);
		setMax(states.uniqueAds[1]);
		handlePopoverClose();
	};

	const handleCloseFilter = () => {
		dispatch(setShowEuropeFilter(false));
		dispatch(setShowEuropeFilterPage(false));
		if (adsFilters.sortBy === 'audience_reach') {
			dispatch(setSortBy('moved_percentage'));
		}
	};

	const StyledBox = styled(Box)(({theme}) => ({
		background: '#F5F5F5',
		color: '#242424',
		fontWeight: '500',
		fontSize: '12px',
		'&:hover': {
			background: '#EBEBEB',
		},
		'&.greenbg': {
			background: '#50CD89',
		},
	}));

	return (
		<Box className="border">
			<Box className="p-10 rounded-8 w-[280px]" width={300} sx={{width: '300px !important'}}>
				<Typography className="text-12 font-medium pb-5" color="#999999">
					Unique Ads change
				</Typography>
				<Grid container spacing={1} className="mt-4">
					{ranges.map((range) => (
						<Grid item xs={6} key={range.label}>
							<StyledBox
								className={`flex items-center justify-between p-8 rounded-8 ${selected === range.label ? 'greenbg' : ''}`}
								onClick={() => handleSelect(range)}
							>
								{range.label}
								{selected === range.label && <CheckIcon size="16" stroke="#052C17" />}
							</StyledBox>
						</Grid>
					))}
				</Grid>
				<Box
					className="mt-8 rounded-8"
					sx={{
						background: '#F5F5F5',
						color: '#242424',
						fontWeight: '500',
						fontSize: '12px',
						'& .MuiList-root': {
							padding: 'unset',
						},
						'& .MuiListItemText-root > span': {
							color: '#242424 !important',
							fontWeight: '500 !important',
							fontSize: '12px !important',
						},
						'& .custome-range-item': {
							padding: '8px !important',
						},
						'& .MuiListItemButton-root:hover': {
							borderRadius: '8px !important',
						},
						'& .MuiListItemButton-root > svg': {
							width: '16px !important',
						},
						'& .MuiInput-root': {
							background: 'white',
						},
					}}
				>
					<List className="pt-4">
						<ListItemButton
							className="custome-range-item"
							onClick={handleCustomClick}
							sx={{
								'&:hover': {
									background: '#EBEBEB',
								},
								...(isRange && {
									background: '#50CD89',
									borderRadius: '8px',
								}),
							}}
						>
							<ListItemText primary={`Custom range${isRange ? ` (${states[0]}-${states[1]})` : ''}`} />
							{openCustom ? <ExpandLess /> : <ExpandMore />}
						</ListItemButton>
						<Collapse in={openCustom} timeout="auto" unmountOnExit>
							<List component="div" disablePadding>
								<ListItemButton>
									<StyledSlider
										min={minVal}
										max={pageInitialState.percentageChange[3]}
										inputVal={states[1]}
										onChangeInputVal={(val) => {
											const temp = [states[0], states[1], ...val];
											setStates(temp);
											setIsRange(true);
											setSelected(null);
										}}
										// value={getSliderRealValue4Step(states[1], minVal, pageInitialState.percentageChange[3], 5000, 100000, 500000)}
										onChange={(e, val) => updateStates(1, val, false)}
										onChangeCommitted={(e, val) => updateStates(1, val, true)}
										noLimit={pageInitialState.percentageChange[3]}
										showValuesLabel={(val) => showValuesLabel4Step(val, 1)}
									/>
								</ListItemButton>
							</List>
						</Collapse>
					</List>
				</Box>
			</Box>
			<Divider className="mt-12" />
			<Box className="flex items-center justify-between p-6" sx={{background: '#F5F5F5'}}>
				<Box
					className="flex items-center space-x-4 p-4"
					sx={{
						'&:hover': {
							background: 'white',
							borderRadius: '4px',
							border: '1px solid #BFBFBF',
						},
					}}
					onClick={handleReset}
				>
					<ResetIcon stroke="#242424" width="10" height="12" />
					<Typography className="text-10 font-medium" color="#3D3D3D">
						Reset
					</Typography>
				</Box>
				<Box
					className="flex items-center space-x-4 p-4"
					sx={{
						'&:hover': {
							background: 'white',
							borderRadius: '4px',
							border: '1px solid #BFBFBF',
						},
					}}
					onClick={handleConfirm}
				>
					<ResetIcon stroke="#242424" width="10" height="12" />
					<Typography className="text-10 font-medium" color="#3D3D3D">
						Confirm
					</Typography>
				</Box>
			</Box>
		</Box>
	);
};

export default function PercentageChange() {
	const [anchorEl, setAnchorEl] = useState(null);
	const open = Boolean(anchorEl);
	const [menuText, setMenuText] = useState('Percentage change');

	const [adsText, setAdsText] = useState('Active ads change');
	const [adsMin, setAdsMin] = useState(0);
	const [adsMax, setAdsMax] = useState(1000);
	const [adsStyle, setAdsStyle] = useState('left-[-16px] sm:left-[300px]');
	const adsFilterRef = useRef(null);

	const [reachText, setReachText] = useState('Audience react change');
	const [reachMin, setReachMin] = useState(0);
	const [reachMax, setReachMax] = useState(1000000);
	const [reachStyle, setReachStyle] = useState('left-[-16px] sm:left-[296px]');
	const reachFilterRef = useRef(null);

	const [uniqueText, setUniqueText] = useState('Unique ads change');
	const [uniqueMin, setUniqueMin] = useState(0);
	const [uniqueMax, setUniqueMax] = useState(1000);
	const [uniqueStyle, setUniqueStyle] = useState('left-[-16px] sm:left-[296px]');
	const uniqueFilterRef = useRef(null);

	const [filterType, setFilterType] = useState('');

	const handlePopoverOpen = (event) => {
		setAnchorEl(event.currentTarget);
	};

	const handlePopoverClose = () => {
		setAnchorEl(null);
	};

	const handleAdsHover = (e) => {
		setFilterType('ads');
		const adsFilterRect = adsFilterRef.current.getBoundingClientRect();
		const windowWidth = window.innerWidth;

		if (windowWidth - adsFilterRect.right < 300) {
			setAdsStyle('right-[-16px] sm:right-[300px] opacity-1');
		} else {
			setAdsStyle('left-[-16px] sm:left-[300px] opacity-1');
		}
	};

	const handleReachHover = () => {
		setFilterType('reach');
		const reachFilterRect = reachFilterRef.current.getBoundingClientRect();
		const windowWidth = window.innerWidth;

		if (windowWidth - reachFilterRect.right < 300) {
			setReachStyle('right-[-16px] sm:right-[296px] opacity-1');
		} else {
			setReachStyle('left-[-16px] sm:left-[296px] opacity-1');
		}
	};

	const handleUniqueHover = () => {
		setFilterType('unique');
		const uniqueFilterRect = uniqueFilterRef.current.getBoundingClientRect();
		const windowWidth = window.innerWidth;

		if (windowWidth - uniqueFilterRect.right < 300) {
			setUniqueStyle('right-[-16px] sm:right-[296px] opacity-1');
		} else {
			setUniqueStyle('left-[-16px] sm:left-[296px] opacity-1');
		}
	};

	useEffect(() => {
		if (adsMin === 0 && adsMax === 1000) {
			setAdsText('Active ads change');
		} else {
			setAdsText(`Active ads change (${adsMin}-${adsMax})`);
		}
	}, [adsMin, adsMax]);

	useEffect(() => {
		if (reachMin === 0 && reachMax === 1000000) {
			setReachText('Audience react change');
		} else {
			setReachText(`Audience react change (${reachMin}-${reachMax})`);
		}
	}, [reachMin, reachMax]);

	useEffect(() => {
		if (uniqueMin === 0 && uniqueMax === 1000) {
			setUniqueText('Unique ads change');
		} else {
			setUniqueText(`Unique ads change (${uniqueMin}-${uniqueMax})`);
		}
	}, [uniqueMin, uniqueMax]);

	useEffect(() => {
		let falseCount = 0;

		if (adsText !== 'Active ads change') falseCount++;
		if (reachText !== 'Audience react change') falseCount++;
		if (uniqueText !== 'Unique ads change') falseCount++;
		switch (falseCount) {
			case 0:
				setMenuText('Percentage change');
				break;
			case 1:
				setMenuText('Percentage change (1)');
				break;
			case 2:
				setMenuText('Percentage change (2)');
				break;
			case 3:
				setMenuText('Percentage change (3)');
				break;
			default:
				console.error('Unexpected falseCount value:', falseCount);
		}
	}, [adsText, reachText, uniqueText]);

	return (
		<>
			<Box
				aria-owns={open ? 'percentage-over-popover' : undefined}
				aria-haspopup="true"
				onMouseEnter={handlePopoverOpen}
				onMouseLeave={handlePopoverClose}
			>
				<FilterSubMenuItem IconComponent={PercentageChangeIcon} text={menuText} isPopover={open} />
			</Box>
			<Popover
				id="percentage-over-popover"
				open={open}
				anchorEl={anchorEl}
				anchorOrigin={{
					vertical: 'top',
					horizontal: 'right',
				}}
				className="cursor-pointer"
				onClose={handlePopoverClose}
				sx={{
					'& .MuiPaper-elevation': {
						marginLeft: '15px',
						background: 'unset !important',
						boxShadow: 'unset !important',
					},
				}}
			>
				<Box className="w-[700px] h-[350px] overflow-y-hidden">
					<Box className="rounded-8 p-4 border w-[300px]" bgcolor="white">
						<Box className="group" ref={adsFilterRef}>
							<StyledMenuItem
								className="flex items-center justify-between"
								id="ads-menu"
								aria-haspopup="true"
								onMouseEnter={(e) => handleAdsHover(e)}
								sx={{
									padding: 'unset !important',
								}}
							>
								<Box
									className="flex items-center justify-between w-full cursor-pointer p-8 rounded-4"
									sx={{
										'&:hover': {
											background: '#F2F2F2',
											'& path': {
												stroke: '#242424',
											},
										},
									}}
								>
									<Box className="flex items-center space-x-6">
										<DuplicationIcon size="16" stroke="#242424" />
										<Typography className="font-medium text-14" color="background.bg_color">
											{adsText}
										</Typography>
									</Box>
									<Box>
										<ArrowForwardIcon stroke="#999999" />
									</Box>
								</Box>
								<StyledScrollBox
									className={`${adsStyle} top-[32px] sm:top-[-12px] pt-[4px] group-hover:w-max scale-95 group-hover:scale-100 opacity-0 group-hover:opacity-100 transition-all overflow-hidden group-hover:overflow-visible w-auto`}
									sx={
										filterType === 'ads' && {
											position: 'absolute',
											zIndex: '9999',
										}
									}
								>
									<ActiveAdsChange handlePopoverClose={handlePopoverClose} setMin={setAdsMin} setMax={setAdsMax} />
								</StyledScrollBox>
							</StyledMenuItem>
						</Box>
						<Box className="group" ref={reachFilterRef}>
							<StyledMenuItem
								className="flex items-center justify-between"
								id="reach-menu"
								aria-haspopup="true"
								onMouseEnter={handleReachHover}
								sx={{
									padding: 'unset !important',
								}}
							>
								<Box
									className="flex items-center justify-between w-full cursor-pointer p-8 rounded-4"
									sx={{
										'&:hover': {
											background: '#F2F2F2',
											'& path': {
												stroke: '#242424',
											},
										},
									}}
								>
									<Box className="flex items-center space-x-6">
										<AudienceReachIcon size="16" stroke="#242424" />
										<Typography className="font-medium text-14" color="background.bg_color">
											{reachText}
										</Typography>
									</Box>
									<Box>
										<ArrowForwardIcon stroke="#999999" />
									</Box>
								</Box>
								<StyledScrollBox
									className={`${reachStyle} top-[32px] sm:top-[-12px] pt-[4px] group-hover:w-max scale-95 group-hover:scale-100 opacity-0 group-hover:opacity-100 transition-all overflow-hidden group-hover:overflow-visible w-auto`}
									sx={
										filterType === 'reach' && {
											position: 'absolute',
											zIndex: '9999',
										}
									}
								>
									<ReachChange handlePopoverClose={handlePopoverClose} setMin={setReachMin} setMax={setReachMax} />
								</StyledScrollBox>
							</StyledMenuItem>
						</Box>
						<Box className="group" ref={uniqueFilterRef}>
							<StyledMenuItem
								className="flex items-center justify-between"
								id="unique-menu"
								aria-haspopup="true"
								onMouseEnter={handleUniqueHover}
								sx={{
									padding: 'unset !important',
								}}
							>
								<Box
									className="flex items-center justify-between w-full cursor-pointer p-8 rounded-4"
									sx={{
										'&:hover': {
											background: '#F2F2F2',
											'& path': {
												stroke: '#242424',
											},
										},
									}}
								>
									<Box className="flex items-center space-x-6">
										<UniqueIcon size="16" stroke="#242424" />
										<Typography className="font-medium text-14" color="background.bg_color">
											{uniqueText}
										</Typography>
									</Box>
									<Box>
										<ArrowForwardIcon stroke="#999999" />
									</Box>
								</Box>
								<StyledScrollBox
									className={`${uniqueStyle} top-[32px] sm:top-[-12px] pt-[4px] group-hover:w-max scale-95 group-hover:scale-100 opacity-0 group-hover:opacity-100 transition-all overflow-hidden group-hover:overflow-visible w-auto`}
									sx={
										filterType === 'unique' && {
											position: 'absolute',
											zIndex: '9999',
										}
									}
								>
									<UniqueAdsChange handlePopoverClose={handlePopoverClose} setMin={setUniqueMin} setMax={setUniqueMax} />
								</StyledScrollBox>
							</StyledMenuItem>
						</Box>
					</Box>
				</Box>
			</Popover>
		</>
	);
}
