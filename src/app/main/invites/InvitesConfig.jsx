import {lazy, Suspense} from 'react';
import FuseLoading from '@fuse/core/FuseLoading/FuseLoading';
import {authRoles} from 'app/auth';

const InvitesPage = lazy(() => import('./InvitesPage'));

const InvitesConfig = {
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
	auth: authRoles.onlyGuest,
	routes: [
		{
			path: 'invites/:token',
			element: (
				<Suspense fallback={<FuseLoading />}>
					<InvitesPage />
				</Suspense>
			),
		},
	],
};

export default InvitesConfig;
