import {lazy, Suspense} from 'react';
import FuseLoading from '@fuse/core/FuseLoading/FuseLoading';
import {authRoles} from 'app/auth';

const RefLinkPage = lazy(() => import('./RefLinkPage'));

const RefLinkConfig = {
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
	auth: authRoles.onlyGuest,
	routes: [
		{
			path: 'ref/:name',
			element: (
				<Suspense fallback={<FuseLoading />}>
					<RefLinkPage />
				</Suspense>
			),
		},
	],
};

export default RefLinkConfig;
