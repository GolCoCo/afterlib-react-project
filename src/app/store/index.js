import {configureStore} from '@reduxjs/toolkit';
import createReducer from './rootReducer';
import {subscriptionAPI} from '../main/subscription-packages/api';
import {referralAPI} from '../main/referral/api';
import {adsAPI} from '../main/ads/api';
import {pagesAPI} from '../main/pages-page/api';
import {StoreAPI} from '../main/store-page/api';
import {TourAPI} from '../ReactTour/api';
import {ToturialAPI} from '../main/tutorial/api';
import {subscriptionInfoAPI} from '../main/subscription/api';
import {ProfileAPI} from '../main/profile-settings/api';
import {adminPanelApi} from '../main/admin-panel/api';
import {homepageAPI} from '../main/homepage/api';
import {notificationAPI} from '../API/notification';
import {tabAPI} from '../theme-layouts/layout1/api';
import {collectionsAPI} from '../main/Mylibrary/api';
import {presetsApi} from '../main/presets/api';
import {hiddenPageAPI} from '../main/hidden-page/api';

if (import.meta.env.NODE_ENV === 'development' && module?.hot) {
	module.hot.accept('./rootReducer', () => {
		const newRootReducer = require('./rootReducer').default;
		store.replaceReducer(newRootReducer.createReducer());
	});
}

const middlewares = [
	subscriptionAPI.middleware,
	subscriptionInfoAPI.middleware,
	adsAPI.middleware,
	pagesAPI.middleware,
	StoreAPI.middleware,
	TourAPI.middleware,
	ToturialAPI.middleware,
	ProfileAPI.middleware,
	adminPanelApi.middleware,
	referralAPI.middleware,
	homepageAPI.middleware,
	notificationAPI.middleware,
	tabAPI.middleware,
	collectionsAPI.middleware,
	presetsApi.middleware,
	hiddenPageAPI.middleware,
];

if (import.meta.env.NODE_ENV === 'development') {
	const {createLogger} = require(`redux-logger`);
	const logger = createLogger({
		collapsed: (getState, action, logEntry) => !logEntry.error,
	});

	middlewares.push(logger);
}

const store = configureStore({
	reducer: createReducer(),
	middleware: (getDefaultMiddleware) =>
		getDefaultMiddleware({
			immutableCheck: false,
			serializableCheck: false,
		}).concat(middlewares),
	devTools: true,
});

store.asyncReducers = {};

export const injectReducer = (key, reducer) => {
	if (store.asyncReducers[key]) {
		return false;
	}
	store.asyncReducers[key] = reducer;
	store.replaceReducer(createReducer(store.asyncReducers));
	return store;
};

export default store;
