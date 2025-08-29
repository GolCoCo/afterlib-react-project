import {combineReducers} from '@reduxjs/toolkit';
import adsFilterSlice from 'app/main/ads/store/filterSlice';
import pagesFilterSlice from 'app/main/pages-page/store/filterSlice';
import storeSlice from 'app/main/store-page/store/storeSlice';
import fuse from './fuse';
import admin from '../main/admin-panel/store';
import i18n from './i18nSlice';
import user from './userSlice';
import defaultSlice from './defaultSlice';
import {subscriptionAPI} from '../main/subscription-packages/api';
import {referralAPI} from '../main/referral/api';
import {adsAPI} from '../main/ads/api';
import {pagesAPI} from '../main/pages-page/api';
import {StoreAPI} from '../main/store-page/api';
import {TourAPI} from '../ReactTour/api';
import {ToturialAPI} from '../main/tutorial/api';
import adsSlice from '../main/ads/store/adsSlice';
import pagesSlice from '../main/pages-page/store/pagesSlice';
import {subscriptionInfoAPI} from '../main/subscription/api';
import {ProfileAPI} from '../main/profile-settings/api';
import {adminPanelApi} from '../main/admin-panel/api';
import {homepageAPI} from '../main/homepage/api';
import {notificationAPI} from '../API/notification';
import {tabAPI} from '../theme-layouts/layout1/api';
import {collectionsAPI} from '../main/Mylibrary/api';
import {presetsApi} from '../main/presets/api';
import {hiddenPageAPI} from '../main/hidden-page/api';
import collectionAdsFilterSlice from 'app/main/Mylibrary/store/adsfilterSlice';
import collectionPagesFilterSlice from 'app/main/Mylibrary/store/pagesfilterSlice';
import collectionSlice from '../main/Mylibrary/store/collectionSlice';
import collectionAdsSlice from '../main/Mylibrary/store/adsSlice';
import collectionPagesSlice from '../main/Mylibrary/store/pagesSlice';
import internalTabSlice from '../theme-layouts/store/internalTabSlice';
import metaPageSlice from '../main/meta-page/store/metaPageSlice';
import hiddenPageSlice from '../main/hidden-page/store/hiddenPageSlice';
import presetPageStateSlice from '../main/presets/store/filterSlice';

const createReducer = (asyncReducers) => (state, action) => {
	const combinedReducer = combineReducers({
		fuse,
		admin,
		i18n,
		user,
		pagesStore: pagesSlice,
		adsStore: adsSlice,
		collectionStore: collectionSlice,
		collectionAdsStore: collectionAdsSlice,
		collectionPagesStore: collectionPagesSlice,
		internalTabStore: internalTabSlice,
		metaPageStore: metaPageSlice,
		hiddenPageStore: hiddenPageSlice,
		presetPageState: presetPageStateSlice,
		adsFilters: adsFilterSlice,
		pagesFilters: pagesFilterSlice,
		collectionAdsfilters: collectionAdsFilterSlice,
		collectionPagesfilters: collectionPagesFilterSlice,
		storeSlice: storeSlice,
		[subscriptionAPI.reducerPath]: subscriptionAPI.reducer,
		[subscriptionInfoAPI.reducerPath]: subscriptionInfoAPI.reducer,
		[adsAPI.reducerPath]: adsAPI.reducer,
		[pagesAPI.reducerPath]: pagesAPI.reducer,
		[StoreAPI.reducerPath]: StoreAPI.reducer,
		[TourAPI.reducerPath]: TourAPI.reducer,
		[ToturialAPI.reducerPath]: ToturialAPI.reducer,
		[ProfileAPI.reducerPath]: ProfileAPI.reducer,
		[adminPanelApi.reducerPath]: adminPanelApi.reducer,
		[referralAPI.reducerPath]: referralAPI.reducer,
		[homepageAPI.reducerPath]: homepageAPI.reducer,
		[notificationAPI.reducerPath]: notificationAPI.reducer,
		[tabAPI.reducerPath]: tabAPI.reducer,
		[collectionsAPI.reducerPath]: collectionsAPI.reducer,
		[presetsApi.reducerPath]: presetsApi.reducer,
		[hiddenPageAPI.reducerPath]: hiddenPageAPI.reducer,
		...asyncReducers,
		defaultSlice,
	});

	/*
  Reset the redux store when user logged out
   */
	if (action.type === 'user/userLoggedOut') {
		// state = undefined;
	}

	return combinedReducer(state, action);
};

export default createReducer;
