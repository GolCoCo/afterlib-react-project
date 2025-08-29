import {lazy, Suspense} from 'react';
import FuseLoading from '@fuse/core/FuseLoading/FuseLoading';
import {authRoles} from 'app/auth';

const PackagesScreensPage = lazy(() => import('./PackagesScreensPage'));

const PackagesScreensConfig = {
	settings: {
		layout: {
			config: {
				navbar: {
					display: true,
				},
				toolbar: {
					display: true,
				},
				footer: {
					display: true,
				},
				leftSidePanel: {
					display: true,
				},
				rightSidePanel: {
					display: false,
				},
			},
		},
	},
	auth: authRoles.admin,
	routes: [
		{
			path: 'packages-screens',
			element: (
				<Suspense fallback={<FuseLoading />}>
					<PackagesScreensPage />
				</Suspense>
			),
		},
	],
};

export default PackagesScreensConfig;
