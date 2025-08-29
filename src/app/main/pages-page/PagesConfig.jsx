import {lazy, Suspense} from 'react';
import i18next from 'i18next';
import en from './i18n/en';
import tr from './i18n/tr';
import ar from './i18n/ar';
import {authRoles} from 'app/auth';
import FuseLoading from '@fuse/core/FuseLoading/FuseLoading';

i18next.addResourceBundle('en', 'examplePage', en);
i18next.addResourceBundle('tr', 'examplePage', tr);
i18next.addResourceBundle('ar', 'examplePage', ar);

const Pages = lazy(() => import('./Pages'));

const PagesConfig = {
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
			path: 'pages',
			element: (
				<Suspense fallback={<FuseLoading />}>
					<Pages />
				</Suspense>
			),
		},
	],
};

export default PagesConfig;
