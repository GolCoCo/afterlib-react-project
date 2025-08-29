import {lazy, Suspense} from 'react';
import FuseLoading from '@fuse/core/FuseLoading/FuseLoading';
import {authRoles} from 'app/auth';

const ConfirmPaymentPage = lazy(() => import('./ConfirmPaymentPage'));

const ConfirmPaymentConfig = {
	settings: {
		layout: {
			config: {
				navbar: {
					display: false,
				},
				toolbar: {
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
	auth: authRoles.user.concat(['nocredits']),

	routes: [
		{
			path: '/payment/success',
			element: (
				<Suspense fallback={<FuseLoading />}>
					<ConfirmPaymentPage />
				</Suspense>
			),
		},
	],
};

export default ConfirmPaymentConfig;

/*
Backend routes ==== Frontend routes
/user/confirm ==> https://afterlib.netlify.app/confirm-email
/user/forgot_password ==> https://afterlib.netlify.app/forgot-password
/user/reset_password ==> https://afterlib.netlify.app/reset-password/:token
*/
