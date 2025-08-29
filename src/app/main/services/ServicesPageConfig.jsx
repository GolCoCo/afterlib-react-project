import {lazy, Suspense} from 'react';
import FuseLoading from '@fuse/core/FuseLoading/FuseLoading';
import {authRoles} from 'app/auth';

const ServicesPage = lazy(() => import('./ServicesPage'));

const ServicesPageConfig = {
	settings: {
		layout: {
			config: {
				toolbar: {
					display: false,
				},
			},
		},
	},
	auth: authRoles.subscriber.concat(authRoles.teamMember).concat(authRoles.nocredits),
	routes: [
		{
			path: 'services',
			element: (
				<Suspense fallback={<FuseLoading />}>
					<ServicesPage />
				</Suspense>
			),
		},
	],
};

export default ServicesPageConfig;
