import {createSlice} from '@reduxjs/toolkit';
import {getRowsPerPage} from 'app/utils/index';
import moment from 'moment';
import {endOfDay, isSameDay, startOfDay, subDays} from 'date-fns';

export const presetPageInitialState = {
	searchText: '',
	sortBy: 'name',
	sortDirection: 'desc',
	isAdvancedSearch: false,
	search_groups: [],
	search_scope: 'none',
	currentPagePresetName: 'Save filter preset',
};

const filterSlice = createSlice({
	name: 'pages/filter',
	initialState: presetPageInitialState,
	reducers: {
		setSearch: (state, {payload}) => {
			state.searchText = payload;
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
		setSearch: (state, {payload}) => {
			state.searchText = payload;
			state.isAdvancedSearch = false;
			state.search_groups = [];
			state.search_scope = 'none';
			return state;
		},
		resetAdvancedSearchFilter: (state) => {
			state.isAdvancedSearch = false;
			state.search_groups = [];
			state.search_scope = 'none';
			state.searchText = '';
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
			return state;
		},
		setCurrentPagePresetName: (state, {payload}) => {
			state.currentPagePresetName = payload;
		},
	},
});

export const selectPresetPageState = (state) => state.presetPageState;

export const {setSearch, setSortBy, setSortDirection, resetAdvancedSearchFilter, setAdvSearchFilter, setCurrentPagePresetName} =
	filterSlice.actions;

export default filterSlice.reducer;
