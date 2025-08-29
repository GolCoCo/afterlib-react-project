import React, {useEffect, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {Box, Button, Divider, styled, TextField, Tooltip, Typography} from '@mui/material';
import PresetFilters from './Filters/index';
import {CheckIcon} from 'app/shared-components/svgs';
import {selectAdsState, setPresets as setPresetsAds} from 'app/main/ads/store/adsSlice';
import {useUpdatePresetsMutation as useUpdatePresetsMutationAds} from 'app/main/ads/api';
import {selectPagesData, setPresets as setPresetsPage} from 'app/main/pages-page/store/pagesSlice';
import {useUpdatePresetsMutation as useUpdatePresetsMutationPage} from 'app/main/pages-page/api';

export const StyledInput = styled(TextField)(({theme}) => ({
	input: {
		color: theme.palette.text.secondary,
		fontSize: 12,
	},
	'& .MuiInputBase-root': {
		minHeight: 32,
	},
}));

export default function SavePresets({handleCancel, page, appliedFilters}) {
	const dispatch = useDispatch();
	const [saveComplete, setSaveComplete] = useState(false);
	const [presetName, setPresetName] = useState('');
	const [allPresets, setAllPresets] = useState([]);
	const [presetNameTooltip, setPresetNameTooltip] = useState('');

	const {presets} = useSelector(page === 'ads' ? selectAdsState : selectPagesData);

	const [updatePresetsAds, {isLoading: isLoadingAds, isSuccess: isSuccessAds}] = useUpdatePresetsMutationAds();

	const [updatePresetsPage, {isLoading: isLoadingPage, isSuccess: isSuccessPage}] = useUpdatePresetsMutationPage();

	const handleSave = () => {
		if (presetName.trim() === '') {
			setPresetNameTooltip('Please input Preset name.');
			return;
		}
		setPresetNameTooltip('');

		let presetInfo = {name: presetName, info: appliedFilters};
		let newPresets = [...presets, presetInfo];
		let meta_preset_items = [];
		newPresets.forEach((preset) => meta_preset_items.push(JSON.stringify(preset)));

		setAllPresets(newPresets);
		if (page === 'ads') updatePresetsAds({setting: appliedFilters, presetName, isPagePreset: false, isGeneralRecomm: false});
		else if (page === 'page') updatePresetsPage({setting: appliedFilters, presetName, isPagePreset: true, isGeneralRecomm: false});
	};

	useEffect(() => {
		if (isSuccessAds) {
			dispatch(setPresetsAds(allPresets));
			setSaveComplete(true);
		}
	}, [isSuccessAds]);

	useEffect(() => {
		if (isSuccessPage) {
			dispatch(setPresetsPage(allPresets));
			setSaveComplete(true);
		}
	}, [isSuccessPage]);

	const onChangePresetName = (evt) => {
		setPresetName(evt.target.value);
		setPresetNameTooltip('');
	};

	return (
		<>
			{!saveComplete && ( // saving form
				<>
					<Typography color="text.primary" className="font-medium" style={{padding: '5px 50px 15px 50px'}}>
						Giving this preset a name and use it later on
					</Typography>
					<StyledInput
						id="presets-name"
						placeholder="Preset name"
						size="small"
						color="secondary"
						inputProps={{style: {textAlign: 'center', padding: 8}}}
						fullWidth
						value={presetName}
						onChange={onChangePresetName}
					/>
					<PresetFilters page={page} filters={appliedFilters} className="mt-12 text-center" />
					<Divider style={{margin: '12px -12px 12px -12px'}} />
					<Box className="flex">
						<Button className="font-medium text-12" variant="outlined" style={{width: 130}} onClick={handleCancel}>
							Cancel
						</Button>
						<div className="flex-1"></div>
						<Tooltip title={presetNameTooltip} arrow placement="top">
							<Button className="font-medium text-12" color="success" variant="contained" style={{width: 130}} onClick={handleSave}>
								Save
							</Button>
						</Tooltip>
					</Box>
				</>
			)}
			{saveComplete && ( // saved presets
				<Box className="p-12">
					<Box
						className="flex justify-center w-32 h-32 pt-10"
						style={{
							background: '#50CD89',
							borderRadius: 16,
							margin: '20px auto 10px auto',
						}}
					>
						<CheckIcon />
					</Box>
					<Typography color="text.primary" className="mb-10">
						Preset is saved
					</Typography>
				</Box>
			)}
		</>
	);
}
