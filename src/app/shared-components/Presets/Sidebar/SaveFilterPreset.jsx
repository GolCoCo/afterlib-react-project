import {useState, useEffect} from 'react';
import {Button, styled, Box, InputBase, useTheme, Popover} from '@mui/material';
import StyledTooltipBlack from 'app/shared-components/StyledTooltipBlack';
import {CheckIcon, PresetIcon} from 'app/shared-components/svgs';
import {adsFilterInitialState, selectAdsFilters} from 'app/main/ads/store/filterSlice';
import {pageInitialState, selectPagesFilter} from 'app/main/pages-page/store/filterSlice';
import {filterUpdatedValuesExt} from 'app/utils/index';
import {selectAdsState, setPresets as setPresetsAds} from 'app/main/ads/store/adsSlice';
import {useUpdatePresetsMutation as useUpdatePresetsMutationAds} from 'app/main/ads/api';
import {selectPagesData, setPresets as setPresetsPage} from 'app/main/pages-page/store/pagesSlice';
import {useUpdatePresetsMutation as useUpdatePresetsMutationPage} from 'app/main/pages-page/api';
import {useSelector, useDispatch} from 'react-redux';
import SuccessToast from './SuccessToast';
import {selectPresetPageState, setCurrentPagePresetName} from 'app/main/presets/store/filterSlice';

const StyledPopover = styled(Popover)(({theme}) => ({
	zIndex: 1500,
	'& .MuiPopover-root': {
		width: 'fit-content',
	},
	'& .MuiPaper-root': {
		minWidth: '250px',
		maxWidth: '250px',
	},
	'& .caption': {
		color: '#AAA',
	},
	'& .menu-item-hover': {
		marginLeft: -8,
		marginRight: -8,
		paddingLeft: 8,
		paddingRight: 8,
	},
	'& .menu-item-hover.hide-item': {
		marginLeft: 0,
		marginRight: 0,
		paddingLeft: 10,
		paddingRight: 10,
	},
	'& .menu-item-hover:hover': {
		background: theme.palette.text.primary_10,
	},
}));

const StyledInput = styled(InputBase)(() => ({
	display: 'flex',
	flexDirection: 'col',
	alignItems: 'flex-start',
	width: '100%',
	height: 32,
	minHeight: 32,
	gap: 8,
	fontStyle: 'normal',
	fontSize: 12,
	fontWeight: 400,
	color: '#242424',
	'& .MuiInputBase-input': {
		borderRadius: 8,
		paddingLeft: 8,
		border: '2px solid #BFBFBF',
	},
}));

export const SaveFilterPreset = ({type}) => {
	const theme = useTheme();
	const dispatch = useDispatch();

	const [anchorEl, setAnchorEl] = useState(null);

	const open = Boolean(anchorEl);

	const handleClick = (event) => {
		setAnchorEl(event.currentTarget);
	};

	const handleClose = () => {
		setAnchorEl(null);
	};

	// save preset filters

	const {currentPagePresetName} = useSelector(selectPresetPageState);

	const [presetName, setPresetName] = useState('');
	const [allPresets, setAllPresets] = useState([]);

	const selectStatesPage = useSelector(selectPagesData);
	const {presets} = useSelector(type === 'ads' ? selectAdsState : selectPagesData);

	const [updatePresetsAds, {isLoading: isLoadingAds, isSuccess: isSuccessAds}] = useUpdatePresetsMutationAds();
	const [updatePresetsPage, {isLoading: isLoadingPage, isSuccess: isSuccessPage}] = useUpdatePresetsMutationPage();

	const [appliedFiltersAds, setAppliedFiltersAds] = useState({});
	const [appliedFiltersPage, setAppliedFiltersPage] = useState({});

	const selectStatesFilterAds = useSelector(selectAdsFilters);
	const selectStatesFilterPage = useSelector(selectPagesFilter);

	const [openToast, setOpenToast] = useState(false);

	useEffect(() => {
		const afAds = filterUpdatedValuesExt(adsFilterInitialState, selectStatesFilterAds, [
			'rowsPerPage',
			'favoritesOnly',
			'hiddenAdsOnly',
			'page',
		]);
		setAppliedFiltersAds(afAds);
	}, [selectStatesFilterAds]);

	useEffect(() => {
		const afPage = filterUpdatedValuesExt(pageInitialState, selectStatesFilterPage, [
			'rowsPerPage',
			'favoritesOnly',
			'hiddenAdsOnly',
			'page',
		]);
		setAppliedFiltersPage(afPage);
	}, [selectStatesFilterPage]);

	useEffect(() => {
		if (isSuccessAds) {
			dispatch(setPresetsAds(allPresets));
			setOpenToast(true);
		}
	}, [isSuccessAds]);

	useEffect(() => {
		if (isSuccessPage) {
			dispatch(setPresetsPage(allPresets));
			setOpenToast(true);
		}
	}, [isSuccessPage]);

	const changeName = (value) => {
		setPresetName(value);
	};

	const handleSave = () => {
		if (presetName.trim() === '') {
			return;
		}

		let presetInfo = {name: presetName, info: type == 'ads' ? appliedFiltersAds : appliedFiltersPage};
		let newPresets = [...presets, presetInfo];
		let meta_preset_items = [];
		newPresets.forEach((preset) => meta_preset_items.push(JSON.stringify(preset)));

		setAllPresets(newPresets);
		if (type === 'ads') updatePresetsAds({setting: appliedFiltersAds, presetName, isPagePreset: false, isGeneralRecomm: false});
		else if (type === 'page') updatePresetsPage({setting: appliedFiltersPage, presetName, isPagePreset: true, isGeneralRecomm: false});
		dispatch(setCurrentPagePresetName(presetName));
		handleClose();
	};

	return (
		<>
			<StyledTooltipBlack
				title={
					<p className="flex h-full text-12 font-medium items-center justify-center text-[#FFFFFF]">
						Good, now save the filter settings as a preset
					</p>
				}
				arrow
				placement="bottom"
			>
				<Button
					color="primary"
					variant="contained"
					style={{maxHeight: '24px', minHeight: '24px', borderRadius: 8}}
					sx={{
						border: '0.5px solid #DADADA',
						backgroundColor: 'white',
						'&:hover': {
							border: '1px solid',
							minHeight: 24,
							maxHeight: 24,
							borderRadius: 2,
						},
					}}
					startIcon={<PresetIcon stroke={theme.palette.background.bg_color} />}
					onClick={handleClick}
				>
					{currentPagePresetName}
				</Button>
			</StyledTooltipBlack>
			<StyledPopover
				open={open}
				anchorEl={anchorEl}
				onClose={handleClose}
				anchorOrigin={{
					vertical: 'bottom',
					horizontal: 'left',
				}}
				style={{
					top: 10,
				}}
			>
				<Box className="flex flex-col">
					<Box className="flex flex-col p-8 gap-10 w-full">
						<p className="text-12 font-medium text-[#3D3D3D]">Preset name</p>
						<StyledInput onChange={(e) => changeName(e.target.value)} placeholder="Preset name" />
					</Box>
					<Box className="flex w-full justify-end bg-[#F5F5F5] p-6 gap-6 border-t">
						<Box
							className="flex items-center p-4 gap-4 rounded-4 bg-[#999999] text-[#FFFFFF] text-10 font-light hover:bg-[#3D3D3D] cursor-pointer"
							onClick={handleSave}
						>
							<CheckIcon stroke={'#FFFFFF'} size={12} />
							Save filter preset
						</Box>
					</Box>
				</Box>
			</StyledPopover>

			<SuccessToast openToast={openToast} setOpenToast={setOpenToast} />
		</>
	);
};
