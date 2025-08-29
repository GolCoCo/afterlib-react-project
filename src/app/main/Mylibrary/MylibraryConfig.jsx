import {lazy, Suspense} from 'react';
import FuseLoading from '@fuse/core/FuseLoading/FuseLoading';

import i18next from 'i18next';
import en from './i18n/en';
import tr from './i18n/tr';
import ar from './i18n/ar';
import {authRoles} from 'app/auth';
import DeleteDialog from 'app/shared-components/collectionPageComponents/DeleteDialog';
import DeleteToast from 'app/shared-components/collectionPageComponents/DeleteToast';
import SuccessToast from 'app/shared-components/collectionPageComponents/SuccessToast';
import TeamToast from 'app/shared-components/collectionPageComponents/TeamToast';
import CollectionNew from 'app/shared-components/collectionPageComponents/CollectionNew';

const MylibraryPage = lazy(() => import('./MylibraryPage'));

i18next.addResourceBundle('en', 'examplePage', en);
i18next.addResourceBundle('tr', 'examplePage', tr);
i18next.addResourceBundle('ar', 'examplePage', ar);

const MylibraryConfig = {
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
			path: 'mylibrary',
			element: (
				<Suspense fallback={<FuseLoading />}>
					<MylibraryPage />
					<CollectionNew />
					<DeleteDialog />
					<DeleteToast />
					<SuccessToast />
					<TeamToast />
				</Suspense>
			),
		},
	],
};

export default MylibraryConfig;
