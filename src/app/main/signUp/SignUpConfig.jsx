import {lazy, Suspense} from 'react';
import FuseLoading from '@fuse/core/FuseLoading/FuseLoading';
import SignUpPage from './SignUpPage';
import authRoles from '../../auth/authRoles';

const RegisterConfig = {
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
			path: 'signUp',
			element: (
				<Suspense fallback={<FuseLoading />}>
					<SignUpPage />
				</Suspense>
			),
		},
	],
};

export default RegisterConfig;
