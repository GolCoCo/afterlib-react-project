import {Box, Typography, styled, Popover, Grid, List, ListItemButton, ListItemText, Collapse, Divider} from '@mui/material';
import FilterSubMenuItem from 'app/shared-components/Filters/FilterSubMenuItem';
import {ResetIcon, AudienceReachIcon, CheckIcon, EuropeIconReach, PageDetailIcon} from 'app/shared-components/svgs';
import {useState, useEffect} from 'react';
import {useSelector, useDispatch} from 'react-redux';
import {ExpandLess, ExpandMore} from '@mui/icons-material';
import StyledSlider from 'app/shared-components/StyledSlider';
import {makeKiroText, getSliderPercentV, getSliderPercentValue, getSliderRealValue} from 'app/utils/index';
import {selectPagesFilter, setRangeFilter} from 'app/main/pages-page/store/filterSlice';
import {StyledFilterMenuBox} from '../AdvancedFilter';

export default function ThirdBlock() {
	const dispatch = useDispatch();
	const {audienceReach} = useSelector(selectPagesFilter);
	const [states, setStates] = useState(audienceReach);
	const [values, setValues] = useState([]);
	const [anchorEl, setAnchorEl] = useState(null);
	const open = Boolean(anchorEl);
	const [selected, setSelected] = useState(null);
	const [openCustom, setOpenCustom] = useState(false);
	const [isRange, setIsRange] = useState(false);
	const [menuText, setMenuText] = useState('Audience reach');

	const initialState = [0, 10000000];
	const filterRange = [50, 200];

	const ranges = [
		{label: '1K - 5K', value: [1000, 5000]},
		{label: '5K - 50K', value: [5000, 50000]},
		{label: '50K - 300K', value: [50000, 300000]},
		{label: '300K +', value: [300000, 10000000]},
	];

	const handleSelect = (range) => {
		setSelected(range.label);
		setStates(range.value);
		setIsRange(false);
	};

	const handlePopoverOpen = (event) => {
		setAnchorEl(event.currentTarget);
	};

	const handlePopoverClose = () => {
		setOpenCustom(false);
		setAnchorEl(null);
	};

	const handleCustomClick = () => {
		setOpenCustom(!openCustom);
	};

	const handleSliderChange = (e, value, saveValue = false) => {
		let selectedValue = getSliderPercentValue(value, initialState[0], initialState[1], filterRange[0], filterRange[1]);
		let updateValues = [states[0], states[1]];
		if (values[0] !== value[0]) {
			updateValues = [selectedValue[0], states[1]];
		} else if (values[1] !== value[1]) {
			updateValues = [states[0], selectedValue[1]];
		}
		setStates(updateValues);
		setIsRange(true);
		setSelected(null);
	};

	const showValuesLabel = (value) => {
		let ret = getSliderPercentV(value, initialState[0], initialState[1], filterRange[0], filterRange[1]);
		return <Box>{makeKiroText(ret, 0) + '' + (ret === initialState[1] ? '+' : '')}</Box>;
	};

	const handleReset = () => {
		dispatch(setRangeFilter({name: 'audienceReach', value: [0, 10000000]}));
		handlePopoverClose();
	};

	const handleConfirm = () => {
		dispatch(setRangeFilter({name: 'audienceReach', value: states}));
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

	useEffect(() => {
		setStates(audienceReach);
	}, [audienceReach]);

	useEffect(() => {
		setValues(getSliderRealValue(states, initialState[0], initialState[1], filterRange[0], filterRange[1]));
		if (states[0] === 0 && states[1] === 10000000) {
			setMenuText(`Audience reach`);
		} else {
			setMenuText(`Audience reach (${states[0] / 1000 + 'K'}-${states[1] / 1000 + 'K'})`);
		}
	}, [states]);

	return (
		<>
			<Box
				aria-owns={open ? 'mouse-over-popover' : undefined}
				aria-haspopup="true"
				onMouseEnter={handlePopoverOpen}
				onMouseLeave={handlePopoverClose}
			>
				<StyledFilterMenuBox className="border p-4 rounded-12 flex flex-col">
					<Box className="p-4 rounded-12" sx={{background: 'white'}}>
						<Box className="flex items-center justify-between p-8">
							<Box className="flex items-center justify-between space-x-5">
								<EuropeIconReach size={16} />
								<Typography className="font-medium text-12" color="#666666">
									EU transparency filters
								</Typography>
							</Box>
							<PageDetailIcon size="14" />
						</Box>
						<Box className="bg-[#EBEBEB] rounded-8">
							<FilterSubMenuItem IconComponent={AudienceReachIcon} text={menuText} isPopover={open} />
						</Box>
					</Box>
				</StyledFilterMenuBox>
			</Box>
			<Popover
				id="mouse-over-popover"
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
						position: 'relative !important',
						maxWidth: 'unset',
						marginLeft: '15px',
					},
				}}
			>
				<Box className="p-10 rounded-8 w-[280px]" width={300} sx={{width: '300px !important'}}>
					<Typography className="text-12 font-medium pb-5" color="#999999">
						Audience reach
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
								<ListItemText primary={`Custom range${isRange ? ` (${states[0]}-${states[1]})` : ''}`} />
								{openCustom ? <ExpandLess /> : <ExpandMore />}
							</ListItemButton>
							<Collapse in={openCustom} timeout="auto" unmountOnExit>
								<List component="div" disablePadding>
									<ListItemButton>
										<StyledSlider
											min={initialState[0]}
											max={initialState[1]}
											inputVal={states}
											onChangeInputVal={(val) => {
												setStates(val);
												setIsRange(true);
												setSelected(null);
											}}
											value={values}
											onChange={(e, value) => handleSliderChange(e, value, false)}
											onChangeCommitted={(e, value) => handleSliderChange(e, value, true)}
											showValuesLabel={showValuesLabel}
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
			</Popover>
		</>
	);
}
