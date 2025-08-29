import {createSlice} from '@reduxjs/toolkit';

const initialState = {
	search: '',
	page: 1,
	sortOrder: 'desc',
};

const partnerLinkSlice = createSlice({
	name: 'partnerlinks-slice',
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
		setSortOrder: (state, {payload}) => {
			state.sortOrder = payload;
			return state;
		},
	},
});

export const {setSearch, setPage, setSortOrder} = partnerLinkSlice.actions;
export const selectPartnerLinks = ({admin}) => admin.partnerLinkSlice;

export default partnerLinkSlice.reducer;
