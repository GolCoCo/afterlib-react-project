/* eslint import/no-extraneous-dependencies: off */
import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';
import history from '@history';
import _ from '@lodash';
import {setInitialSettings} from 'app/store/fuse/settingsSlice';
import {showMessage} from 'app/store/fuse/messageSlice';
import settingsConfig from 'app/configs/settingsConfig';
import jwtService from '../auth/services/jwtService';

export const setUser = createAsyncThunk('user/setUser', async (user, {dispatch, getState}) => {
	/*
    You can redirect the logged-in user to a specific route depending on his role
    */
	if (user.loginRedirectUrl) {
		settingsConfig.loginRedirectUrl = user.loginRedirectUrl; // for example 'apps/academy'
	}

	return user;
});

export const updateUserSettings = createAsyncThunk('user/updateSettings', async (settings, {dispatch, getState}) => {
	const {user} = getState();
	const newUser = _.merge({}, user, {data: {settings}});

	// dispatch(updateUserData(newUser));

	return newUser;
});

export const updateUserShortcuts = createAsyncThunk('user/updateShortucts', async (shortcuts, {dispatch, getState}) => {
	const {user} = getState();
	const newUser = {
		...user,
		data: {
			...user.data,
			shortcuts,
		},
	};

	// dispatch(updateUserData(newUser));

	return newUser;
});

export const updateSubmodelAndDuration = createAsyncThunk(
	'user/updateSubmodelAndDuration',
	async ({subModel, subModelDuration}, {dispatch, getState}) => {
		const {user} = getState();
		const newUser = {
			...user,
			user: {
				...user.user,
				user: {
					...user.user.user,
					subModel,
					subModelDuration,
				},
			},
		};

		// dispatch(updateUserData(newUser));

		return newUser;
	},
);

export const logoutUser = () => async (dispatch, getState) => {
	const {user} = getState();
	localStorage.removeItem('jwt_access_token');
	if (!user.role || user.role.length === 0) {
		// is guest
		return null;
	}

	history.push({
		pathname: '/',
	});

	dispatch(setInitialSettings());

	return dispatch(userLoggedOut());
};

export const updateUserData = (user) => async (dispatch, getState) => {
	if (!user.role || user.role.length === 0) {
		// is guest
		return;
	}

	jwtService
		.updateUserData(user)
		.then(() => {
			// dispatch(showMessage({ message: "User data saved with api" }));
		})
		.catch((error) => {
			console.error({message: error.message});
			// dispatch(showMessage({ message: error.message }));
		});
};

const initialState = {
	role: [], // guest
	data: {
		displayName: 'John Doe',
		photoURL: 'assets/images/avatars/brian-hughes.jpg',
		email: 'johndoe@withinpixels.com',
		shortcuts: ['apps.calendar', 'apps.mailbox', 'apps.contacts', 'apps.tasks'],
	},
};

const userSlice = createSlice({
	name: 'user',
	initialState,
	reducers: {
		userLoggedOut: (state, action) => initialState,
		setPartnerLink: (state, {payload}) => {
			state.partnerLink = payload;
			return state;
		},
	},
	extraReducers: {
		[updateUserSettings.fulfilled]: (state, action) => action.payload,
		[updateUserShortcuts.fulfilled]: (state, action) => action.payload,
		[setUser.fulfilled]: (state, action) => action.payload,
		[updateSubmodelAndDuration.fulfilled]: (state, action) => action.payload,
	},
	partnerLink: '',
});

export const {userLoggedOut, setPartnerLink} = userSlice.actions;

export const selectUser = ({user}) => user;
export const selectUserProps = ({user}) => user?.user?.user;
export const selectUserEmail = ({user}) => user?.user?.user.email;
export const selectIsAdmin = ({user}) => user?.user?.user.isAdmin;
export const selectSubModel = ({user}) => user?.user?.user?.subModel;
export const selectSubModelDuration = ({user}) => user?.user?.user?.subModelDuration;
export const selectTimeLeftStarter = ({user}) => user?.user?.user?.timeLeftStarter;
export const selectStarterTotalSeconds = ({user}) => user?.user?.user?.starterTotalSeconds;

export const selectUserShortcuts = ({user}) => user?.data.shortcuts;

export default userSlice.reducer;
