import {lazy, Suspense} from 'react';
import FuseLoading from '@fuse/core/FuseLoading/FuseLoading';
import {authRoles} from 'app/auth';
import Keywords from './pages/Keywords';
import Notifications from './pages/Notifications';

const Users = lazy(() => import('./pages/Users'));
const Collections = lazy(() => import('./pages/Collections'));
const PartnerLinks = lazy(() => import('./pages/PartnerLinks'));
const AdminActivityLogs = lazy(() => import('./pages/AdminActivityLogs'));
const AdPages = lazy(() => import('./pages/AdPages'));

const AdminPanelConfig = {
	settings: {
		layout: {
			config: {},
		},
	},
	auth: authRoles.admin,
	routes: [
		{
			path: 'admin-panel/users',
			element: (
				<Suspense fallback={<FuseLoading />}>
					<Users />
				</Suspense>
			),
		},
		{
			path: 'admin-panel/adPages',
			element: (
				<Suspense fallback={<FuseLoading />}>
					<AdPages />
				</Suspense>
			),
		},
		{
			path: 'admin-panel/collections',
			element: (
				<Suspense fallback={<FuseLoading />}>
					<Collections />
				</Suspense>
			),
		},
		{
			path: 'admin-panel/keywords',
			element: (
				<Suspense fallback={<FuseLoading />}>
					<Keywords />
				</Suspense>
			),
		},
		{
			path: 'admin-panel/notifications',
			element: (
				<Suspense fallback={<FuseLoading />}>
					<Notifications />
				</Suspense>
			),
		},
		{
			path: 'admin-panel/partnerlinks',
			element: (
				<Suspense fallback={<FuseLoading />}>
					<PartnerLinks />
				</Suspense>
			),
		},
		{
			path: 'admin-panel/adminActivityLogs',
			element: (
				<Suspense fallback={<FuseLoading />}>
					<AdminActivityLogs />
				</Suspense>
			),
		},
	],
};

export default AdminPanelConfig;
