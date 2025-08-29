import React, {useEffect, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {Box, styled, Typography} from '@mui/material';
import PresetFilters from './Filters';
import {CloseIcon, DeleteIcon, SmallTickIcon} from 'app/shared-components/svgs';
import StyledPopover from '../StyledPopover';
import {selectAdsState, setPresets as setPresetsAds} from 'app/main/ads/store/adsSlice';
import {selectPagesData, setPresets as setPresetsPage} from 'app/main/pages-page/store/pagesSlice';
import {useUpdatePresetsMutation as useUpdatePresetsMutationAds} from 'app/main/ads/api';
import {useUpdatePresetsMutation as useUpdatePresetsMutationPage} from 'app/main/pages-page/api';
import {
	setActiveAdsFilter,
	setAudienceGenderFilter,
	setCountriesFilter,
	setCTAFilter,
	setDateRange as setDateRangeAds,
	setDatePeriod as setDatePeriodAds,
	setDisplayFormatFilter,
	setEuropeanTargetedFilter,
	setLanguageFilter,
	setPerformanceFilter,
	setPublisherFilter,
	setSliderFilter,
	setTrendFactorFilter,
	setTechnologiesFilter,
	setAdvancedFilter as setAdvancedFilterAds,
	setCategoryFilter,
	setSortBy as setSortByAds,
	setSortDirection as setSortDirectionAds,
	setPageDateRange,
	setPageDatePeriod,
} from 'app/main/ads/store/filterSlice';
import {
	setDateRange as setDateRangePage,
	setDatePeriod as setDatePeriodPage,
	setMultiSelectFilter,
	setRangeFilter,
	setPercentageChangesFilter,
	setAdvancedFilter as setAdvancedFilterPage,
	setSortBy as setSortByPage,
	setSortDirection as setSortDirectionPage,
} from 'app/main/pages-page/store/filterSlice';
import {ThemeColor} from 'app/main/ads/components/Filters/util';
import {resetFilters as resetFiltersAds} from 'app/main/ads/store/filterSlice';
import {resetFilters as resetFiltersPages} from 'app/main/pages-page/store/filterSlice';

export const getFilterFieldFunction = (page) => {
	let fieldFuncRelative = [];
	if (page === 'ads') {
		fieldFuncRelative.push({
			field: 'audienceAge',
			func: setSliderFilter,
			param: 1,
		});
		fieldFuncRelative.push({
			field: 'audienceGender',
			func: setAudienceGenderFilter,
		});
		fieldFuncRelative.push({
			field: 'audienceReach',
			func: setSliderFilter,
			param: 1,
		});
		fieldFuncRelative.push({field: 'countries', func: setCountriesFilter});
		fieldFuncRelative.push({
			field: 'category_values',
			func: setCategoryFilter,
		});
		fieldFuncRelative.push({field: 'cta', func: setCTAFilter});
		fieldFuncRelative.push({field: 'dateRange', func: setDateRangeAds});
		fieldFuncRelative.push({field: 'datePeriod', func: setDatePeriodAds});
		fieldFuncRelative.push({
			field: 'displayFormat',
			func: setDisplayFormatFilter,
		});

		fieldFuncRelative.push({field: 'duplicates', func: setActiveAdsFilter});
		fieldFuncRelative.push({
			field: 'european_targeted',
			func: setEuropeanTargetedFilter,
		});
		fieldFuncRelative.push({field: 'languages', func: setLanguageFilter});
		fieldFuncRelative.push({
			field: 'percentage_change',
			func: setSliderFilter,
			param: 1,
		});
		fieldFuncRelative.push({
			field: 'performance',
			func: setPerformanceFilter,
		});
		fieldFuncRelative.push({
			field: 'publisherPlatform',
			func: setPublisherFilter,
		});
		fieldFuncRelative.push({
			field: 'trendFactor',
			func: setTrendFactorFilter,
		});
		fieldFuncRelative.push({
			field: 'technology_slugs',
			func: setTechnologiesFilter,
		});
		fieldFuncRelative.push({
			field: 'advancedTechnologies',
			func: setAdvancedFilterAds,
			param: 3,
		});
		fieldFuncRelative.push({
			field: 'advancedCountries',
			func: setAdvancedFilterAds,
			param: 3,
		});
		fieldFuncRelative.push({
			field: 'advancedLanguages',
			func: setAdvancedFilterAds,
			param: 3,
		});
		fieldFuncRelative.push({
			field: 'advancedDisplayFormats',
			func: setAdvancedFilterAds,
			param: 3,
		});
		fieldFuncRelative.push({
			field: 'pageTotalAds',
			func: setSliderFilter,
			param: 1,
		});
		fieldFuncRelative.push({
			field: 'pageUniqueAds',
			func: setSliderFilter,
			param: 1,
		});
		fieldFuncRelative.push({
			field: 'pageAverageDuplicates',
			func: setSliderFilter,
			param: 1,
		});
		fieldFuncRelative.push({
			field: 'pageLikes',
			func: setSliderFilter,
			param: 1,
		});
		fieldFuncRelative.push({
			field: 'pageIGLikes',
			func: setSliderFilter,
			param: 1,
		});
		fieldFuncRelative.push({
			field: 'pageAudienceReach',
			func: setSliderFilter,
			param: 1,
		});
		fieldFuncRelative.push({
			field: 'pageDateRange',
			func: setPageDateRange,
			param: 4,
		});
		fieldFuncRelative.push({
			field: 'pageDatePeriod',
			func: setPageDatePeriod,
			param: 4,
		});
		fieldFuncRelative.push({
			field: 'sortBy',
			func: setSortByAds,
			param: 4,
		});
		fieldFuncRelative.push({
			field: 'sortDirection',
			func: setSortDirectionAds,
			param: 4,
		});
	} else if (page === 'page') {
		fieldFuncRelative.push({field: 'ads', func: setRangeFilter, param: 2});
		fieldFuncRelative.push({
			field: 'audienceReach',
			func: setRangeFilter,
			param: 2,
		});
		fieldFuncRelative.push({
			field: 'countries',
			func: setMultiSelectFilter,
			param: 2,
		});
		fieldFuncRelative.push({field: 'dateRange', func: setDateRangePage});
		fieldFuncRelative.push({field: 'datePeriod', func: setDatePeriodPage});
		fieldFuncRelative.push({
			field: 'languages',
			func: setMultiSelectFilter,
			param: 2,
		});
		fieldFuncRelative.push({
			field: 'pageIgFollowers',
			func: setRangeFilter,
			param: 2,
		});
		fieldFuncRelative.push({
			field: 'pageLikes',
			func: setRangeFilter,
			param: 2,
		});
		fieldFuncRelative.push({
			field: 'pagesAverageDuplicates',
			func: setRangeFilter,
			param: 2,
		});
		fieldFuncRelative.push({
			field: 'percentage_change',
			func: setPercentageChangesFilter,
			param: 2,
		});
		fieldFuncRelative.push({
			field: 'performance',
			func: setRangeFilter,
			param: 2,
		});
		fieldFuncRelative.push({
			field: 'technology_slugs',
			func: setMultiSelectFilter,
			param: 2,
		});
		fieldFuncRelative.push({
			field: 'category_values',
			func: setMultiSelectFilter,
			param: 2,
		});
		fieldFuncRelative.push({
			field: 'trendFactor',
			func: setRangeFilter,
			param: 2,
		});
		fieldFuncRelative.push({
			field: 'uniqueAds',
			func: setRangeFilter,
			param: 2,
		});
		fieldFuncRelative.push({
			field: 'advancedTechnologies',
			func: setAdvancedFilterPage,
			param: 3,
		});
		fieldFuncRelative.push({
			field: 'advancedCountries',
			func: setAdvancedFilterPage,
			param: 3,
		});
		fieldFuncRelative.push({
			field: 'advancedLanguages',
			func: setAdvancedFilterPage,
			param: 3,
		});
		fieldFuncRelative.push({
			field: 'sortBy',
			func: setSortByPage,
			param: 4,
		});
		fieldFuncRelative.push({
			field: 'sortDirection',
			func: setSortDirectionPage,
			param: 4,
		});
	}

	return fieldFuncRelative;
};

export default function PresetListItem({page, index, preset}) {
	const dispatch = useDispatch();
	const [closePopover, setClosePopover] = useState(0);
	const [allPresets, setAllPresets] = useState([]);

	const {presets} = useSelector(page === 'ads' ? selectAdsState : selectPagesData);

	const [updatePresetsAds, {isLoading: isLoadingAds, isSuccess: isSuccessAds}] = useUpdatePresetsMutationAds();

	const [updatePresetsPage, {isLoading: isLoadingPage, isSuccess: isSuccessPage}] = useUpdatePresetsMutationPage();

	const StyledBox = styled(Box)(({theme}) => ({
		background: theme.palette.background.bg_5,
		borderRadius: 4,
		border: '1px solid ' + ThemeColor('primary_5'),
		padding: '3px 4px',
	}));

	const handleDeletePreset = (e) => {
		let newPresets = [...presets];
		newPresets.splice(index, 1);
		let meta_preset_items = [];
		newPresets.forEach((preset) => meta_preset_items.push(JSON.stringify(preset)));

		setAllPresets(newPresets);
		if (page === 'ads') updatePresetsAds({meta_ad_preset_items: meta_preset_items});
		else if (page === 'page') updatePresetsPage({meta_page_preset_items: meta_preset_items});

		handleCancelDelete();
		e.stopPropagation();
	};

	useEffect(() => {
		if (isSuccessAds) {
			dispatch(setPresetsAds(allPresets));
		}
	}, [isSuccessAds]);

	useEffect(() => {
		if (isSuccessPage) {
			dispatch(setPresetsPage(allPresets));
		}
	}, [isSuccessPage]);

	const handleCancelDelete = () => {
		setClosePopover(closePopover + 1);
	};

	const handleApplyPresets = () => {
		const filter = preset.info;
		let fieldFuncRelative = getFilterFieldFunction(page);
		if (page === 'ads') {
			dispatch(resetFiltersAds());
		} else if (page === 'page') {
			dispatch(resetFiltersPages());
		}

		let keys = Object.keys(filter);
		keys.forEach((key) => {
			const matchingFunc = fieldFuncRelative.find((item) => item.field === key);
			if (matchingFunc) {
				const {func, param} = matchingFunc;
				if (key === 'percentage_change' && page === 'page') {
					for (const [percentKey, value] of Object.entries(filter[key])) {
						dispatch(func({name: percentKey, value: value}));
					}
				} else if (param === 1) {
					dispatch(func({filterField: key, value: filter[key]}));
				} else if (param === 2) {
					dispatch(func({name: key, value: filter[key]}));
				} else if (param === 3) {
					let subname = '';
					if (key === 'advancedTechnologies') {
						subname = 'technologies';
					} else if (key === 'advancedCountries') {
						subname = 'countries';
					} else if (key === 'advancedLanguages') {
						subname = 'languages';
					} else if (key === 'advancedDisplayFormats') {
						subname = 'displayFormats';
					}

					dispatch(
						func({
							name: key,
							subname: subname,
							value: filter[key][subname],
							filterScope: filter[key].filterScope,
						}),
					);
				} else {
					dispatch(func(filter[key]));
				}
			}
		});
	};

	return (
		<Box className="py-10 pl-10 pr-12" style={{borderBottom: 'solid 1px ' + ThemeColor('primary_5')}}>
			<Box className="flex cursor-pointer">
				<Typography className="flex-1 font-medium text-left text-14" onClick={handleApplyPresets}>
					{preset.name}
				</Typography>
				<StyledPopover
					closePopover={closePopover}
					title={
						<Box className="cursor-pointer">
							<DeleteIcon className="cursor-pointer" fill="#9696B2" />
						</Box>
					}
					body={
						<StyledBox className="flex ">
							<Typography color="text.primary" className="text-10">
								Are you sure?
							</Typography>
							<Box className="mt-3 ml-4 cursor-pointer" onClick={handleDeletePreset}>
								<SmallTickIcon fill="#9696B2" />
							</Box>
							<Box className="mx-4 mt-3 cursor-pointer" onClick={handleCancelDelete}>
								<CloseIcon />
							</Box>
						</StyledBox>
					}
					anchorOrigin={{
						vertical: 'top',
						horizontal: 'right',
					}}
					transformOrigin={{
						vertical: 'top',
						horizontal: 'right',
					}}
				></StyledPopover>
			</Box>
			<PresetFilters filters={preset.info} className="text-left" />
		</Box>
	);
}
