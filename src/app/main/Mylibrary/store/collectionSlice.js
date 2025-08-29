import {createSlice} from '@reduxjs/toolkit';

const initialState = {
	collectionDataList: [],
	collectionDataTemp: [],
	collectionDeleteItem: [],
	checkedList: [],
	removeChecked: [],
	adsPageCount: [],
	deleteCollection: [],
	createdStatus: [],
	editCollectionData: [],

	isShowNewFirst: false,
	isShowNewSecond: true,
	isShowMylibrary: true,
	isShowAdsOrPage: true,
	isOpenStore: false,
	isOpenDeleteDialog: false,
	isOpenDeleteToast: false,
	isOpenSuccessToast: false,
	isOpenTeamToast: false,
	isEmptyCollection: false,
	checkedAll: true,
	isPublished: true,
	cardIn: false,
	isShowNavigation: true,
	isShowAdsStore: false,

	deleteText: '',
	deleteType: '',
	deleteId: '',
	deleteLink: '',
	shareType: '',
	successType: '',
	collectionTitle: '',
	menuType: '',
};

const collectionSlice = createSlice({
	name: 'collection',
	initialState,
	reducers: {
		// ----- []

		saveCollectionData: (state, {payload}) => {
			state.collectionDataList = payload;
		},
		saveCollectionDataTemp: (state, {payload}) => {
			state.collectionDataTemp = payload;
		},
		saveCollectionDeleteItem: (state, {payload}) => {
			state.collectionDeleteItem = payload;
		},
		saveCheckedList: (state, {payload}) => {
			state.checkedList = payload;
		},
		saveRemoveChecked: (state, {payload}) => {
			state.removeChecked = payload;
		},
		saveAdsPageCount: (state, {payload}) => {
			state.adsPageCount = payload;
		},
		saveDeleteCollection: (state, {payload}) => {
			state.deleteCollection = payload;
		},
		saveCreatedStatus: (state, {payload}) => {
			state.createdStatus = payload;
		},
		saveEditCollectionData: (state, {payload}) => {
			state.editCollectionData = payload;
		},

		// ----- boolean

		changeIsShowNewFirst: (state, {payload}) => {
			state.isShowNewFirst = payload;
			return state;
		},
		changeIsShowNewSecond: (state, {payload}) => {
			state.isShowNewSecond = payload;
			return state;
		},
		changeIsShowMylibrary: (state, {payload}) => {
			state.isShowMylibrary = payload;
			return state;
		},
		changeIsShowAdsOrPage: (state, {payload}) => {
			state.isShowAdsOrPage = payload;
			return state;
		},
		changeIsOpenDeleteDialog: (state, {payload}) => {
			state.isOpenDeleteDialog = payload;
			return state;
		},
		changeIsOpenDeleteToast: (state, {payload}) => {
			state.isOpenDeleteToast = payload;
			return state;
		},
		changeIsOpenSuccessToast: (state, {payload}) => {
			state.isOpenSuccessToast = payload;
			return state;
		},
		changeCheckedAll: (state, {payload}) => {
			state.checkedAll = payload;
		},
		changeIsEmptyCollection: (state, {payload}) => {
			state.isEmptyCollection = payload;
			return state;
		},
		changeIsOpenTeamToast: (state, {payload}) => {
			state.isOpenTeamToast = payload;
			return state;
		},
		changeIsPublished: (state, {payload}) => {
			state.isPublished = payload;
			return state;
		},
		changeCardIn: (state, {payload}) => {
			state.cardIn = payload;
			return state;
		},
		changeIsShowNavigation: (state, {payload}) => {
			state.isShowNavigation = payload;
			return state;
		},
		changeIsShowAdsStore: (state, {payload}) => {
			state.isShowAdsStore = payload;
			return state;
		},

		saveDeleteText: (state, {payload}) => {
			state.deleteText = payload;
		},
		saveDeleteType: (state, {payload}) => {
			state.deleteType = payload;
		},
		saveDeleteId: (state, {payload}) => {
			state.deleteId = payload;
		},
		saveDeleteLink: (state, {payload}) => {
			state.deleteLink = payload;
		},
		saveShareType: (state, {payload}) => {
			state.shareType = payload;
		},
		saveSuccessType: (state, {payload}) => {
			state.successType = payload;
		},
		saveCollectionTitle: (state, {payload}) => {
			state.collectionTitle = payload;
		},
		saveMenuType: (state, {payload}) => {
			state.menuType = payload;
		},
	},
});

export const {
	saveCollectionData,
	saveCollectionDataTemp,
	saveCollectionDeleteItem,
	saveCheckedList,
	saveRemoveChecked,
	saveAdsPageCount,
	saveCreatedStatus,
	saveEditCollectionData,

	changeIsShowNewFirst,
	changeIsShowNewSecond,
	changeIsShowMylibrary,
	changeIsShowAdsOrPage,
	changeIsOpenDeleteDialog,
	changeIsOpenDeleteToast,
	changeIsOpenSuccessToast,
	changeIsEmptyCollection,
	changeCheckedAll,
	changeIsOpenTeamToast,
	changeIsPublished,
	changeCardIn,
	changeIsShowNavigation,
	changeIsShowAdsStore,
	changeIsEditFlag,

	saveDeleteText,
	saveDeleteType,
	saveDeleteId,
	saveDeleteLink,
	saveShareType,
	saveSuccessType,
	saveCollectionTitle,
	saveDeleteCollection,
	saveMenuType,
} = collectionSlice.actions;

export const collectionState = ({collectionStore}) => collectionStore;

export default collectionSlice.reducer;
