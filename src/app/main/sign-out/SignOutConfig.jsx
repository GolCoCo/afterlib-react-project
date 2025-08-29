import {lazy, Suspense} from 'react';
import FuseLoading from '@fuse/core/FuseLoading/FuseLoading';
import {authRoles} from 'app/auth';

const SignOutPage = lazy(() => import('./SignOutPage'));

const SignOutConfig = {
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
	auth: authRoles.all,
	routes: [
		{
			path: 'sign-out',
			element: (
				<Suspense fallback={<FuseLoading />}>
					<SignOutPage />
				</Suspense>
			),
		},
	],
};

export default SignOutConfig;
