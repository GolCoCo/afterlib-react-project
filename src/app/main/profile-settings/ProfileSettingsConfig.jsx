import {lazy, Suspense} from 'react';
import FuseLoading from '@fuse/core/FuseLoading/FuseLoading';
import authRoles from '../../auth/authRoles';

const ProfileSettingsPage = lazy(() => import('./ProfileSettingsPage'));
const ChangePasswordPage = lazy(() => import('./Change-password'));
const ResetPasswordPage = lazy(() => import('./Reset-password'));
const VarificationPage = lazy(() => import('./Varification-page'));
const ChangeEmailPage = lazy(() => import('./Change-email'));

const ProfileSettingsConfig = {
	settings: {},
	auth: authRoles.subscriber.concat(authRoles.teamMember).concat(authRoles.nocredits),
	routes: [
		{
			path: 'profile-settings',
			element: (
				<Suspense fallback={<FuseLoading />}>
					<ProfileSettingsPage />
				</Suspense>
			),
		},
		{
			path: 'profile-settings/change-password',
			element: (
				<Suspense fallback={<FuseLoading />}>
					<ChangePasswordPage />
				</Suspense>
			),
		},
		{
			path: 'profile-settings/reset-password',
			element: (
				<Suspense fallback={<FuseLoading />}>
					<ResetPasswordPage />
				</Suspense>
			),
		},
		{
			path: 'profile-settings/change-email',
			element: (
				<Suspense fallback={<FuseLoading />}>
					<ChangeEmailPage />
				</Suspense>
			),
		},
		{
			path: 'profile-settings/verify',
			element: (
				<Suspense fallback={<FuseLoading />}>
					<VarificationPage />
				</Suspense>
			),
		},
	],
};

export default ProfileSettingsConfig;
