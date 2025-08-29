import {combineReducers} from '@reduxjs/toolkit';
import usersState from './userSlice';
import keywordSlice from './keywordSlice';
import collectionSlice from './collectionSlice';
import partnerLinkSlice from './partnerLinkSlice';
import notificationSlice from './notificationSlice';
import adminActivityLogSlice from './adminActivityLogSlice';
import adPageSlice from './adPageSlice';

const adminReducers = combineReducers({
	usersState,
	keywordSlice,
	collectionSlice,
	partnerLinkSlice,
	notificationSlice,
	adminActivityLogSlice,
	adPageSlice,
});

export default adminReducers;
