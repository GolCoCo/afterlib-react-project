import {lazy, Suspense} from 'react';
import FuseLoading from '@fuse/core/FuseLoading/FuseLoading';
import {authRoles} from 'app/auth';

const ResetPasswordPage = lazy(() => import('./ResetPasswordPage'));
const ForgotPasswordPage = lazy(() => import('./ForgotPasswordPage'));
const EnterVerifCodePage = lazy(() => import('./EnterVerifCodePage'));

const ForgotPasswordConfig = {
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
			path: 'forgot-password',
			element: (
				<Suspense fallback={<FuseLoading />}>
					<ForgotPasswordPage />
				</Suspense>
			),
		},
		{
			path: 'reset-password/:token',
			element: (
				<Suspense fallback={<FuseLoading />}>
					<ResetPasswordPage />
				</Suspense>
			),
		},
		{
			path: 'enter-code',
			element: (
				<Suspense fallback={<FuseLoading />}>
					<EnterVerifCodePage />
				</Suspense>
			),
		},
	],
};

export default ForgotPasswordConfig;
