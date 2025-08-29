import {lazy, Suspense} from 'react';
import FuseLoading from '@fuse/core/FuseLoading/FuseLoading';
import {authRoles} from 'app/auth';

const StorePage = lazy(() => import('./Store'));
const StoreListing = lazy(() => import('./pages/StoreListing'));
const StoreView = lazy(() => import('./pages/StoreView'));

const StoreConfig = {
	settings: {
		layout: {
			config: {
				toolbar: {
					display: false,
				},
			},
		},
	},
	auth: authRoles.subscriber,
	routes: [
		{
			path: 'store/add-store',
			element: (
				<Suspense fallback={<FuseLoading />}>
					<StorePage />
				</Suspense>
			),
		},
		{
			path: 'store/store-list',
			element: (
				<Suspense fallback={<FuseLoading />}>
					<StoreListing />
				</Suspense>
			),
		},
		{
			path: 'store/store-view/:shopifyId/:storeId/:storeName',
			element: (
				<Suspense fallback={<FuseLoading />}>
					<StoreView />
				</Suspense>
			),
		},
	],
};

export default StoreConfig;
