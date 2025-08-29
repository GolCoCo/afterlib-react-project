import {createSlice} from '@reduxjs/toolkit';
// import { getRowsPerPage } from "app/utils/index";
import moment from 'moment';
import {endOfDay, isSameDay, startOfDay, subDays} from 'date-fns';

export const adsFilterInitialState = {
	dateRange: [],
	datePeriod: 0,
	page: 1,
	// rowsPerPage: -1,
	searchText: '',
	sortBy: 'ad_performance',
	sortDirection: 'desc',
	infiniteScroll: true,
	// filters
	// newly add
	percentage_change: [0, 1000, 0, 1000000], // maxlimit: 100000000
	timePeriodAds: 'all', // 3, 7, 30, all
	timePeriodReach: 'all', // 3, 7, 30, all
	audienceReach: [0, 10000000],
	audienceGender: [],
	audienceAge: [13, 65],
	european_targeted: true,

	category: [],
	duplicates: [0, 1000], // maxlimit: 100000000
	trendFactor: [0, 100], // maxlimit: 100000000
	performance: [0, 100], // maxlimit: 100000000
	technology_slugs: [],
	category_values: [],
	advancedCategories: {
		categories: [],
		filterScope: 'any_added',
	},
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
	cta: [],
	displayFormat: [],
	advancedDisplayFormats: {
		displayFormats: [],
		filterScope: 'any_added',
	},
	publisherPlatform: [],
	favoritesOnly: false,
	hiddenAdsOnly: false,
	isAdvancedSearch: false,
	search_groups: [],
	search_scope: 'none',
	// page details
	pageVariety: false,
	pageTotalAds: [0, 100000],
	pageUniqueAds: [0, 10000],
	pageAverageDuplicates: [0, 1000],
	pageLikes: [0, 120000000],
	pageIGLikes: [0, 54000000],
	pageAudienceReach: [0, 200000000],
	pageDateRange: [],
	pageDatePeriod: 0,
};

const filterSlice = createSlice({
	name: 'ads/filter',
	initialState: adsFilterInitialState,
	reducers: {
		setDateRange: (state, {payload}) => {
			state.datePeriod = 0;
			if (!payload || (payload[0] == null && payload[1] == null)) {
				state.dateRange = [];
				state.page = 1;
				return state;
			}
			state.dateRange = [moment(payload[0]), moment(payload[1])];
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
		setPageDateRange: (state, {payload}) => {
			state.pageDatePeriod = 0;
			if (!payload || payload.length < 1 || (payload[0] == null && payload[1] == null)) {
				state.pageDateRange = [];
				state.page = 1;
				return state;
			}
			state.pageDateRange = [moment(payload[0]), moment(payload[1])];
			return state;
		},
		setPageDatePeriod: (state, {payload}) => {
			if (!payload) {
				state.datePeriod = 0;
				state.page = 1;
				return state;
			}
			state.pageDatePeriod = payload;
			state.pageDateRange = [startOfDay(subDays(new Date(), payload)), startOfDay(subDays(new Date(), 1))];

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
			state.isAdvancedSearch = false;
			state.search_groups = [];
			state.search_scope = 'none';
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
		setAdvancedFilter: (state, {payload}) => {
			const {name, subname, value, filterScope} = payload;
			if (!state[name] || !state[name][subname]) {
				return state;
			}
			let valueArray = value;
			if (typeof value[0] === 'string') {
				let hasValue = state[name][subname].find((val) => val[0] == value[0]);

				if (hasValue) {
					if (hasValue[1] === value[1]) {
						state[name][subname] = state[name][subname].filter((val) => val[0] !== value[0]);
					} else {
						state[name][subname] = state[name][subname].filter((val) => val[0] !== value[0]);
						state[name][subname] = [...state[name][subname], value];
					}
				} else {
					state[name][subname] = [...state[name][subname], value];
				}
			} else {
				state[name][subname] = [...valueArray.map((val) => [val[0], val[1]])];
			}

			if (filterScope) state[name].filterScope = filterScope;
			let simpleName = '';
			if (name === 'advancedTechnologies') {
				simpleName = 'technology_slugs';
			} else if (name === 'advancedCountries') {
				simpleName = 'countries';
			} else if (name === 'advancedLanguages') {
				simpleName = 'languages';
			} else if (name === 'advancedDisplayFormats') {
				simpleName = 'displayFormat';
			} else if (name === 'advancedCategories') {
				simpleName = 'category_values';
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
				simpleName = 'technology_slugs';
				subname = 'technologies';
			} else if (name === 'advancedCountries') {
				simpleName = 'countries';
				subname = 'countries';
			} else if (name === 'advancedLanguages') {
				simpleName = 'languages';
				subname = 'languages';
			} else if (name === 'advancedDisplayFormats') {
				simpleName = 'displayFormat';
				subname = 'displayFormats';
			} else if (name === 'advancedCategories') {
				simpleName = 'category_values';
				subname = 'categories';
			}
			if (state[name].filterScope === 'any_added') {
				state[simpleName] = state[name][subname].filter((lang) => lang[1] == 'include').map((lang) => lang[0]);
			} else {
				state[simpleName] = [];
			}
			state.page = 1;
			return state;
		},
		setTechnologiesFilter: (state, {payload}) => {
			if (!state.technology_slugs) {
				return state;
			}
			let payloadList = Array.isArray(payload) ? payload : [payload];
			payloadList.forEach((payload) => {
				const hasValue = state.technology_slugs.includes(payload);
				if (hasValue) {
					state.technology_slugs = state.technology_slugs.filter((val) => val !== payload);
				} else {
					state.technology_slugs = [...state.technology_slugs, payload];
				}
			});
			state.advancedTechnologies.technologies = state.technology_slugs.map((lang) => [lang, 'include']);
			state.advancedTechnologies.filterScope = 'any_added';
			state.page = 1;
			return state;
		},
		setNewTechnologiesFilter: (state, {payload}) => {
			if (!state.technology_slugs) {
				return state;
			}
			state.technology_slugs = payload;
			state.advancedTechnologies.technologies = state.technology_slugs.map((lang) => [lang, 'include']);
			state.advancedTechnologies.filterScope = 'any_added';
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
		setNewLanguageFilter: (state, {payload}) => {
			if (!state.languages) {
				return state;
			}
			state.languages = payload;
			state.advancedLanguages.languages = state.languages.map((lang) => [lang, 'include']);
			state.advancedLanguages.filterScope = 'any_added';
			state.page = 1;
			return state;
		},
		setDisplayFormatFilter: (state, {payload}) => {
			if (!state.displayFormat) {
				return state;
			}
			let payloadList = Array.isArray(payload) ? payload : [payload];
			payloadList.forEach((payload) => {
				const hasValue = state.displayFormat.includes(payload);
				if (hasValue) {
					state.displayFormat = state.displayFormat.filter((val) => val !== payload);
				} else {
					state.displayFormat = [...state.displayFormat, payload];
				}
			});
			state.advancedDisplayFormats.displayFormats = state.displayFormat.map((lang) => [lang, 'include']);
			state.advancedDisplayFormats.filterScope = 'any_added';
			state.page = 1;
			return state;
		},
		setNewDisplayFormatFilter: (state, {payload}) => {
			if (!state.displayFormat) {
				return state;
			}
			state.displayFormat = payload;
			state.advancedDisplayFormats.displayFormats = state.displayFormat.map((lang) => [lang, 'include']);
			state.advancedDisplayFormats.filterScope = 'any_added';
			state.page = 1;
			return state;
		},
		setEuropeanTargetedFilter: (state, {payload}) => {
			state.european_targeted = payload;
			state.page = 1;
			return state;
		},
		setAudienceGenderFilter: (state, {payload}) => {
			if (!state.audienceGender) {
				return state;
			}
			let payloadList = Array.isArray(payload) ? payload : [payload];
			payloadList.forEach((payload) => {
				const hasValue = state.audienceGender.includes(payload);
				if (hasValue) {
					state.audienceGender = state.audienceGender.filter((val) => val !== payload);
				} else {
					state.audienceGender = [...state.audienceGender, payload];
				}
			});
			state.page = 1;
			return state;
		},
		setNewAudienceGenderFilter: (state, {payload}) => {
			if (!state.audienceGender) {
				return state;
			}
			state.audienceGender = payload;
			state.page = 1;
			return state;
		},
		setPublisherFilter: (state, {payload}) => {
			if (!state.publisherPlatform) {
				return state;
			}
			let payloadList = Array.isArray(payload) ? payload : [payload];
			payloadList.forEach((payload) => {
				const hasValue = state.publisherPlatform.includes(payload);
				if (hasValue) {
					state.publisherPlatform = state.publisherPlatform.filter((val) => val !== payload);
				} else {
					state.publisherPlatform = [...state.publisherPlatform, payload];
				}
			});
			state.page = 1;
			return state;
		},
		setNewPublisherFilter: (state, {payload}) => {
			if (!state.publisherPlatform) {
				return state;
			}
			state.publisherPlatform = payload;
			state.page = 1;
			return state;
		},
		setCategoryFilter: (state, {payload}) => {
			if (!state.category_values) {
				return state;
			}
			let payloadList = Array.isArray(payload) ? payload : [payload];
			payloadList.forEach((payload) => {
				const hasValue = state.category_values.includes(payload);
				if (hasValue) {
					state.category_values = state.category_values.filter((val) => val !== payload);
				} else {
					state.category_values = [...state.category_values, payload];
				}
			});
			state.advancedCategories.categories = state.category_values.map((lang) => [lang, 'include']);
			state.advancedCategories.filterScope = 'any_added';
			state.page = 1;
			return state;
		},
		setCTAFilter: (state, {payload}) => {
			if (!state.cta) {
				return state;
			}
			let payloadList = Array.isArray(payload) ? payload : [payload];
			payloadList.forEach((payload) => {
				const hasValue = state.cta.includes(payload);
				if (hasValue) {
					state.cta = state.cta.filter((val) => val !== payload);
				} else {
					state.cta = [...state.cta, payload];
				}
			});
			state.page = 1;
			return state;
		},
		setNewCTAFilter: (state, {payload}) => {
			if (!state.cta) {
				return state;
			}
			state.cta = payload;
			state.page = 1;
			return state;
		},
		setActiveAdsFilter: (state, {payload}) => {
			if (!state.duplicates) {
				return state;
			}
			state.duplicates[0] = payload[0];
			state.duplicates[1] = payload[1];
			state.page = 1;
			return state;
		},
		setTrendFactorFilter: (state, {payload}) => {
			if (!state.trendFactor) {
				return state;
			}
			state.trendFactor[0] = payload[0];
			state.trendFactor[1] = payload[1];
			state.page = 1;
			return state;
		},
		setPerformanceFilter: (state, {payload}) => {
			if (!state.performance) {
				return state;
			}
			state.performance[0] = payload[0];
			state.performance[1] = payload[1];
			state.page = 1;
			return state;
		},
		resetSingleFilter: (state, {payload}) => {
			if (typeof payload === 'string' || payload instanceof String) {
				state[payload] = adsFilterInitialState[payload];
				if (payload === 'pageDateRange') {
					state['pageDatePeriod'] = 0;
				}
			} else {
				let newState = [...state[payload.field]];
				newState.splice(payload.idx * 2, 2, ...adsFilterInitialState[payload.field].slice(payload.idx * 2, payload.idx * 2 + 2));
				state[payload.field] = newState;
			}
			state.page = 1;
			return state;
		},
		resetAdvancedSearchFilter: (state) => {
			state.isAdvancedSearch = false;
			state.search_groups = [];
			state.search_scope = 'none';
			state.searchText = '';
			state.page = 1;
			return state;
		},
		toggleFavouritesOnly: (state) => {
			state.favoritesOnly = !state.favoritesOnly;
			if (state.favoritesOnly) {
				state.hiddenAdsOnly = false;
			}
			state.page = 1;
			return state;
		},
		toggleHiddenAdsOnly: (state) => {
			state.hiddenAdsOnly = !state.hiddenAdsOnly;
			if (state.hiddenAdsOnly) {
				state.favoritesOnly = false;
			}
			state.page = 1;
			return state;
		},
		resetFilters: (state) => {
			return {
				...state,
				...adsFilterInitialState,
			};
		},
		setSliderFilter: (state, {payload}) => {
			if (!state[payload.filterField]) {
				return state;
			}
			payload.value.forEach((val, idx) => (state[payload.filterField][idx] = val));
			state.page = 1;
			return state;
		},
		setAdvSearchFilter: (state, {payload}) => {
			if (Object.keys(payload.advKeywords).length > 0) {
				state.isAdvancedSearch = true;
				state.search_groups = Object.keys(payload.advKeywords).map((keyw) => [keyw, payload.advKeywords[keyw]]);
				state.search_scope = payload.search_scope;
			} else {
				state.isAdvancedSearch = false;
				state.search_groups = [];
				state.search_scope = 'none';
			}
			state.searchText = '';
			state.page = 1;
			return state;
		},
		setTimePeriodFilter: (state, {payload}) => {
			state.timePeriodAds = payload.value;
			state.timePeriodReach = payload.value;
			state.page = 1;
			return state;
		},
		setWholeFilter: (state, {payload}) => {
			state = payload;
			state.page = 1;
			return state;
		},
		setPageVariety: (state, {payload}) => {
			state.pageVariety = payload;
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
		applyFilterPreset: (state, {payload}) => {
			return {...adsFilterInitialState, ...payload};
		},
		applySearchPage: (state, {payload}) => {
			return {...adsFilterInitialState, searchText: payload, page: 1, isAdvancedSearch: false, search_groups: [], search_scope: 'none'};
		},
		adsResetFilters: (state) => {
			return {
				...state,
				...adsFilterInitialState,
			};
		},
		adsSetAllState: (state, {payload}) => {
			state = {...payload};
			return state;
		},
	},
});

export const selectAdsFilters = (state) => state.adsFilters;

export const {
	setDateRange,
	setDatePeriod,
	setPageDateRange,
	setPageDatePeriod,
	setPage,
	setInfiniteScroll,
	setRowsPerPage,
	setSearch,
	setSortBy,
	setSortDirection,
	setLanguageFilter,
	setNewLanguageFilter,
	setDisplayFormatFilter,
	setNewDisplayFormatFilter,
	setEuropeanTargetedFilter,
	setAudienceGenderFilter,
	setNewAudienceGenderFilter,
	setPublisherFilter,
	setNewPublisherFilter,
	setCategoryFilter,
	setCTAFilter,
	setNewCTAFilter,
	setActiveAdsFilter,
	setTrendFactorFilter,
	setPerformanceFilter,
	setTechnologiesFilter,
	setNewTechnologiesFilter,
	setCountriesFilter,
	setNewCountriesFilter,
	setAdvancedFilter,
	setAdvancedScopeFilter,
	resetSingleFilter,
	resetAdvancedSearchFilter,
	toggleFavouritesOnly,
	toggleHiddenAdsOnly,
	resetFilters,
	setSliderFilter,
	setAdvSearchFilter,
	setTimePeriodFilter,
	setWholeFilter,
	setPageVariety,
	setRangeFilter,
	applyFilterPreset,
	applySearchPage,
	adsResetFilters,
	adsSetAllState,
} = filterSlice.actions;

export default filterSlice.reducer;
