import {createSlice} from '@reduxjs/toolkit';

const initialState = {
	deletedPage: [],
	savedAds: [],
	savedAdsPage: [],
	hiddenAds: [],
	hiddenAdsPage: [],
	removedAds: [],
	bannedAds: [],
	adminSelectedFavsAds: [],
	filtersShortcuts: [],
	shortcutsType: [],
	shortcutsOrder: [],
	adsData: undefined,
	cardComponentStatus: {
		showActiveAds: true,
		showCreationDate: true,
		showAudienceReach: true,
		showEstimatedAdSpent: true,
		showCountries: true,
		showMedia: true,
		showEfficiency: true,
		showTrend: true,
		showPageDetails: true,
		showCopywrite: true,
	},

	// presets list
	presets: [],
	advancedFilterVisible: false,
	openSearchDialog: false,
	// european filter
	showEuropeFilter: true,
	showUpgradePlanModal: false,
	isAdsLoading: false,
	// country filter
	countryList: [],

	isFirstSetDatePeriod: true,
	totalFavAdsCount: undefined,
	adsCheckedList: [],
};

const adsSlice = createSlice({
	name: 'ads/slice',
	initialState,
	reducers: {
		addDeletedPages: (state, {payload}) => {
			if (!state.deletedPage.includes(payload)) {
				state.deletedPage = [...state.deletedPage, payload];
				return state;
			}
			return state;
		},
		setAdsData: (state, {payload}) => {
			state.adsData = payload;
			return state;
		},
		setIsAdsLoading: (state, {payload}) => {
			state.isAdsLoading = payload;
			return state;
		},
		toggleSaveAds: (state, {payload}) => {
			if (!state.savedAds.includes(payload)) {
				state.savedAds = [...state.savedAds, payload];
				return state;
			} else if (state.savedAds.includes(payload)) {
				const filteredPages = state.savedAds.filter((val) => val !== payload);
				state.savedAds = filteredPages;
				return state;
			}
			return state;
		},
		toggleSaveAdsPage: (state, {payload}) => {
			if (!state.savedAdsPage.includes(payload)) {
				state.savedAdsPage = [...state.savedAdsPage, payload];
				return state;
			} else if (state.savedAdsPage.includes(payload)) {
				const filteredPages = state.savedAdsPage.filter((val) => val !== payload);
				state.savedAdsPage = filteredPages;
				return state;
			}
			return state;
		},
		setSavedAds: (state, {payload}) => {
			state.savedAds = payload || [];
			return state;
		},
		setSavedAdsPage: (state, {payload}) => {
			state.savedAdsPage = payload || [];
			return state;
		},
		toggleHideAds: (state, {payload}) => {
			if (!state.hiddenAds.includes(payload)) {
				state.hiddenAds = [...state.hiddenAds, payload];
				return state;
			} else if (state.hiddenAds.includes(payload)) {
				const filteredPages = state.hiddenAds.filter((val) => val !== payload);
				state.hiddenAds = filteredPages;
				return state;
			}
			return state;
		},
		toggleHideAdsPage: (state, {payload}) => {
			if (!state.hiddenAdsPage.includes(payload)) {
				state.hiddenAdsPage = [...state.hiddenAdsPage, payload];
				return state;
			} else if (state.hiddenAdsPage.includes(payload)) {
				const filteredPages = state.hiddenAdsPage.filter((val) => val !== payload);
				state.hiddenAdsPage = filteredPages;
				return state;
			}
			return state;
		},
		removedAds: (state, {payload}) => {
			if (!state.removedAds.includes(payload)) {
				state.removedAds = [...state.removedAds, payload];
			}
			return state;
		},
		cancelRemoveAds: (state, {payload}) => {
			state.removedAds = state.removedAds.filter((item) => item.pageID !== payload.pageID);
			return state;
		},
		toggleBannedWebsite: (state, {payload}) => {
			if (!state.bannedAds.some((item) => item.siteDomain === payload.siteDomain)) {
				state.bannedAds = [...state.bannedAds, payload];
			} else if (state.bannedAds.some((item) => item.siteDomain === payload.siteDomain)) {
				const filteredBannedAds = state.bannedAds.filter((val) => val.siteDomain !== payload.siteDomain);
				state.bannedAds = filteredBannedAds;
			}
			return state;
		},
		setHiddenAds: (state, {payload}) => {
			state.hiddenAds = payload || [];
		},
		setHiddenAdsPage: (state, {payload}) => {
			state.hiddenAdsPage = payload || [];
		},
		applyFilterShortcut: (state, {payload}) => {
			if (Array.isArray(payload)) {
				state.filtersShortcuts = payload;
				return;
			}
			return state;
		},
		applyShortcutsType: (state, {payload}) => {
			if (Array.isArray(payload)) {
				state.shortcutsType = payload;
				return;
			}
			return state;
		},
		setPresets: (state, {payload}) => {
			state.presets = payload;
		},
		applyShortcutsOrder: (state, {payload}) => {
			if (Array.isArray(payload)) {
				state.shortcutsOrder = payload;
				return state;
			}
			return state;
		},
		setAdvancedFilterVisible: (state, {payload}) => {
			state.advancedFilterVisible = payload;
			return state;
		},
		setOpenSearchDialog: (state, {payload}) => {
			state.openSearchDialog = payload;
			return state;
		},
		setShowEuropeFilter: (state, {payload}) => {
			state.showEuropeFilter = payload;
			return state;
		},
		setShowUpgradePlanModal: (state, {payload}) => {
			state.showUpgradePlanModal = payload;
			return state;
		},
		setFirstSetDatePeriod: (state, {payload}) => {
			state.isFirstSetDatePeriod = payload;
			return state;
		},
		setCountryList: (state, {payload}) => {
			state.countryList = payload;
		},
		toggleAdminSelectedFavAds: (state, {payload}) => {
			if(payload.isSelected) {
				state.adminSelectedFavsAds = [...state.adminSelectedFavsAds, payload.adId];
			}
			else {
				state.adminSelectedFavsAds = state.adminSelectedFavsAds.filter(_adId => _adId != payload.adId);
			}
			return state;
		},
		resetAdminSelectedFavAds: (state, {}) => {
			state.adminSelectedFavsAds = [];
			return state;
		},
		selectAllAdminFavAds: (state, {payload}) => {
			state.adminSelectedFavsAds = payload;
			return state;
		},
		setFavAdsCount: (state, {payload}) => {
			state.totalFavAdsCount = payload;
			return state;
		},
		setCardComponentStatus: (state, {payload}) => {
			state.cardComponentStatus = payload;
			return state;
		},
		saveAdsCheckedList: (state, {payload}) => {
			state.adsCheckedList = payload;
		},
	},
});

export const {
	addDeletedPages,
	toggleFilterShortcut,
	applyFilterShortcut,
	applyShortcutsType,
	setAdsData,
	toggleSaveAds,
	toggleSaveAdsPage,
	toggleHideAds,
	toggleHideAdsPage,
	removedAds,
	cancelRemoveAds,
	toggleBannedWebsite,
	setSavedAds,
	setSavedAdsPage,
	setHiddenAds,
	setHiddenAdsPage,
	setPresets,
	applyShortcutsOrder,
	setAdvancedFilterVisible,
	setOpenSearchDialog,
	setShowEuropeFilter,
	setShowUpgradePlanModal,
	setIsAdsLoading,
	setFirstSetDatePeriod,
	setCountryList,
	toggleAdminSelectedFavAds,
	resetAdminSelectedFavAds,
	selectAllAdminFavAds,
	setFavAdsCount,
	setCardComponentStatus,
	saveAdsCheckedList,
} = adsSlice.actions;

export const selectAdsState = ({adsStore}) => adsStore;

export default adsSlice.reducer;
