import {lazy, Suspense} from 'react';
import FuseLoading from '@fuse/core/FuseLoading/FuseLoading';
import {authRoles} from 'app/auth';

const SuscriptionPackagesPage = lazy(() => import('./SuscriptionPackagesPage'));

const SubscriptionPackagesConfig = {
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
	auth: authRoles.user.concat(['nocredits']),
	routes: [
		{
			path: 'subscription-packages',
			element: (
				<Suspense fallback={<FuseLoading />}>
					<SuscriptionPackagesPage />
				</Suspense>
			),
		},
	],
};

export default SubscriptionPackagesConfig;
