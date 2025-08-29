import {createSlice} from '@reduxjs/toolkit';

const initialState = {
	isShowHiddenContentPage: false,
	isOpenSuccessToast: false,
};

const metaPageSlice = createSlice({
	name: 'metaPage',
	initialState,
	reducers: {
		// ----- boolean

		changeIsShowHiddenContentPage: (state, {payload}) => {
			state.isShowHiddenContentPage = payload;
			return state;
		},
		changeIsOpenSuccessToast: (state, {payload}) => {
			state.isOpenSuccessToast = payload;
			return state;
		},
	},
});

export const {
	changeIsShowHiddenContentPage,
	changeIsOpenSuccessToast,
} = metaPageSlice.actions;

export const metaPageState = ({metaPageStore}) => metaPageStore;

export default metaPageSlice.reducer;
