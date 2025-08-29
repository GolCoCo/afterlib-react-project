import {createSlice} from '@reduxjs/toolkit';

const currentDate = new Date();
const futureDate = new Date();
futureDate.setDate(currentDate.getDate() + 7);
const initialState = {
	storeData: [],
	page: 1,
	rowsPerPage: 20,
	timezone: '-6',
	dateRange: {
		startDate: currentDate,
		endDate: futureDate,
		key: 'selection',
	},
};

const storeSlice = createSlice({
	name: 'storeSlice',
	initialState,
	reducers: {
		setDateRange: (state, {payload}) => {
			state.dateRange.startDate = payload.startDate;
			state.dateRange.endDate = payload.endDate;
			return state;
		},
		setStoreData: (state, {payload}) => {
			state.storeData = payload?.storeData;
			return state;
		},
		setPage: (state, {payload}) => {
			state.page = payload;
			return state;
		},
		setTimezone: (state, {payload}) => {
			state.timezone = payload;
			return state;
		},
		setRowsPerPage: (state, {payload}) => {
			state.rowsPerPage = payload;
			return state;
		},
	},
});

export const selectStoreData = (state) => state.storeSlice;

export const {setDateRange, setStoreData, setPage, setTimezone, setRowsPerPage} = storeSlice.actions;

export default storeSlice.reducer;
