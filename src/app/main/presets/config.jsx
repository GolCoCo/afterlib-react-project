import {lazy, Suspense} from 'react';
import {authRoles} from 'app/auth';
import FuseLoading from '@fuse/core/FuseLoading';

const PresetsPage = lazy(() => import('./index'));
const PresetsPageConfig = {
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
			path: 'presets',
			element: (
				<Suspense fallback={<FuseLoading />}>
					<PresetsPage />
				</Suspense>
			),
		},
	],
};

export default PresetsPageConfig;
