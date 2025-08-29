import {createSlice} from '@reduxjs/toolkit';

const initialState = {
	isShowAdsOrPage: true,
};

const hiddenPageSlice = createSlice({
	name: 'metaPage',
	initialState,
	reducers: {
		// ----- boolean

		changeIsShowAdsOrPage: (state, {payload}) => {
			state.isShowAdsOrPage = payload;
			return state;
		},
	},
});

export const {changeIsShowAdsOrPage} = hiddenPageSlice.actions;

export const hiddenPageState = ({hiddenPageStore}) => hiddenPageStore;

export default hiddenPageSlice.reducer;
