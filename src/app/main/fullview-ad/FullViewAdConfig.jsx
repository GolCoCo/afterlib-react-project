import {lazy, Suspense} from 'react';
import {authRoles} from 'app/auth';
import FuseLoading from '@fuse/core/FuseLoading/FuseLoading';

const FullViewAd = lazy(() => import('./FullViewAd'));

const FullViewAdConfig = {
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
	auth: authRoles.subscriber.concat(authRoles.teamMember).concat(authRoles.nocredits),
	routes: [
		{
			path: 'fullviewAd',
			element: (
				<Suspense fallback={<FuseLoading />}>
					<FullViewAd />
				</Suspense>
			),
		},
	],
};

export default FullViewAdConfig;
