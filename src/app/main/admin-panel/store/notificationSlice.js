import {createSlice} from '@reduxjs/toolkit';
import {notificationStatusData, notificationTypeData} from 'app/shared-components/static/adminFilterData';

const initialState = {
	search: '',
	page: 1,
	sortBy: '',
	sortDirection: 'desc',

	status: [],
	type: [],
};

const notificationSlice = createSlice({
	name: 'notification-slice',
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
		setNotificationStatusFilter: (state, {payload}) => {
			return {
				...state,
				status: state.status.indexOf(payload) > -1 ? state.status.filter((_) => _ !== payload) : [...state.status, payload],
			};
		},
		toggleNotificationStatusFilter: (state) => {
			return {
				...state,
				status: state.status && state.status.length ? [] : [...notificationStatusData.map((_) => _.name)],
			};
		},
		setNotificationTypeFilter: (state, {payload}) => {
			return {
				...state,
				type: state.type.indexOf(payload) > -1 ? state.type.filter((_) => _ !== payload) : [...state.type, payload],
			};
		},
		toggleNotificationTypeFilter: (state) => {
			return {
				...state,
				type: state.type && state.type.length ? [] : [...notificationTypeData.map((_) => _.name)],
			};
		},
	},
});

export const {
	setSearch,
	setPage,
	setSortBy,
	setSortDirection,
	setNotificationStatusFilter,
	toggleNotificationStatusFilter,
	setNotificationTypeFilter,
	toggleNotificationTypeFilter,
} = notificationSlice.actions;
export const selectNotification = ({admin}) => admin.notificationSlice;
export default notificationSlice.reducer;
