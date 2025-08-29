import {lazy, Suspense} from 'react';
import FuseLoading from '@fuse/core/FuseLoading/FuseLoading';

import i18next from 'i18next';
import en from './i18n/en';
import tr from './i18n/tr';
import ar from './i18n/ar';
import {authRoles} from 'app/auth';

const HiddenPage = lazy(() => import('./HiddenPage'));

i18next.addResourceBundle('en', 'examplePage', en);
i18next.addResourceBundle('tr', 'examplePage', tr);
i18next.addResourceBundle('ar', 'examplePage', ar);

const HiddenPageConfig = {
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
			path: 'hiddenPage',
			element: (
				<Suspense fallback={<FuseLoading />}>
					<HiddenPage />
				</Suspense>
			),
		},
	],
};

export default HiddenPageConfig;
