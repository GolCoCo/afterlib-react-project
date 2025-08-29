import {createSlice} from '@reduxjs/toolkit';
import {getRowsPerPage} from 'app/utils/index';
import moment from 'moment';
import {endOfDay, isSameDay, startOfDay, subDays} from 'date-fns';

export const pageInitialState = {
	filter: [],
	page: 1,
	rowsPerPage: 20, //getRowsPerPage("page"),
	searchText: '',
	sortBy: 'performance',
	sortDirection: 'desc',
	infiniteScroll: false,
	// all filters
	technologySlugs: [],
	advancedTechnologies: {
		technologies: [],
		filterScope: 'any_added',
	},
	countries: [],
	advancedCountries: {
		countries: [],
		filterScope: 'any_added',
	},
	languages: [],
	advancedLanguages: {
		languages: [],
		filterScope: 'any_added',
	},
	trendFactor: [0, 100],
	performance: [0, 100],
	// unique ads
	uniqueAds: [0, 10000],
	// avg duplicate
	pagesAverageDuplicates: [0, 1000],
	percentageChange: {
		audienceReach: [0, 10000000],
		ads: [0, 1000],
		uniqueAds: [0, 1000],
	},
	timePeriod: {
		// 3, 7, 30, all
		ads: 'all',
		unique: 'all',
		reach: 'all',
	},
	audienceReach: [0, 10000000],
	// ads
	ads: [0, 100000],
	pageLikes: [0, 120000000],
	pageIgFollowers: [0, 54000000],
	favoritesOnly: false,
	hiddenPagesOnly: false,
	EUOnly: false,
	european_targeted: false,
	dateRange: [],
	datePeriod: 0,
	hasSavedAds: false,
};

const filterSlice = createSlice({
	name: 'pages/filter',
	initialState: pageInitialState,
	reducers: {
		setDateRange: (state, {payload}) => {
			state.datePeriod = 0;
			if (!payload || (payload[0] == null && payload[1] == null)) {
				state.dateRange = [];
				state.page = 1;
				return state;
			}
			state.dateRange[0] = moment(payload[0]);
			state.dateRange[1] = moment(payload[1]);
			return state;
		},
		setDatePeriod: (state, {payload}) => {
			if (!payload) {
				state.datePeriod = 0;
				state.page = 1;
				return state;
			}
			state.datePeriod = payload;
			state.dateRange = [startOfDay(subDays(new Date(), payload)), startOfDay(subDays(new Date(), 1))];

			return state;
		},
		setPage: (state, {payload}) => {
			state.page = payload;
			return state;
		},
		setInfiniteScroll: (state, {payload}) => {
			state.infiniteScroll = payload;
			return state;
		},

		setRowsPerPage: (state, {payload}) => {
			state.rowsPerPage = payload;
			state.page = 1;
			return state;
		},
		setSearch: (state, {payload}) => {
			state.searchText = payload;
			state.page = 1;
			return state;
		},
		setSortBy: (state, {payload}) => {
			state.sortBy = payload;
			state.page = 1;
			return state;
		},
		setSortDirection: (state, {payload}) => {
			state.sortDirection = payload;
			state.page = 1;
			return state;
		},
		setRangeFilter: (state, {payload}) => {
			const {name, value} = payload;
			if (!state[name]) {
				return state;
			}
			state[name][0] = value[0];
			state[name][1] = value[1];
			state.page = 1;
			return state;
		},
		setPercentageChangesFilter: (state, {payload}) => {
			const {name, value} = payload;
			if (!state['percentageChange'][name]) {
				return state;
			}
			state['percentageChange'][name][0] = value[0];
			state['percentageChange'][name][1] = value[1];
			state.page = 1;
			return state;
		},
		setPresets: (state, {payload}) => {
			state.presets = payload;
			state.page = 1;
		},
		setEuropeanTargetedFilter: (state, {payload}) => {
			state.european_targeted = payload;
			state.page = 1;
			return state;
		},
		setAdvancedFilter: (state, {payload}) => {
			const {name, subname, value, filterScope} = payload;
			if (!state[name] || !state[name][subname]) {
				return state;
			}
			if (typeof value[0] === 'string') {
				let hasValue = state[name][subname].find((val) => val[0] == value[0]);
				if (hasValue) {
					if (hasValue[1] === value[1]) state[name][subname] = state[name][subname].filter((val) => val[0] !== value[0]);
					else hasValue[1] = value[1];
				} else {
					state[name][subname] = [...state[name][subname], value];
				}
			} else {
				state[name][subname] = value.map((val) => [val[0], val[1]]);
			}
			if (filterScope) state[name].filterScope = filterScope;
			let simpleName = '';
			if (name === 'advancedTechnologies') {
				simpleName = 'technologySlugs';
			} else if (name === 'advancedCountries') {
				simpleName = 'countries';
			} else if (name === 'advancedLanguages') {
				simpleName = 'languages';
			}
			if (state[name].filterScope === 'any_added') {
				state[simpleName] = state[name][subname].filter((lang) => lang[1] == 'include').map((lang) => lang[0]);
			} else {
				state[simpleName] = [];
			}
			state.page = 1;
			return state;
		},
		setAdvancedScopeFilter: (state, {payload}) => {
			const {name, value} = payload;
			if (!state[name]) return state;
			state[name].filterScope = value;
			let simpleName = '',
				subname = '';
			if (name === 'advancedTechnologies') {
				simpleName = 'technologySlugs';
				subname = 'technologies';
			} else if (name === 'advancedCountries') {
				simpleName = 'countries';
				subname = 'countries';
			} else if (name === 'advancedLanguages') {
				simpleName = 'languages';
				subname = 'languages';
			}
			if (state[name].filterScope === 'any_added') {
				state[simpleName] = state[name][subname].filter((lang) => lang[1] == 'include').map((lang) => lang[0]);
			} else {
				state[simpleName] = [];
			}
			state.page = 1;
			return state;
		},
		setNewTechnologiesFilter: (state, {payload}) => {
			if (!state.technologySlugs) {
				return state;
			}
			state.technologySlugs = payload;
			state.advancedTechnologies.technologies = state.technologySlugs.map((lang) => [lang, 'include']);
			state.advancedTechnologies.filterScope = 'any_added';
			state.page = 1;
			return state;
		},
		setNewCountriesFilter: (state, {payload}) => {
			if (!state.countries) {
				return state;
			}
			state.countries = payload;
			state.advancedCountries.countries = state.countries.map((lang) => [lang, 'include']);
			state.advancedCountries.filterScope = 'any_added';
			state.page = 1;
			return state;
		},
		setMultiSelectFilter: (state, {payload}) => {
			const {name, value} = payload;
			if (!state[name]) {
				return state;
			}
			const valueList = Array.isArray(value) ? value : [value];
			valueList.forEach((payload) => {
				const hasValue = state[name].includes(payload);
				if (hasValue) {
					state[name] = state[name].filter((val) => val !== payload);
				} else {
					state[name] = [...state[name], payload];
				}
			});
			let advancedName = '',
				subName = '';
			if (name == 'languages') {
				advancedName = 'advancedLanguages';
				subName = 'languages';
			} else if (name == 'countries') {
				advancedName = 'advancedCountries';
				subName = 'countries';
			} else if (name == 'technologySlugs') {
				advancedName = 'advancedTechnologies';
				subName = 'technologies';
			}
			state[advancedName][subName] = state[name].map((lang) => [lang, 'include']);
			state[advancedName].filterScope = 'any_added';
			state.page = 1;
			return state;
		},
		setCountriesFilter: (state, {payload}) => {
			if (!state.countries) {
				return state;
			}
			let payloadList = Array.isArray(payload) ? payload : [payload];
			payloadList.forEach((payload) => {
				const hasValue = state.countries.includes(payload);
				if (hasValue) {
					state.countries = state.countries.filter((val) => val !== payload);
				} else {
					state.countries = [...state.countries, payload];
				}
			});
			state.advancedCountries.countries = state.countries.map((lang) => [lang, 'include']);
			state.advancedCountries.filterScope = 'any_added';
			state.page = 1;
			return state;
		},

		setLanguageFilter: (state, {payload}) => {
			if (!state.languages) {
				return state;
			}
			let payloadList = Array.isArray(payload) ? payload : [payload];
			payloadList.forEach((payload) => {
				const hasValue = state.languages.includes(payload);
				if (hasValue) {
					state.languages = state.languages.filter((val) => val !== payload);
				} else {
					state.languages = [...state.languages, payload];
				}
			});
			state.advancedLanguages.languages = state.languages.map((lang) => [lang, 'include']);
			state.advancedLanguages.filterScope = 'any_added';
			state.page = 1;
			return state;
		},
		toggleFavouritesOnly: (state) => {
			state.favoritesOnly = !state.favoritesOnly;
			if (state.favoritesOnly) {
				state.hiddenPagesOnly = false;
			}
			state.page = 1;
			return state;
		},
		toggleEUOnly: (state) => {
			state.EUOnly = !state.EUOnly;
			state.page = 1;
			return state;
		},
		toggleHiddenOnly: (state) => {
			state.hiddenPagesOnly = !state.hiddenPagesOnly;
			if (state.hiddenPagesOnly) {
				state.favoritesOnly = false;
			}
			state.page = 1;
			return state;
		},
		resetSingleFilter: (state, {payload}) => {
			state[payload] = pageInitialState[payload];
			state.page = 1;
			return state;
		},
		resetPercentChangeFilter: (state, {payload}) => {
			state['percentageChange'][payload] = pageInitialState['percentageChange'][payload];
			state.page = 1;
			return state;
		},
		resetFilters: (state) => {
			return {
				...state,
				...pageInitialState,
			};
		},
		setTimePeriodFilter: (state, {payload}) => {
			state.timePeriod[payload.field] = payload.value;
			state.page = 1;
			return state;
		},
		setWholeFilter: (state, {payload}) => {
			state = payload;
			state.page = 1;
			return state;
		},
		setHasSavedAdsFilter: (state, {payload}) => {
			state.hasSavedAds = payload;
			state.page = 1;
			return state;
		},
		applyFilterPreset: (state, {payload}) => {
			return {...pageInitialState, ...payload};
		},
		applySearchPage: (state, {payload}) => {
			return {...pageInitialState, searchText: payload, page: 1, isAdvancedSearch: false, search_groups: [], search_scope: 'none'};
		},
		pagesResetFilters: (state) => {
			return {
				...state,
				...pageInitialState,
			};
		},
		pagesSetAllState: (state, {payload}) => {
			state = {...payload};
			return state;
		},
	},
});

export const selectPagesFilter = (state) => state.pagesFilters;

export const {
	setDateRange,
	setDatePeriod,
	setPage,
	setInfiniteScroll,
	setRowsPerPage,
	setSearch,
	setSortBy,
	setSortDirection,
	setMultiSelectFilter,
	setEuropeanTargetedFilter,
	setRangeFilter,
	setPercentageChangesFilter,
	setCountriesFilter,
	setAdvancedFilter,
	setAdvancedScopeFilter,
	setNewTechnologiesFilter,
	setNewCountriesFilter,
	setLanguageFilter,
	resetFilters,
	toggleFavouritesOnly,
	toggleHiddenOnly,
	toggleEUOnly,
	resetSingleFilter,
	resetPercentChangeFilter,
	setPresets,
	setTimePeriodFilter,
	setWholeFilter,
	setHasSavedAdsFilter,
	applyFilterPreset,
	applySearchPage,
	pagesResetFilters,
	pagesSetAllState,
} = filterSlice.actions;

export default filterSlice.reducer;
