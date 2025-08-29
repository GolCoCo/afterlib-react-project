import {lazy, Suspense} from 'react';
import FuseLoading from '@fuse/core/FuseLoading/FuseLoading';
import {authRoles} from 'app/auth';

const TutorialPage = lazy(() => import('./TutorialPage'));

const TutorialConfig = {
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
			path: 'tutorials',
			element: (
				<Suspense fallback={<FuseLoading />}>
					<TutorialPage />
				</Suspense>
			),
		},
	],
};

export default TutorialConfig;
