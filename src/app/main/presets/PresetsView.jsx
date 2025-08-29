import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {Box} from '@mui/material';
import {PresetCard, PresetCardSkeleton} from './PresetCard';
import {useGetMyPresetsMutation} from './api';
import {HowToSavePresetsDialog} from './HowToSaveDialog';
import ProgressBar from 'app/shared-components/ProgressBar';
import {PresetSearchInput} from 'app/shared-components/search/PresetSearchInput';
import _ from 'lodash';
import {AdvancedSearchInputBox} from 'app/shared-components/search/AdvancedSearchInputBox';
import {selectPresetPageState} from './store/filterSlice';
import {useSelector} from 'react-redux';
import SortComponent from './components/SortPopover';

export const PresetsView = ({reload}) => {
	const [showMyPresets, setShowMyPresets] = useState(true);
	const [showHowTo, setShowHowTo] = useState(false);
	const [searchQuery, setSearchQuery] = useState('');

	const pageRef = useRef(null);
	const pageNoRef = useRef(1);
	const isFetching = useRef(false);
	const isNoMore = useRef(false);
	const presets = useRef([]);
	const [refreshKey, setRefreshKey] = useState(0);

	const presetPageState = useSelector(selectPresetPageState);
	const hasSearchState = useMemo(() => {
		return !_.isEmpty(presetPageState.searchText) || !presetPageState.isAdvancedSearch;
	}, [presetPageState]);

	const [
		getMyPresets,
		{data: presetsData, isSuccess: isPresetsFetched, isLoading: isLoadingPresets, isError: isErrorLoadingPresets, error: loadingPresetsError},
	] = useGetMyPresetsMutation();

	useEffect(() => {
		presets.current = [];
		pageNoRef.current = 1;
		isNoMore.current = false;
		setRefreshKey((refreshKey) => refreshKey + 1);
	}, [showMyPresets]);

	useEffect(() => {
		getMyPresets({page: pageNoRef.current, isGeneralRecomm: !showMyPresets, ...presetPageState});
		pageNoRef.current = 0;
		presets.current = [];
		if (pageRef.current) {
			pageRef.current.addEventListener('scroll', handleScroll);
		}
		return () => {
			if (pageRef.current) {
				pageRef.current.removeEventListener('scroll', handleScroll);
			}
		};
	}, [getMyPresets, showMyPresets]);

	useEffect(() => {}, [refreshKey]);

	useEffect(() => {
		if (isPresetsFetched && presetsData) {
			if (presetsData.result.length == 0 || presetsData.result.length != 20) isNoMore.current = true;
			if (!hasSearchState && presetsData.result.length == 0 && presets.current.length == 0 && _.isEmpty(searchQuery)) {
				reload();
			}
			presets.current = presets.current.concat(presetsData.result);
			setRefreshKey((refreshKey) => refreshKey + 1);
			isFetching.current = false;
		}
		if (isErrorLoadingPresets) {
			isFetching.current = false;
		}
	}, [isPresetsFetched, isErrorLoadingPresets, loadingPresetsError, presetsData]);

	useEffect(() => {
		pageNoRef.current = 1;
		presets.current = [];
		getMyPresets({page: pageNoRef.current, isGeneralRecomm: !showMyPresets, ...presetPageState});
	}, [presetPageState]);

	const handlePageChange = (_pageNo) => {
		getMyPresets({page: _pageNo, isGeneralRecomm: !showMyPresets});
		pageNoRef.current++;
	};

	const handleScroll = (e) => {
		const bottom = Math.abs(e.target.scrollHeight - e.target.scrollTop - e.target.clientHeight) < 5;
		if (bottom && !isLoadingPresets && !isFetching.current && !isNoMore.current) {
			handlePageChange(isNoMore.current ? pageNoRef.current : pageNoRef.current + 1);
			isFetching.current = true;
		}
	};

	const updatePresets = (action, payload) => {
		if (action == 'DELETE') {
			const {presetId} = payload;
			presets.current = presets.current.filter((_) => _.id != presetId);
			if (presets.current.length == 0 && isNoMore.current == true) {
				reload();
			}
			setRefreshKey((refreshKey) => refreshKey + 1);
		}
		if (action == 'UPDATE NAME') {
			const {id, name} = payload;
			const index = presets.current.findIndex((_) => _.id == id);
			if (index != -1) {
				presets.current = presets.current.map((preset, idx) => (idx == index ? {...preset, name} : preset));
				setRefreshKey((refreshKey) => refreshKey + 1);
			}
		}
		if (action == 'DUPLICATE') {
			const {originId, duplicateData} = payload;
			const index = presets.current.findIndex((_) => _.id == originId);
			const hasSame = presets.current.findIndex((_) => _.id == duplicateData.id);
			if (index != -1 && hasSame == -1) {
				presets.current = [...presets.current.slice(0, index + 1), duplicateData, ...presets.current.slice(index + 1)];
				setRefreshKey((refreshKey) => refreshKey + 1);
			}
		}
		if (action == 'UPDATE FILTER') {
			const {originId, updatedData} = payload;
			const index = presets.current.findIndex((_) => _.id == originId);
			if (index != -1) {
				presets.current = presets.current.map((preset, idx) => (idx == index ? {...updatedData} : preset));
				setRefreshKey((refreshKey) => refreshKey + 1);
			}
		}
	};

	return (
		<div className="w-full h-full relative overflow-auto" ref={pageRef}>
			<div className="w-full absolute flex justify-center align-middle">
				<Box className="w-full p-[32px] flex flex-col gap-[16px]">
					<Box className="text-[32px] font-[750] text-[#242424] select-none">Filter Presets</Box>
					<Box className="flex flex-col md:flex-row justify-between p-0 gap-[8px] md:gap-[16px] items-start">
						<div className="flex flex-col md:flex-row gap-[8px] p-0 items-start md:items-center">
							<HowToSavePresetsDialog open={showHowTo} setShowHowTo={setShowHowTo}></HowToSavePresetsDialog>
							<div>
								<Box className="bg-white border-1 border-solid border-[#DADADA] rounded-[8px] gap-[4px] p-[4px] w-fit flex flex-row text-[12px] font-[500] leading-[16px]">
									<div
										className={`${
											showMyPresets ? 'bg-[#242424] text-white' : 'bg-white text-[#242424] hover:bg-[#F2F2F2]'
										} rounded-[8px] w-fit py-[4px] px-[8px] select-none cursor-pointer leading-[16px]  transition-all`}
										onClick={() => setShowMyPresets(true)}
									>
										My presets
									</div>
									<div
										className={`${
											!showMyPresets ? 'bg-[#242424] text-white' : 'bg-white text-[#242424] hover:bg-[#F2F2F2]'
										} rounded-[8px] w-fit py-[4px] px-[8px]  select-none cursor-pointer leading-[16px]  transition-all`}
										onClick={() => setShowMyPresets(false)}
									>
										Suggested presets
									</div>
								</Box>
							</div>
							<button
								className="w-fit h-max p-[8px] flex flex-row gap-[4px] bg-[#FFF]  rounded-[8px] border-1 border-solid border-[#D0D0D0] items-center"
								onClick={() => {
									setShowHowTo(true);
								}}
							>
								<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
									<path
										d="M8 5.33333H8.00667M8 10.6667V7H7.33333M8 10.6667H7.33333M8 10.6667H8.66667M8 14C11.3137 14 14 11.3137 14 8C14 4.68629 11.3137 2 8 2C4.68629 2 2 4.68629 2 8C2 11.3137 4.68629 14 8 14Z"
										stroke="#242424"
										strokeWidth="1.5"
										strokeLinecap="round"
										strokeLinejoin="round"
									/>
								</svg>

								<span className="text-[12px] font-[500] text-[#242424] leading-[16px]">How to save preset</span>
							</button>
							<SortComponent />

							<AdvancedSearchInputBox hasAdvancedSearch={true} searchFor="presets" />
						</div>

						<button
							className="w-fit p-[8px] flex flex-row gap-[4px] bg-[#FFF]  rounded-[8px] border-1 border-solid border-[#D0D0D0] items-center"
							onClick={() => {
								setShowHowTo(true);
							}}
						>
							<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
								<path
									d="M5.66663 13.9998V9.6665M5.66663 9.6665H7.66663L12.6666 12.6665V2.6665L7.66663 5.6665H4.66663C3.56206 5.6665 2.66663 6.56193 2.66663 7.6665V7.6665C2.66663 8.77107 3.56206 9.6665 4.66663 9.6665H5.66663Z"
									stroke="#242424"
									strokeWidth="1.5"
									strokeLinecap="round"
									strokeLinejoin="round"
								/>
							</svg>

							<span className="text-[12px] font-[500] text-[#242424] leading-[16px]">Give us feedback</span>
						</button>
					</Box>
					<Box className="grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-[32px]">
						{presets.current &&
							presets.current.map((preset, index) => (
								<PresetCard preset={preset} key={index} updatePresets={updatePresets} isSuggested={!showMyPresets} />
							))}
						{isLoadingPresets && [...Array(6)].map((_) => <PresetCardSkeleton />)}
					</Box>
				</Box>
			</div>
		</div>
	);
};
