import {lazy, Suspense} from 'react';
import FuseLoading from '@fuse/core/FuseLoading/FuseLoading';
import {authRoles} from 'app/auth';

const ReferralPage = lazy(() => import('./ReferralPage'));

const ReferralConfig = {
	settings: {
		layout: {
			config: {
				toolbar: {
					display: false,
				},
			},
		},
	},
	auth: authRoles.subscriber.concat(authRoles.nocredits),
	routes: [
		{
			path: 'ref',
			element: (
				<Suspense fallback={<FuseLoading />}>
					<ReferralPage />
				</Suspense>
			),
		},
	],
};

export default ReferralConfig;
