import React, {useEffect} from 'react';
import BrowserRouter from '@fuse/core/BrowserRouter';
import FuseLayout from '@fuse/core/FuseLayout';
import FuseTheme from '@fuse/core/FuseTheme';
import {SnackbarProvider} from 'notistack';
import {useSelector} from 'react-redux';
import rtlPlugin from 'stylis-plugin-rtl';
import createCache from '@emotion/cache';
import {CacheProvider} from '@emotion/react';
import {selectCurrentLanguageDirection} from 'app/store/i18nSlice';
import {selectUser, selectUserProps} from 'app/store/userSlice';
import themeLayouts from 'app/theme-layouts/themeLayouts';
import {selectMainTheme} from 'app/store/fuse/settingsSlice';
import FuseAuthorization from '@fuse/core/FuseAuthorization';
import withAppProviders from './withAppProviders';
import {AuthProvider} from './auth/AuthContext';
import ReactTour from './ReactTour';
import axios from 'axios';
import 'react-responsive-carousel/lib/styles/carousel.min.css';
import JwtService from './auth/services/jwtService';
import {PopupProvider} from './popup/PopupContext';
/**
 * Axios HTTP Request defaults
 */
axios.defaults.baseURL = import.meta.env.REACT_APP_API_URL;
// axios.defaults.headers.common["Access-Control-Allow-Origin"] = "*";
axios.defaults.headers.common['Content-Type'] = 'application/json';

const emotionCacheOptions = {
	rtl: {
		key: 'muirtl',
		stylisPlugins: [rtlPlugin],
		insertionPoint: document.getElementById('emotion-insertion-point'),
	},
	ltr: {
		key: 'muiltr',
		stylisPlugins: [],
		insertionPoint: document.getElementById('emotion-insertion-point'),
	},
};

const App = () => {
	const user = useSelector(selectUser);
	const userProps = useSelector(selectUserProps);
	const langDirection = useSelector(selectCurrentLanguageDirection);
	const mainTheme = useSelector(selectMainTheme);

	useEffect(() => {
		const handleLogout = () => {
			if (!localStorage.getItem('jwt_access_token')) {
				JwtService.logout();
			}
		};
		window.addEventListener('storage', handleLogout);

		return () => {
			window.removeEventListener('storage', handleLogout);
		};
	});

	return (
		<CacheProvider value={createCache(emotionCacheOptions[langDirection])}>
			<FuseTheme theme={mainTheme} direction={langDirection}>
				<AuthProvider>
					<BrowserRouter>
						<FuseAuthorization userRole={user.role} loginRedirectUrl={user?.user?.loginRedirectUrl}>
							<SnackbarProvider
								maxSnack={3}
								anchorOrigin={{
									vertical: 'top',
									horizontal: 'center',
								}}
								classes={{
									containerRoot: 'bottom-0 right-0 mb-52 md:mb-68 mr-8 lg:mr-80 z-99',
								}}
							>
								<ReactTour>
									<PopupProvider>
										<FuseLayout layouts={themeLayouts} />
									</PopupProvider>
								</ReactTour>
							</SnackbarProvider>
						</FuseAuthorization>
					</BrowserRouter>
				</AuthProvider>
			</FuseTheme>
		</CacheProvider>
	);
};

export default withAppProviders(App)();
