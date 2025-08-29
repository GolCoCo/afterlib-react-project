import {createSlice} from '@reduxjs/toolkit';

const initialState = {
	tempTabId: '',
	tempTabType: '',
	tempTabFilter: '',
	activeId: '',
	activeMenu: '',

	tempTab: [],
	tempArray: [],
	isExistingSingleTabArray: [],
	countList: [],

	index: 0,
	tabNumber: 0,
	adsCount: 0,
	adsTopNumber: 0,
	pagesCount: 0,
	pagesTopNumber: 0,
	totalCount: 0,

	isIncrement: false,
	isTabLeave: false,
	isSuccessUpdateAdsFilter: false,
	isSuccessUpdatePagesFilter: false,
	isSuccessUpdateCollectionAdsFilter: false,
	isSuccessUpdateCollectionPagesFilter: false,

	contentRef: null,
};

const internalTabSlice = createSlice({
	name: 'internalTab',
	initialState,
	reducers: {
		setTempTabId: (state, {payload}) => {
			state.tempTabId = payload;
		},
		setTempTabType: (state, {payload}) => {
			state.tempTabType = payload;
		},
		setTempTabFilter: (state, {payload}) => {
			state.tempTabFilter = payload;
		},
		setActiveId: (state, {payload}) => {
			state.activeId = payload;
		},
		setActiveMenu: (state, {payload}) => {
			state.activeMenu = payload;
		},

		setTempTab: (state, {payload}) => {
			state.tempTab = payload;
		},
		setTempArray: (state, {payload}) => {
			state.tempArray = payload;
		},
		setIsExistingSingleTabArray: (state, {payload}) => {
			state.isExistingSingleTabArray = payload;
		},
		setCountlist: (state, {payload}) => {
			return {...state, countList: [...payload]};
		},

		setIndex: (state, {payload}) => {
			state.index = payload;
		},
		setAdsCount: (state, {payload}) => {
			state.adsCount = payload;
		},
		setAdsTopNumber: (state, {payload}) => {
			state.adsTopNumber = payload;
		},
		setPagesCount: (state, {payload}) => {
			state.pagesCount = payload;
		},
		setPagesTopNumber: (state, {payload}) => {
			state.pagesTopNumber = payload;
		},
		setTabNumber: (state, {payload}) => {
			state.tabNumber = payload;
		},
		setTotalCount: (state, {payload}) => {
			state.totalCount = payload;
		},

		setIsIncrement: (state, {payload}) => {
			state.isIncrement = payload;
			return state;
		},
		setIsSuccessUpdateAdsFilter: (state, {payload}) => {
			state.isSuccessUpdateAdsFilter = payload;
			return state;
		},
		setIsSuccessUpdatePagesFilter: (state, {payload}) => {
			state.isSuccessUpdatePagesFilter = payload;
			return state;
		},
		setIsSuccessUpdateCollectionAdsFilter: (state, {payload}) => {
			state.isSuccessUpdateCollectionAdsFilter = payload;
			return state;
		},
		setIsSuccessUpdateCollectionPagesFilter: (state, {payload}) => {
			state.isSuccessUpdateCollectionPagesFilter = payload;
			return state;
		},
		setIsTabLeave: (state, {payload}) => {
			state.isTabLeave = payload;
			return state;
		},

		setContentRef: (state, {payload}) => {
			state.contentRef = payload;
		},
	},
});

export const {
	setTempTabId,
	setTempTabType,
	setTempTabFilter,
	setTabNumber,
	setIsIncrement,
	setActiveId,
	setActiveMenu,

	setTempTab,
	setTempArray,
	setIsExistingSingleTabArray,
	setCountlist,

	setIndex,
	setAdsCount,
	setAdsTopNumber,
	setPagesCount,
	setPagesTopNumber,
	setTotalCount,
	setIsSuccessUpdateAdsFilter,
	setIsSuccessUpdatePagesFilter,
	setIsSuccessUpdateCollectionAdsFilter,
	setIsSuccessUpdateCollectionPagesFilter,
	setIsTabLeave,

	setContentRef,
} = internalTabSlice.actions;

export const userTabState = (state) => state.internalTabStore;

export default internalTabSlice.reducer;
