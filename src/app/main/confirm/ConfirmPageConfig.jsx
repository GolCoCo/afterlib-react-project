import {lazy, Suspense} from 'react';
import FuseLoading from '@fuse/core/FuseLoading/FuseLoading';
import {authRoles} from 'app/auth';

const ConfirmPage = lazy(() => import('./ConfirmPage'));

const ConfirmPageConfig = {
	settings: {
		layout: {
			config: {
				navbar: {
					display: false,
				},
				toolbar: {
					display: false,
				},
				toolbar_small: {
					display: false,
				},
				footer: {
					display: false,
				},
				leftSidePanel: {
					display: false,
				},
				rightSidePanel: {
					display: false,
				},
			},
		},
	},
	auth: authRoles.onlyGuest,
	routes: [
		{
			path: '/confirm-email',
			element: (
				<Suspense fallback={<FuseLoading />}>
					<ConfirmPage />
				</Suspense>
			),
		},
	],
};

export default ConfirmPageConfig;

/*
Backend routes ==== Frontend routes
/user/confirm ==> https://afterlib.netlify.app/confirm-email
/user/forgot_password ==> https://afterlib.netlify.app/forgot-password
/user/reset_password ==> https://afterlib.netlify.app/reset-password/:token
*/
