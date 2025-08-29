import React, {useEffect, useState} from 'react';
import {Box, Skeleton} from '@mui/material';
import {
	FilterAdIcon,
	FilterDiameterIcon,
	FilterPresetIcon,
	FilterRocketIcon,
	NextSearchIcon,
	PageIcon,
	PresetIcon,
	PreviousSearchAdIcon,
	PreviousSearchIcon,
	RecommendationsIcon,
} from 'app/shared-components/svgs';
import {SearchFilterCard, SearchResultActionButton} from './Common';
import {ImageWithSkeleton} from './Common';
import {useGetRecommendationsMutation} from '../api';
import {useDispatch} from 'react-redux';
import {adsFilterInitialState, applyFilterPreset} from '../../ads/store/filterSlice';
import {formatNumber} from 'app/utils/index';
import {useUpdatePresetsMutation} from '../../ads/api';
import {selectAdsState} from '../../ads/store/adsSlice';
import {useSelector} from 'react-redux';
import {useSnackbar} from 'notistack';
import {FilterContainer} from './PresetFilterContainer';

const SearchResultSkeleton = () => {
	return (
		<Box
			className="flex flex-col border-[1px] border-[#eceff5] border-solid bg-[#FFFFFF] rounded-[4px] w-full"
			style={{
				flexBasis: 'calc(50% - 4px)',
				userSelect: 'none',
			}}
		>
			<Box className="px-[8px] py-[12px] flex flex-col gap-[8px] box-border">
				<Box className="font-[700] text-[14px] leading-[16px] text-[#242424]">
					<Skeleton variant="text" sx={{fontSize: '14px'}} className="w-[100px]" />
				</Box>
				<Box className="flex flex-wrap gap-[4px] ">
					<Skeleton variant="text" sx={{fontSize: '14px'}} className="w-[100px]" />
				</Box>
			</Box>
			<Box className="flex flex-wrap border-y-[1px] border-[#eceff5]">
				<ImageWithSkeleton width={'20%'} onlySkeleton={true} className="w-1/5 border-1 border-t-0 border-l-0 border-[#FFFFFF]" />
				<ImageWithSkeleton width={'20%'} onlySkeleton={true} className="w-1/5 border-1 border-t-0  border-[#FFFFFF]" />
				<ImageWithSkeleton width={'20%'} onlySkeleton={true} className="w-1/5 border-1 border-t-0  border-[#FFFFFF]" />
				<ImageWithSkeleton width={'20%'} onlySkeleton={true} className="w-1/5 border-1 border-t-0  border-[#FFFFFF]" />
				<ImageWithSkeleton width={'20%'} onlySkeleton={true} className="w-1/5 border-1 border-t-0 border-r-0 border-[#FFFFFF]" />
				<ImageWithSkeleton width={'20%'} onlySkeleton={true} className="w-1/5 border-1 border-b-0 border-l-0 border-[#FFFFFF]" />
				<ImageWithSkeleton width={'20%'} onlySkeleton={true} className="w-1/5 border-1 border-b-0 border-[#FFFFFF]" />
				<ImageWithSkeleton width={'20%'} onlySkeleton={true} className="w-1/5 border-1 border-b-0 border-[#FFFFFF]" />
				<ImageWithSkeleton width={'20%'} onlySkeleton={true} className="w-1/5 border-1 border-b-0 border-[#FFFFFF]" />
				<ImageWithSkeleton width={'20%'} onlySkeleton={true} className="w-1/5 border-1 border-b-0  border-r-0 border-[#FFFFFF]" />
			</Box>
			<Box className="flex gap-[8px] p-[8px]">
				<Skeleton variant="rounded" className="w-full" height={20} />
				<Skeleton variant="rounded" className="w-full" height={20} />
			</Box>
		</Box>
	);
};

const rightFilters = [
	'trendFactor',
	'performance',
	'duplicates',
	'category_values',
	'technology_slugs',
	'percentage_change',
	'countries',
	'languages',
	'displayFormat',
	'publisherPlatform',
	'cta',
	'dateRange',
	'pageTotalAds',
	'pageUniqueAds',
	'pageAverageDuplicates',
	'pageAudienceReach',
	'pageIGLikes',
	'pageLikes',
	'audienceReach',
	'audienceGender',
	'audienceAge',
];

const extraFilters = ['advancedCategories', 'advancedTechnologies', 'advancedCountries', 'advancedLanguages', 'advancedDisplayFormats'];

const visiableFilters = (data) => {
	let filters = [];
	for (let key in data.setting) {
		if (rightFilters.includes(key)) filters.push(key);
	}
	return filters;
};

const generateFilterText = (name, filterData) => {
	return '';
};

const convertMaxNumberString = (number) => {
	if (number == 100000000) return '1000+';
	return number;
};

const availableFilterCount = (data) => {
	let count = 0;
	if (data.setting && data.setting.trendFactor) count++;
	if (data.setting && data.setting.performance) count++;
	if (data.setting && data.setting.duplicates) count++;
	return count;
};
const RecommendationPreset = ({data}) => {
	const {enqueueSnackbar} = useSnackbar();
	const dispatch = useDispatch();
	const [savePreset, {isLoading: isLoadingAds, isSuccess: isSuccessAds}] = useUpdatePresetsMutation();

	useEffect(() => {
		if (isSuccessAds) {
			enqueueSnackbar('Recommended preset is saved successfully', {
				variant: 'success',
			});
		}
	}, [isSuccessAds]);

	const handleSearch = () => {
		// let filter = {...data.setting};
		// const altKeyPairs = {
		// 	dateRangeFilter: 'dateRange',
		// 	sortByFilter: 'sortBy',
		// 	sortDirectionFilter: 'sortDirection',
		// };
		// Object.keys(altKeyPairs).map((key) => {
		// 	if (filter.hasOwnProperty(key)) {
		// 		filter[altKeyPairs[key]] = filter[key];
		// 		delete filter[key];
		// 	}
		// });
		// localStorage.setItem('afterlib_filter_ads', JSON.stringify({...adsFilterInitialState, ...filter}));
		// dispatch(applyFilterPreset({...adsFilterInitialState, ...filter}));
		// window.open(`${window.location.origin}/ads`, '_blank');
	};

	const handleSavePreset = () => {
		savePreset({
			setting: data.setting,
			presetName: data.name,
			isPagePreset: data.isPageSetting,
			isGeneralRecomm: false,
		});
	};
	return (
		<Box
			className="flex flex-col border-[0.5px] border-[#D0D0D0] border-solid bg-[#FFFFFF] rounded-[8px] w-full"
			style={{
				flexBasis: 'calc(50% - 4px)',
				userSelect: 'none',
			}}
		>
			<Box className="px-[8px] py-[8px] flex flex-col gap-[8px] box-border">
				<Box className="font-[700] text-[14px] leading-[16px] text-[#242424]">{data.name}</Box>
				<Box className="flex flex-wrap gap-[4px] ">
					<Box
						className="flex flex-row p-[0px] px-[4px] gap-[4px] border-[0.5px] border-solid border-[#DADADA] rounded-[8px] justify-center items-center h-fit cursor-pointer min-h-[18px] hover:border-[1.5px] hover:border-[#BFBFBF]"
						onClick={handleSavePreset}
					>
						<FilterPresetIcon />

						<span className="font-[500] text-[10px] text-[#242424] leading-[14px]">Save preset</span>
					</Box>

					<FilterContainer preset={data} />
				</Box>
			</Box>
			<Box className="flex flex-wrap border-y-[1px] border-[#eceff5]">
				<ImageWithSkeleton
					width={'20%'}
					src={`https://cdn.afterlib.com/${data.imageUrls[0]}`}
					className="w-1/5 border-1 border-t-0 border-l-0 border-[#FFFFFF]"
				/>
				<ImageWithSkeleton
					width={'20%'}
					src={`https://cdn.afterlib.com/${data.imageUrls[1]}`}
					className="w-1/5 border-1 border-t-0  border-[#FFFFFF]"
				/>
				<ImageWithSkeleton
					width={'20%'}
					src={`https://cdn.afterlib.com/${data.imageUrls[2]}`}
					className="w-1/5 border-1 border-t-0  border-[#FFFFFF]"
				/>
				<ImageWithSkeleton
					width={'20%'}
					src={`https://cdn.afterlib.com/${data.imageUrls[3]}`}
					className="w-1/5 border-1 border-t-0  border-[#FFFFFF]"
				/>
				<ImageWithSkeleton
					width={'20%'}
					src={`https://cdn.afterlib.com/${data.imageUrls[4]}`}
					className="w-1/5 border-1 border-t-0 border-r-0 border-[#FFFFFF]"
				/>
				<ImageWithSkeleton
					width={'20%'}
					src={`https://cdn.afterlib.com/${data.imageUrls[5]}`}
					className="w-1/5 border-1 border-b-0 border-l-0 border-[#FFFFFF]"
				/>
				<ImageWithSkeleton
					width={'20%'}
					src={`https://cdn.afterlib.com/${data.imageUrls[6]}`}
					className="w-1/5 border-1 border-b-0 border-[#FFFFFF]"
				/>
				<ImageWithSkeleton
					width={'20%'}
					src={`https://cdn.afterlib.com/${data.imageUrls[7]}`}
					className="w-1/5 border-1 border-b-0 border-[#FFFFFF]"
				/>
				<ImageWithSkeleton
					width={'20%'}
					src={`https://cdn.afterlib.com/${data.imageUrls[8]}`}
					className="w-1/5 border-1 border-b-0 border-[#FFFFFF]"
				/>
				<ImageWithSkeleton
					width={'20%'}
					src={`https://cdn.afterlib.com/${data.imageUrls[9]}`}
					className="w-1/5 border-1 border-b-0  border-r-0 border-[#FFFFFF]"
				/>
			</Box>
			<Box className="flex gap-[8px] p-[8px] font-[500] text-[12px] text-[#242424]">
				{!data.isPageSetting ? (
					<SearchResultActionButton className="w-full" onClick={handleSearch}>
						<FilterAdIcon />
						{formatNumber(data.adsTotalCount ?? 0)} ads
						<PreviousSearchIcon />
					</SearchResultActionButton>
				) : (
					<SearchResultActionButton className="w-full" onClick={handleSearch}>
						<PageIcon />
						{formatNumber(data.pagesTotalCount ?? 0)} pages
						<PreviousSearchIcon />
					</SearchResultActionButton>
				)}
			</Box>
		</Box>
	);
};

const Recommendations = () => {
	const [getRecommendations, {data, isLoading, isError, isSuccess, error}] = useGetRecommendationsMutation();

	useEffect(() => {
		getRecommendations({page: 1, isGeneralRecomm: true, sortBy: 'name', sortDirection: 'desc'});
	}, []);

	useEffect(() => {
		if (isSuccess) {
			console.log(data);
		}
	}, [isLoading, isSuccess]);
	return (
		<Box className="mt-[32px] px-4">
			{/* Component Heading */}
			<Box className="mb-[15px]">
				<Box className="flex flex-row items-center">
					<Box className="px-[3px] py-[4.5px]">
						<RecommendationsIcon />
					</Box>
					<Box className="font-[700] text-[18px] text-[#242424] ml-[3px] leading-[24px]">Recommendations</Box>
				</Box>
				<Box className="font-[400] text-[14px] leading-[20px] text-[#999]">We analyze & prepare searching results just for you</Box>
			</Box>
			{/* Recommendation Ad Collection Cards */}
			<Box className="w-full gap-[8px] grid grid-cols-1 md:grid-cols-2">
				{isLoading ? (
					<>
						<SearchResultSkeleton />
						<SearchResultSkeleton />
						<SearchResultSkeleton />
						<SearchResultSkeleton />
					</>
				) : (
					data && data.result && data.result.slice(0, 4).map((data, index) => <RecommendationPreset data={data} key={index} />)
				)}
			</Box>
		</Box>
	);
};

export default Recommendations;
