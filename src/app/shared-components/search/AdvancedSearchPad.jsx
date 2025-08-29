import {Collapse, Fade, Popover, Slide, Switch, Typography} from '@mui/material';
import {useTheme} from '@mui/styles';
import {bindPopover} from 'material-ui-popup-state';
import {useCallback, useEffect, useState} from 'react';
import {useDispatch} from 'react-redux';
import styled from 'styled-components';
import {selectAdsFilters, setSearch as setAdsSearch, setAdvSearchFilter as setAdsAdvSearchFilter} from 'app/main/ads/store/filterSlice';
import {selectPagesFilter, setSearch as setPageSearch} from 'app/main/pages-page/store/filterSlice';
import {useSelector} from 'react-redux';
import {selectAdsState} from 'app/main/ads/store/adsSlice';
import {selectPrevSearches, updatePrevSearches} from 'app/store/defaultSlice';
import _, {debounce} from 'lodash';
import axios from 'axios';
import {
	selectPresetPageState,
	setSearch as setPresetSearch,
	setAdvSearchFilter as setPresetAdvSearchFilter,
} from 'app/main/presets/store/filterSlice';

const AntSwitch = styled(Switch)(({theme}) => ({
	width: 28,
	height: 16,
	padding: 0,
	display: 'flex',
	'&:active': {
		'& .MuiSwitch-thumb': {
			width: 15,
		},
		'& .MuiSwitch-switchBase.Mui-checked': {
			transform: 'translateX(9px)',
		},
	},
	'& .MuiSwitch-switchBase': {
		padding: 3,
		'&.Mui-checked': {
			transform: 'translateX(12px)',
			color: '#fff',
			'& + .MuiSwitch-track': {
				opacity: 1,
				backgroundColor: '#50CD89',
				border: 'solid 0.5px #098441',
			},
		},
	},
	'& .MuiSwitch-thumb': {
		boxShadow: '0 2px 4px 0 rgb(0 35 11 / 20%)',
		width: 10,
		height: 10,
		borderRadius: 6,
		transition: theme.transitions.create(['width'], {
			duration: 200,
		}),
	},
	'& .MuiSwitch-track': {
		borderRadius: 16 / 2,
		opacity: 1,
		backgroundColor: '#DADADA',
		border: 'solid 1.5px #BFBFBF',
		boxSizing: 'border-box',
	},
}));

const SearchIcon = () => {
	return (
		<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
			<path
				d="M8.92614 8.92638L12.6667 12.667M6.33341 10.0003C8.35846 10.0003 10.0001 8.3587 10.0001 6.33366C10.0001 4.30861 8.35846 2.66699 6.33341 2.66699C4.30837 2.66699 2.66675 4.30861 2.66675 6.33366C2.66675 8.3587 4.30837 10.0003 6.33341 10.0003Z"
				stroke="#999999"
				strokeWidth="1.5"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</svg>
	);
};
const CloseIcon = ({...props}) => {
	return (
		<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="cursor-pointer" {...props}>
			<rect width="16" height="16" rx="4" fill="#F5F5F5" />
			<path d="M6 6L10 10M10 6L6 10" stroke="#DADADA" stroke-width="1.5" strokeLinecap="round" strokeLinejoin="round" />
		</svg>
	);
};

const searchTypeRows = [
	{id: 1, label: "Ad's copy", value: 'ad_copy', disabled: false},
	{id: 2, label: 'Page name', value: 'brand_name', disabled: false},
	{id: 3, label: 'Website copy', value: 'website_copy', disabled: true},
	{id: 4, label: 'Link URL', value: 'website_url', disabled: false},
	{id: 5, label: 'UTM code', value: 'utm_code', disabled: false},
];

export const AdvancedSearchPad = ({popupState, searchFor = 'meta_ads', hasAdvancedSearch}) => {
	const theme = useTheme();
	const dispatch = useDispatch();

	const [searchTypeValue, setSearchTypeValue] = useState(searchTypeRows[0]);

	const prevSearches = useSelector(selectPrevSearches);
	const hasSearchHistory = prevSearches && prevSearches.length > 0;

	const isSearchForAds = searchFor == 'meta_ads';
	const isSearchForPage = searchFor == 'pages_library';
	const isSearchForPresets = searchFor == 'presets';

	const {searchText, search_groups, search_scope, isAdvancedSearch: storedIsAdvancedSearch} = useSelector(selectAdsFilters);
	const {searchText: searchTextPage} = useSelector(selectPagesFilter);
	const {
		searchText: presetSearchText,
		search_groups: presetSearchGroups,
		search_scope: presetSearchScope,
		isAdvancedSearch: presetIsAdvancedSearch,
	} = useSelector(selectPresetPageState);

	const [isAdvancedSearch, setIsAdvancedSearch] = useState(
		isSearchForAds ? storedIsAdvancedSearch : isSearchForPresets ? presetIsAdvancedSearch : false,
	);

	const [searchVal, setSearchVal] = useState(isSearchForPage ? searchTextPage : isSearchForAds ? searchText : presetSearchText);
	const hasEdited = searchVal != (isSearchForPage ? searchTextPage : isSearchForAds ? searchText : presetSearchText);

	const [advSearchVal, setAdvSearchVal] = useState('');
	const [advKeywords, setAdvKeywords] = useState(Object.fromEntries(isSearchForAds ? search_groups : presetSearchGroups));

	const [searchCandidates, setSearchCandidates] = useState([]);
	const hasSearched = !isAdvancedSearch && !_.isEmpty(isSearchForPage ? searchTextPage : isSearchForAds ? searchText : presetSearchText);
	const isEmptySearchVal = _.isEmpty(searchVal);

	const isAnyAdded = isSearchForAds
		? search_scope === 'any_added' || search_scope === 'none'
		: presetSearchScope === 'any_added' || presetSearchScope === 'none';
	const isAllAdded = isSearchForAds ? search_scope === 'all_added' : presetSearchScope === 'all_added';
	const isOnlyAdded = isSearchForAds ? search_scope === 'only_added' : presetSearchScope === 'only_added';

	useEffect(() => {
		setAdvKeywords(Object.fromEntries(isSearchForAds ? search_groups : presetSearchGroups));
		setSearchVal(isSearchForPage ? searchTextPage : isSearchForAds ? searchText : presetSearchText);
	}, [popupState]);

	useEffect(() => {
		setIsAdvancedSearch(isSearchForAds ? storedIsAdvancedSearch : isSearchForPresets ? presetIsAdvancedSearch : false);
	}, [searchFor]);

	useEffect(() => {
		setSearchVal('');
	}, [isAdvancedSearch]);

	useEffect(() => {
		setSearchVal(searchText);
	}, [searchText]);

	const onKeyDown = (e) => {
		if (e.key === 'Enter') {
			if (!isAdvancedSearch) {
				handleSearchClick();
			}
		}
	};

	const handleSearchClick = (searchInputVal = searchVal) => {
		if (searchInputVal == '') return;

		const updatedPrevSearches = [searchInputVal, ...prevSearches.filter((item) => item !== searchInputVal)].slice(0, 5);
		dispatch(updatePrevSearches(updatedPrevSearches));

		if (searchFor === 'meta_ads') {
			dispatch(setAdsSearch(searchInputVal));
		} else if (searchFor === 'pages_library') {
			dispatch(setPageSearch(searchInputVal));
		} else {
			dispatch(setPresetSearch(searchInputVal));
		}
		setSearchVal(searchInputVal);
		popupState.close();
	};

	const handleClickAddKeyword = (keywordType = 'include') => {
		if (searchVal == '' || !searchVal) return;
		const newKeys = {...advKeywords};

		const searchType = isSearchForAds ? searchTypeValue.value : 'name';

		if (newKeys[searchType]) {
			if (newKeys[searchType].find((item) => item[0] == searchVal && item[1] == keywordType)) return;
			newKeys[searchType] = [...newKeys[searchType], [searchVal, keywordType]];
		} else {
			newKeys[searchType] = [[searchVal, keywordType]];
		}
		setAdvKeywords(newKeys);
		setSearchVal('');
	};

	const handleClickRemoveKeyword = (search_type, keywd) => {
		if (advKeywords[search_type]) {
			const newKeys = {...advKeywords};
			newKeys[search_type] = [...newKeys[search_type].filter((item) => item[0] != keywd[0] || item[1] != keywd[1])];
			if (newKeys[search_type].length == 0) {
				delete newKeys[search_type];
			}
			setAdvKeywords(newKeys);
		}
	};

	const handleOnClickAdvSearch = (autoInclude = false) => {
		let newKeys = {...advKeywords};
		if (autoInclude) {
			const includeType = 'include';
			if (!(advSearchVal == '' || !advSearchVal)) {
				setIsEditAdv(true);

				const searchType = isSearchForAds ? searchTypeValue.value : 'name';

				if (newKeys[searchType]) {
					if (newKeys[searchType].find((item) => item[0] == advSearchVal && item[1] == includeType)) return;
					newKeys[searchType] = [...newKeys[searchType], [advSearchVal, includeType]];
				} else {
					newKeys[searchType] = [[advSearchVal, includeType]];
				}

				setAdvKeywords(newKeys);
				setAdvSearchVal('');
			}

			if (isSearchForAds) {
				dispatch(
					setAdsAdvSearchFilter({
						advKeywords: autoInclude ? {...newKeys} : {...advKeywords},
						search_scope: isAnyAdded ? 'any_added' : isAllAdded ? 'all_added' : isOnlyAdded ? 'only_added' : 'any_added',
					}),
				);
			}
			if (isSearchForPresets) {
				dispatch(
					setPresetAdvSearchFilter({
						advKeywords: autoInclude ? {...newKeys} : {...advKeywords},
						search_scope: isAnyAdded ? 'any_added' : isAllAdded ? 'all_added' : isOnlyAdded ? 'only_added' : 'any_added',
					}),
				);
			}

			popupState.close();
		}
	};

	const handleOnClickReset = () => {
		setAdvKeywords({});
	};

	const handleSelectSearchType = (searchType) => {
		setSearchTypeValue(searchType);
	};

	const handleResetSearchVal = () => {
		if (isSearchForPage) dispatch(setPageSearch(''));
		if (isSearchForAds) {
			dispatch(
				setAdsAdvSearchFilter({
					advKeywords: {},
				}),
			);
		}
		if (isSearchForPresets) {
			dispatch(
				setPresetAdvSearchFilter({
					advKeywords: {},
				}),
			);
		}
	};

	const handleClickPrevSearch = (prevSearchVal) => {
		handleSearchClick(prevSearchVal);
	};
	const handleSearchCandidate = (value) => {
		axios
			.post(`${import.meta.env.REACT_APP_API_URL}/advanced_search_with_text`, {
				search_text: value,
			})
			.then((response) => {
				if (value !== '') {
					if (Array.isArray(response.data?.data) && response.data?.data.length > 0) {
						setSearchCandidates(response.data.data.map((_) => _.searchTerm));
					} else {
						setSearchCandidates([]);
					}
				}
			})
			.catch((error) => {
				console.log(error);
			});
	};

	const handleClickSearchCandidate = (q) => {
		handleSearchClick(q);
	};

	const callHandleSeachCandidate = useCallback(
		debounce((value) => handleSearchCandidate(value), 500),
		[handleSearchCandidate],
	);

	const handleOnChangeInput = (e) => {
		setSearchVal(e.target.value);
		if (!isAdvancedSearch) callHandleSeachCandidate(e.target.value);
	};

	const handleRemovePrevSearch = (index) => {
		dispatch(updatePrevSearches([...prevSearches.filter((_, _index) => _index != index)]));
	};

	return (
		<Popover
			{...bindPopover(popupState)}
			anchorOrigin={{
				vertical: 'top',
				horizontal: 'left',
			}}
			transformOrigin={{
				vertical: 'top',
				horizontal: 'left',
			}}
			TransitionComponent={Fade}
			transitionDuration={0}
			PaperProps={{
				style: {marginTop: '-37px', borderRadius: '8px', boxShadow: 'none', border: 'solid 1.5px #BFBFBF'},
			}}
		>
			<div className={`rounded-[8px] p-0 bg-[#FFF] min-w-[350px] overflow-hidden flex flex-col items-center `}>
				<div
					className={`w-full min-h-[32px] border-0 border-b-[0.5px] border-solid border-[#D0D0D0] bg-[#F5F5F5] rounded-0 p-[6px] gap-[4px] flex justify-start`}
				>
					<div
						className="flex flex-row justify-center items-center p-[4px] gap-[4px]  cursor-pointer border-0 hover:border-[0.5px] hover:p-[3px] border-solid border-[#BFBFBF] rounded-[4px] hover:bg-[#FFF] select-none"
						onClick={() => {
							hasAdvancedSearch && setIsAdvancedSearch(!isAdvancedSearch);
						}}
					>
						<span className="text-[10px] leading-[14px] font-medium text-[#3D3D3D]">Advanced search with keywords</span>
						<AntSwitch
							theme={theme}
							checked={isAdvancedSearch || false}
							onChange={(e) => {
								hasAdvancedSearch && setIsAdvancedSearch(e.target.checked);
							}}
							disabled={!hasAdvancedSearch}
						/>
					</div>
				</div>
				<div className="w-full p-[8px] min-h-[32px] bg-[#FFF] h-[16px] pb-0">
					<div className="flex flex-row items-center justify-center gap-[6px] border-b-[0.5px] border-solid border-[#D0D0D0] p-0 pb-[8px] transition-all">
						{!isAdvancedSearch ? (
							<SearchIcon />
						) : (
							// # icon
							<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
								<path
									d="M4.1905 13.3337L7.23812 2.66699M8.76192 13.3337L11.8095 2.66699M13.3334 5.71461H3.80954M12.1905 10.286H2.66669"
									stroke="#999999"
									stroke-width="1.5"
									strokeLinecap="round"
									strokeLinejoin="round"
								/>
							</svg>
						)}

						<input
							className="flex-grow border-0 p-0 placeholder:text-[12px] placeholder:font-[400] placeholder:leading-[16px] text-[12px] font-[400] leading-[16px] text-[#242424] caret-[#0057FF]"
							placeholder="Search (CMD + K)"
							autoFocus
							value={searchVal}
							onKeyDown={onKeyDown}
							onChange={handleOnChangeInput}
							readOnly={!hasEdited && hasSearched}
						></input>

						{!isAdvancedSearch ? (
							hasSearched && !hasEdited && <CloseIcon onClick={handleResetSearchVal} />
						) : (
							<div className="flex flex-row p-0 gap-[4px] justify-center items-start">
								<div
									onClick={() => handleClickAddKeyword('include')}
									className="w-[16px] h-[16px] flex items-center p-[4px] gap-[4px] bg-[#242424] hover:bg-[#3D3D3D] rounded-[4px] cursor-pointer"
								>
									<svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
										<path d="M3.5 6.28571L5.16667 8L8.5 4" stroke="white" strokeLinecap="round" strokeLinejoin="round" />
									</svg>
								</div>

								<div
									onClick={() => handleClickAddKeyword('exclude')}
									className="w-[16px] h-[16px] flex items-center p-[4px] gap-[4px] bg-[#242424] hover:bg-[#3D3D3D] rounded-[4px] cursor-pointer"
								>
									<svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
										<path d="M4 4L8 8M8 4L4 8" stroke="white" strokeLinecap="round" strokeLinejoin="round" />
									</svg>
								</div>
							</div>
						)}
					</div>
				</div>
				{isAdvancedSearch ? (
					// Advanced Search Panel
					<div className="w-full h-fit flex flex-col items-start p-0">
						{/* Content */}
						<div className="p-[8px] flex flex-col gap-[8px] w-full">
							{/* Tag Selectors */}
							{isSearchForAds && (
								<div className="flex flex-row justify-start p-0 gap-[4px] w-full flex-wrap">
									{searchTypeRows.map((_) => (
										<div
											className={`${
												_.value == searchTypeValue.value
													? 'bg-[#242424] text-[#FFF] '
													: 'bg-[#FFF] text-[#242424] border-[0.5px] border-[#D0D0D0] border-solid '
											} opacity-[0.96] rounded-[4px]  text-[10px] font-[500] leading-[14px] p-[4px] cursor-pointer content-center select-none`}
											onClick={() => handleSelectSearchType(_)}
										>
											{_.label}
										</div>
									))}
								</div>
							)}
							{/* Hint */}
							{isSearchForAds && (
								<div className="py-[6px] px-[8px] gap-[6px] max-w-full bg-[#F2F2F2] rounded-[8px] flex flex-row justify-start">
									<span className="break-words flex-grow w-[200px] font-[400] text-[12px] leading-[16px] text-[#3D3D3D]">
										You can include or exclude multiple keywords for ad copy, page name, website copy, link URL or UTM code, to search most relevant
										content.
									</span>
									<svg
										width="20"
										height="20"
										viewBox="0 0 20 20"
										fill="none"
										xmlns="http://www.w3.org/2000/svg"
										className="w-[20px] h-[20px] min-w-[20px] min-h-[20px] cursor-pointer"
									>
										<path
											d="M7.33325 7.33301L12.6666 12.6663M12.6666 7.33301L7.33325 12.6663"
											stroke="#999999"
											stroke-width="1.5"
											strokeLinecap="round"
											strokeLinejoin="round"
										/>
									</svg>
								</div>
							)}
							{/* Tags */}
							<div className="flex flex-col p-0 gap-[8px] w-full">
								{(isSearchForAds ? searchTypeRows : [{value: 'name'}])
									.filter((row) => advKeywords[row.value]?.length > 0)
									.map((row) => (
										<div key={row.id}>
											<div className="font-[400] text-[10px] leading-[14px]">{row.label}</div>

											<div className="w-full flex flex-row flex-wrap gap-[4px]">
												{advKeywords[row.value].map((keywd, index) => (
													<div className="flex flex-row gap-[4px] p-[4px] rounded-[8px] border-[0.5px] border-solid border-[#DADADA] bg-[#FFF] font-medium text-[12px] leading-[16px] select-none">
														{keywd[1] == 'include' ? (
															<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
																<path
																	d="M4.66669 8.38063L6.88891 10.6663L11.3334 5.33301"
																	stroke="#3D3D3D"
																	stroke-width="1.5"
																	strokeLinecap="round"
																	strokeLinejoin="round"
																/>
															</svg>
														) : (
															<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
																<path
																	d="M5.3335 5.33301L10.6668 10.6663M10.6668 5.33301L5.3335 10.6663"
																	stroke="#3D3D3D"
																	stroke-width="1.5"
																	strokeLinecap="round"
																	strokeLinejoin="round"
																/>
															</svg>
														)}

														<span>{keywd[0]}</span>
														<CloseIcon onClick={() => handleClickRemoveKeyword(row.value, keywd)} />
													</div>
												))}
											</div>
										</div>
									))}
							</div>
						</div>

						{/* Actions */}
						<div className="flex flex-row justify-between rounded-0 border-[0.5px] border-solid border-[#D0D0D0] bg-[#F5F5F5] w-full p-[6px]">
							<div
								className="flex flex-row p-[4px] gap-[4px] items-center justify-center rounded-[4px] cursor-pointer"
								onClick={handleOnClickReset}
							>
								<svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
									<path
										d="M2.5 6.5C2.5 8.433 4.067 10 6 10C7.933 10 9.5 8.433 9.5 6.5C9.5 4.567 7.933 3 6 3H3.5M3.5 3L5 1.5M3.5 3L5 4.5"
										stroke="#242424"
										strokeLinecap="round"
										strokeLinejoin="round"
									/>
								</svg>
								<span className="text-[10px] leading-[14px] text-[#3D3D3D] font-normal">Reset</span>
							</div>

							<div
								className="flex flex-row p-[4px] gap-[4px] items-center justify-center rounded-[4px] cursor-pointer"
								onClick={() => handleOnClickAdvSearch(true)}
							>
								<svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
									<path
										d="M4.99999 5.5L2.99999 7.5M2.99999 7.5L4.99999 9.5M2.99999 7.5H7.5C8.60457 7.5 9.5 6.60487 9.5 5.5003C9.49999 4.08207 9.49999 2.36778 9.49999 2"
										stroke="#242424"
										strokeLinecap="round"
										strokeLinejoin="round"
									/>
								</svg>

								<span className="text-[10px] leading-[14px] text-[#3D3D3D] font-normal">Confirm</span>
							</div>
						</div>
					</div>
				) : (
					<div
						className="w-full max-h-[126px] h-fit flex flex-col items-start py-0 px-[4px] overflow-auto scroll"
						style={{scrollbarWidth: 'none'}}
					>
						{!isEmptySearchVal ? (
							searchCandidates && searchCandidates.length > 0 ? (
								searchCandidates.map((q) => (
									<div
										className="flex flex-row py-[6px] px-[4px] gap-[6px] items-start rounded-[4px] hover:bg-[#F2F2F2] w-full cursor-pointer select-none "
										onClick={() => handleClickSearchCandidate(q)}
									>
										<SearchIcon />
										<span className="text-[12px] font-[400] leading-[16px] text-[#242424] flex-grow">{q}</span>
										<svg
											width="16"
											height="16"
											viewBox="0 0 16 16"
											fill="none"
											xmlns="http://www.w3.org/2000/svg"
											className="text-[#999] hover:text-[#242424]"
										>
											<path
												d="M5.66669 5.66699L10.3334 10.3337M10.3334 5.66699L5.66669 10.3337"
												stroke="currentColor"
												strokeLinecap="round"
												strokeLinejoin="round"
											/>
										</svg>
									</div>
								))
							) : (
								<></>
							)
						) : (
							hasSearchHistory &&
							prevSearches.map((q, index) => (
								<div
									key={index}
									className="flex flex-row py-[6px] px-[4px] gap-[6px] items-start rounded-[4px] hover:bg-[#F2F2F2] w-full cursor-pointer select-none "
									onClick={() => handleClickPrevSearch(q)}
								>
									<SearchIcon />
									<span className="text-[12px] font-[400] leading-[16px] text-[#242424] flex-grow">{q}</span>
									<svg
										width="16"
										height="16"
										viewBox="0 0 16 16"
										fill="none"
										xmlns="http://www.w3.org/2000/svg"
										className="text-[#999] hover:text-[#242424]"
										onClick={(e) => {
											e.stopPropagation();
											e.preventDefault();
											handleRemovePrevSearch(index);
										}}
									>
										<path
											d="M5.66669 5.66699L10.3334 10.3337M10.3334 5.66699L5.66669 10.3337"
											stroke="currentColor"
											strokeLinecap="round"
											strokeLinejoin="round"
										/>
									</svg>
								</div>
							))
						)}
					</div>
				)}
			</div>
		</Popover>
	);
};
