import React, {useEffect, useRef, useState} from 'react';
import {StyledFilterMenuBox} from '../AdvancedFilter';
import {filterUpdatedValuesExt} from 'app/utils/index';
import {pageInitialState, selectPagesFilter} from '../../../../store/filterSlice';
import {useSelector} from 'react-redux';
import UniqueAds from './UniqueAds';
import AverageAds from './AverageAds';
import PercentageChange from './PercentageChange';
import TotalAds from './TotalAds';

export default function FirstBlock() {
	const [appliedFiltersNames, setAppliedFiltersNames] = useState([]);
	const pagesFilters = useSelector(selectPagesFilter);

	useEffect(() => {
		const af = filterUpdatedValuesExt(pageInitialState, pagesFilters, [
			'sortBy',
			'sortDirection',
			'rowsPerPage',
			'favoritesOnly',
			'hiddenAdsOnly',
			'page',
			'searchText',
		]);
		setAppliedFiltersNames(Object.keys(af));
	}, [pagesFilters]);

	const isActiveFilter = (name) => {
		return appliedFiltersNames.includes(name);
	};

	return (
		<StyledFilterMenuBox className="border p-8 rounded-12 flex flex-col">
			<TotalAds />
			<UniqueAds />
			<AverageAds />
			<PercentageChange />
		</StyledFilterMenuBox>
	);
}
