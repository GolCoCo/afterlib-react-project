import {createSlice} from '@reduxjs/toolkit';
import moment from 'moment';
import {paymentMethodData, subStatusData, subPlanData} from 'app/shared-components/static/adminFilterData';

const initialState = {
	search: '',
	page: 1,
	activeUsers: [],
	bannedUsers: [],
	freeAccessUsers: [],
	adminUsers: [],
	sortBy: 'createdAt',
	sortDirection: 'desc',

	//filter indexes
	subPlans: [],
	subStatuses: [],
	paymentMethods: [],
	joinedDateRange: [],
	attributes: [],

	//sub filter indexes for attributes
	activeAttribute: true,
	freeAccessAttribute: true,
	banStatusAttribute: true,
};

const userSlice = createSlice({
	name: 'admin-users-slice',
	initialState,
	reducers: {
		setAttributeFilter: (state, {payload}) => {
			return state;
		},
		setBanStatusAttributeFilter: (state, {payload}) => {
			return state;
		},
		setFreeAccessAttributeFilter: (state, {payload}) => {
			return state;
		},
		setActiveAttributeFilter: (state, {payload}) => {
			return state;
		},

		setSubPlanFilter: (state, {payload}) => {
			return {
				...state,
				page: 1,
				subPlans: state.subPlans.indexOf(payload) > -1 ? state.subPlans.filter((_) => _ !== payload) : [...state.subPlans, payload],
			};
		},
		toggleSubPlanFilter: (state) => {
			return {
				...state,
				page: 1,
				subPlans: state.subPlans && state.subPlans.length ? [] : [...subPlanData.map((_) => _.name)],
			};
		},
		setSubStatusFilter: (state, {payload}) => {
			return {
				...state,
				page: 1,
				subStatuses: state.subStatuses.indexOf(payload) > -1 ? state.subStatuses.filter((_) => _ !== payload) : [...state.subStatuses, payload],
			};
		},
		toggleSubStatusFilter: (state) => {
			return {
				...state,
				page: 1,
				subStatuses: state.subStatuses && state.subStatuses.length ? [] : [...subStatusData.map((_) => _.name)],
			};
		},
		setPaymentMethodFilter: (state, {payload}) => {
			return {
				...state,
				page: 1,
				paymentMethods:
					state.paymentMethods.indexOf(payload) > -1 ? state.paymentMethods.filter((_) => _ !== payload) : [...state.paymentMethods, payload],
			};
		},
		togglePaymentMethodFilter: (state) => {
			return {
				...state,
				page: 1,
				paymentMethods: state.paymentMethods && state.paymentMethods.length ? [] : [...paymentMethodData.map((_) => _.name)],
			};
		},
		setJoinedDateRangeFilter: (state, {payload}) => {
			if (!payload || (payload[0] == null && payload[1] == null)) {
				state.joinedDateRange = [];
				state.page = 1;
				return state;
			}
			state.page = 1;
			state.joinedDateRange[0] = moment(payload[0]);
			state.joinedDateRange[1] = moment(payload[1]);
			return state;
		},

		setSearch: (state, {payload}) => {
			state.search = payload;
			state.page = 1;
			return state;
		},
		setPage: (state, {payload}) => {
			state.page = payload;
			return state;
		},
		setActiveUsers: (state, {payload}) => {
			state.activeUsers = [...payload];
			return state;
		},
		setToggleActiveUsers: (state, {payload}) => {
			if (state.activeUsers.includes(payload)) {
				state.activeUsers = state.activeUsers.filter((id) => id !== payload);
				return state;
			}
			state.activeUsers = [...state.activeUsers, payload];
			return state;
		},
		setBannedUsers: (state, {payload}) => {
			state.bannedUsers = [...payload];
			return state;
		},
		setToggleBannedUsers: (state, {payload}) => {
			if (state.bannedUsers.includes(payload)) {
				state.bannedUsers = state.bannedUsers.filter((id) => id !== payload);
				return state;
			}
			state.bannedUsers = [...state.bannedUsers, payload];
			return state;
		},
		setFreeAccessUsers: (state, {payload}) => {
			state.freeAccessUsers = [...payload];
			return state;
		},
		setToggleFreeAccessUsers: (state, {payload}) => {
			if (state.freeAccessUsers.includes(payload)) {
				state.freeAccessUsers = state.freeAccessUsers.filter((id) => id !== payload);
				return state;
			}
			state.freeAccessUsers = [...state.freeAccessUsers, payload];
			return state;
		},
		setAdminUsers: (state, {payload}) => {
			state.adminUsers = [...payload];
			return state;
		},
		setToggleAdminUsers: (state, {payload}) => {
			if (state.adminUsers.includes(payload)) {
				state.adminUsers = state.adminUsers.filter((id) => id !== payload);
				return state;
			}
			state.adminUsers = [...state.adminUsers, payload];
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
	},
});

export const {
	setSearch,
	setPage,
	setActiveUsers,
	setToggleActiveUsers,
	setBannedUsers,
	setToggleBannedUsers,
	setFreeAccessUsers,
	setToggleFreeAccessUsers,
	setAdminUsers,
	setToggleAdminUsers,
	setSortBy,
	setSortDirection,

	setAttributeFilter,
	setBanStatusAttributeFilter,
	setFreeAccessAttributeFilter,
	setActiveAttributeFilter,

	setSubPlanFilter,
	setSubStatusFilter,
	setPaymentMethodFilter,
	setJoinedDateRangeFilter,
	togglePaymentMethodFilter,
	toggleSubStatusFilter,
	toggleSubPlanFilter,
} = userSlice.actions;

export const selectUsers = ({admin}) => admin.usersState;

export default userSlice.reducer;
