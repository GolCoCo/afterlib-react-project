import {createSlice} from '@reduxjs/toolkit';
import moment from 'moment';
import keywordCountriesList from 'app/shared-components/static/countriesList';
import {keywordStatusdata} from 'app/shared-components/static/adminFilterData';

const initialState = {
	search: '',
	page: 1,
	sortBy: '',
	sortDirection: 'desc',

	//filter indexes
	countries: [],
	status: [],
	startedAt: [],
};

const keywordSlice = createSlice({
	name: 'keywords-slice',
	initialState,
	reducers: {
		setSearch: (state, {payload}) => {
			state.search = payload;
			state.page = 1;
			return state;
		},
		setPage: (state, {payload}) => {
			state.page = payload;
			return state;
		},
		setSortBy: (state, {payload}) => {
			state.sortBy = payload;
			return state;
		},
		setSortDirection: (state, {payload}) => {
			state.sortDirection = payload;
			return state;
		},
		setCountryFilter: (state, {payload}) => {
			return {
				...state,
				countries: state.countries.indexOf(payload) > -1 ? state.countries.filter((_) => _ !== payload) : [...state.countries, payload],
			};
		},
		toggleCountryFilter: (state) => {
			return {
				...state,
				countries: state.countries && state.countries.length ? [] : [...keywordCountriesList.map((_) => _.value)],
			};
		},
		setKeywordStatusFilter: (state, {payload}) => {
			return {
				...state,
				status: state.status.indexOf(payload) > -1 ? state.status.filter((_) => _ !== payload) : [...state.status, payload],
			};
		},
		toggleKeywordStatusFilter: (state) => {
			return {
				...state,
				status: state.status && state.status.length ? [] : [...keywordStatusdata.map((_) => _.name)],
			};
		},
		setStartedAtDateRangeFilter: (state, {payload}) => {
			if (!payload || (payload[0] == null && payload[1] == null)) {
				state.startedAt = [];
				state.page = 1;
				return state;
			}
			state.page = 1;
			state.startedAt[0] = moment(payload[0]);
			state.startedAt[1] = moment(payload[1]);
		},
	},
});

export const {
	setSearch,
	setPage,
	setSortBy,
	setSortDirection,
	setCountryFilter,
	setKeywordStatusFilter,
	setStartedAtDateRangeFilter,
	toggleCountryFilter,
	toggleKeywordStatusFilter,
} = keywordSlice.actions;
export const selectKeywords = ({admin}) => admin.keywordSlice;

export default keywordSlice.reducer;
