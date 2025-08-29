import {createApi} from '@reduxjs/toolkit/query/react';
import customFetchBaseQuery from 'app/store/customFetchBaseQuery';
import {collectionEndpoints} from './collectionEndpoints';
import {adsEndpoints} from './adsEndpoints';
import {pagesEndpoints} from './pagesEndpoints';

export const collectionsAPI = createApi({
	reducerPath: 'collectionsAPI',
	tagTypes: ['get_collections'],
	baseQuery: customFetchBaseQuery,
	endpoints: (builder) => ({
		...collectionEndpoints(builder),
		...adsEndpoints(builder),
		...pagesEndpoints(builder),
	}),
});

export const {
	// collection
	useFetchCollectionAdsMutation,
	useGetCollectionPagesQuery,
	useCreateCollectionMutation,
	useGetCollectionQuery,
	useDeleteCollectionMutation,
	useChangeCollectionMutation,
	useAddCollectionLinksMutation,
	useDeleteCollectionLinksMutation,
	useValidCollectionLinksMutation,

	// page
	useUpdatePageShortcutsMutation,
	useGetShortcutsTypeQuery,
	useGetPagesQuery,
	useGetAdsByPageMutation,

	// ads
	useUpdateAdsShortcutsMutation,
	useAdsGetShortcutsTypeQuery,
	useGetAdsShortcutsQuery,
	useGetPresetsQuery,
} = collectionsAPI;

export default collectionsAPI;
