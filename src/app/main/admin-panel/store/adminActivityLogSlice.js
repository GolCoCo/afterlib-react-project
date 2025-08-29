import {createSlice} from '@reduxjs/toolkit';

const initialState = {
	search: '',
	page: 1,
	sortBy: '',
	sortDirection: 'desc',
};

const adminActivityLogSlice = createSlice({
	name: 'adminActivityLogs-slice',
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
	},
});

export const {setSearch, setPage, setSortBy, setSortDirection} = adminActivityLogSlice.actions;
export const selectAdminActivtyLogs = ({admin}) => admin.adminActivityLogSlice;
export default adminActivityLogSlice.reducer;
