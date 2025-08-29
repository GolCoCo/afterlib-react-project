import {lazy, Suspense} from 'react';
import {authRoles} from 'app/auth';
import FuseLoading from '@fuse/core/FuseLoading/FuseLoading';

const SharableAd = lazy(() => import('./SharableAd'));

const SharableAdConfig = {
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
	auth: null,
	routes: [
		{
			path: 'sharableAd',
			element: (
				<Suspense fallback={<FuseLoading />}>
					<SharableAd />
				</Suspense>
			),
		},
	],
};

export default SharableAdConfig;
