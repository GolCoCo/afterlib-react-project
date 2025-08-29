import {useEffect, useMemo, useRef, useState} from 'react';
import {AdvancedSearchPad} from './AdvancedSearchPad';
import {bindTrigger, usePopupState} from 'material-ui-popup-state/hooks';
import {selectAdsFilters, setAdvSearchFilter as setAdsAdvSearchFilter} from 'app/main/ads/store/filterSlice';
import {useSelector, useDispatch} from 'react-redux';
import _ from 'lodash';
import {selectPagesFilter, setSearch as setPageSearch} from 'app/main/pages-page/store/filterSlice';
import {selectPresetPageState, setAdvSearchFilter as setPresetAdvSearchFilter} from 'app/main/presets/store/filterSlice';

export const AdvancedSearchInputBox = ({hasAdvancedSearch = false, searchFor}) => {
	const popupState = usePopupState({variant: 'popover', popupId: 'advanced-search-popover'});
	const anchorEl = useRef(null);
	const dispatch = useDispatch();

	const {searchText: adsSearchText, search_groups: adsSearchGroups, search_scope: adsSearchScope} = useSelector(selectAdsFilters);
	const {searchText: pagesSearchText} = useSelector(selectPagesFilter);
	const {
		searchText: presetSearchText,
		search_groups: presetSearchGroups,
		search_scope: presetSearchScope,
		isAdvancedSearch: presetIsAdvancedSearch,
	} = useSelector(selectPresetPageState);

	const isSearchForAds = searchFor == 'meta_ads';
	const isSearchForPage = searchFor == 'pages_library';
	const isSearchForPresets = searchFor == 'presets';

	const advKeywordCount = useMemo(() => {
		let count = 0;
		isSearchForAds && adsSearchGroups && adsSearchGroups.map((_) => (count += _[1].length ?? 0));
		isSearchForPresets && presetSearchGroups && presetSearchGroups.map((_) => (count += _[1].length ?? 0));
		return count;
	}, [adsSearchGroups, presetSearchGroups]);

	const inputState = useMemo(() => {
		if (isSearchForAds) {
			if (_.isEmpty(adsSearchGroups)) {
				return {
					type: 'simple',
					value: adsSearchText,
				};
			}
			return {
				type: 'advanced',
				value: `${advKeywordCount} keyword${advKeywordCount > 1 ? 's' : ''}`,
			};
		}
		if (isSearchForPresets) {
			if (_.isEmpty(presetSearchGroups)) {
				return {
					type: 'simple',
					value: presetSearchText,
				};
			}
			return {
				type: 'advanced',
				value: `${advKeywordCount} keyword${advKeywordCount > 1 ? 's' : ''}`,
			};
		}
		if (isSearchForPage)
			return _.isEmpty(pagesSearchText)
				? null
				: {
						type: 'simple',
						value: pagesSearchText,
				  };
		return null;
	}, [
		advKeywordCount,
		adsSearchText,
		pagesSearchText,
		presetSearchText,
		adsSearchGroups,
		presetSearchScope,
		adsSearchScope,
		presetSearchScope,
	]);

	useEffect(() => {
		const handleKeyDown = (event) => {
			if ((event.ctrlKey || event.metaKey) && event.key === 'k') {
				event.stopPropagation();
				event.preventDefault();
				popupState.toggle(anchorEl.current);
			}
		};

		document.addEventListener('keydown', handleKeyDown);

		return () => {
			document.removeEventListener('keydown', handleKeyDown);
		};
	}, []);

	const handleReset = (e) => {
		e.stopPropagation();
		e.preventDefault();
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

	return (
		<div>
			<div
				className={`rounded-[8px] bg-[#FFF] border-[1.5px] p-[0] border-solid border-[#BFBFBF] overflow-hidden flex flex-col items-center ${
					popupState && popupState.isOpen ? 'opacity-0' : 'opacity-100'
				}`}
				ref={anchorEl}
				{...bindTrigger(popupState)}
			>
				<div className="w-[350px] p-[8px] gap-[6px] min-h-[32px] flex flex-row items-center bg-[#FFF] h-[16px] ">
					{inputState && inputState.type == 'advanced' && (
						<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
							<path
								d="M4.19031 13.3337L7.23793 2.66699M8.76174 13.3337L11.8094 2.66699M13.3332 5.71461H3.80936M12.1903 10.286H2.6665"
								stroke="#999999"
								strokeWidth="1.5"
								strokeLinecap="round"
								strokeLinejoin="round"
							/>
						</svg>
					)}
					{(isSearchForPage || !inputState || inputState.type != 'advanced') && (
						<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
							<path
								d="M8.92614 8.92638L12.6667 12.667M6.33341 10.0003C8.35846 10.0003 10.0001 8.3587 10.0001 6.33366C10.0001 4.30861 8.35846 2.66699 6.33341 2.66699C4.30837 2.66699 2.66675 4.30861 2.66675 6.33366C2.66675 8.3587 4.30837 10.0003 6.33341 10.0003Z"
								stroke="#999999"
								strokeWidth="1.5"
								strokeLinecap="round"
								strokeLinejoin="round"
							/>
						</svg>
					)}

					<input
						className="flex-grow border-0 p-0 placeholder:text-[12px] placeholder:font-[400] placeholder:leading-[16px] text-[12px] font-[400] leading-[16px] text-[#242424]"
						placeholder="Search (CMD + K)"
						readOnly
						value={inputState ? inputState.value : ''}
					></input>
					{inputState && inputState.value && (
						<svg
							width="16"
							height="16"
							viewBox="0 0 16 16"
							fill="none"
							xmlns="http://www.w3.org/2000/svg"
							className="cursor-pointer"
							onClick={handleReset}
						>
							<rect width="16" height="16" rx="4" fill="#F5F5F5" />
							<path d="M6 6L10 10M10 6L6 10" stroke="#DADADA" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
						</svg>
					)}
				</div>
			</div>

			<AdvancedSearchPad popupState={popupState} searchFor={searchFor} hasAdvancedSearch={hasAdvancedSearch} />
		</div>
	);
};
