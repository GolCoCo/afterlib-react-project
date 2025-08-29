import {createSlice} from '@reduxjs/toolkit';
import {siteStatusData} from 'app/shared-components/static/adminFilterData';
import technologySlugData from 'app/shared-components/static/websiteList';

const initialState = {
	search: '',
	page: 1,
	sortBy: 'createdAt',
	sortDirection: 'asc',
	adsFilter: {
		sortBy: '',
		sortDirection: 'desc',
		showEuropeFilter: true,
	},

	siteStatuses: [],
	techSlugs: [],
};

const adPageSlice = createSlice({
	name: 'adPage-slice',
	initialState: initialState,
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
		setSiteStatusFilter: (state, {payload}) => {
			return {
				...state,
				siteStatuses:
					state.siteStatuses.indexOf(payload) > -1 ? state.siteStatuses.filter((_) => _ !== payload) : [...state.siteStatuses, payload],
			};
		},
		setTechnologySlugFilter: (state, {payload}) => {
			return {
				...state,
				techSlugs: state.techSlugs.indexOf(payload) > -1 ? state.techSlugs.filter((_) => _ !== payload) : [...state.techSlugs, payload],
			};
		},
		toggleSiteStatusFilter: (state) => {
			return {
				...state,
				siteStatuses: state.siteStatuses && state.siteStatuses.length ? [] : [...siteStatusData.map((_) => _.name)],
			};
		},
		toggleTechSlugFilter: (state) => {
			return {
				...state,
				techSlugs: state.techSlugs && state.techSlugs.length ? [] : [...technologySlugData.map((_) => _.slug)],
			};
		},
	},
});

export const {
	setSearch,
	setPage,
	setSortBy,
	setSortDirection,
	setSiteStatusFilter,
	setTechnologySlugFilter,
	toggleSiteStatusFilter,
	toggleTechSlugFilter,
} = adPageSlice.actions;
export const selectAdPage = ({admin}) => admin.adPageSlice;
export default adPageSlice.reducer;
