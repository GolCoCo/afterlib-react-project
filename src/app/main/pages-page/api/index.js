import {createApi} from '@reduxjs/toolkit/query/react';
import customFetchBaseQuery from 'app/store/customFetchBaseQuery';
import {toQueryString} from 'app/utils/index';

export const pagesAPI = createApi({
	reducerPath: 'pagesAPI',
	baseQuery: customFetchBaseQuery,
	keepUnusedDataFor: 1,
	endpoints: (builder) => ({
		getPages: builder.query({
			query: (filters) => {
				if (filters && filters.sortBy && filters.sortBy === 'audienceReach') {
					filters = {...filters, sortBy: 'audience_reach'};
				}
				return {
					url: '/pages',
					method: 'POST',
					body: filters,
				};
			},
			keepUnusedDataFor: 1,
			transformResponse: (res) => res?.data,
		}),
		getAdsByPage: builder.mutation({
			query: (payload) => ({
				url: '/top_ads_from_page',
				method: 'POST',
				body: payload,
			}),
			transformResponse: (res) => res.data,
		}),
		favPageApi: builder.mutation({
			query: (payload) => ({
				url: '/user/favorites/pages',
				method: payload.savePage ? 'POST' : 'DELETE',
				body: {
					pageId: payload.pageId,
				},
			}),
			transformErrorResponse: (err) => err.data,
		}),
		hidePageApi: builder.mutation({
			query: (payload) => ({
				url: '/user/hide/pages',
				method: payload.hidePage ? 'POST' : 'DELETE',
				body: {
					pageId: payload.pageId,
				},
			}),
		}),
		getShortcutsType: builder.query({
			query: () => ({
				url: '/user/get_shortcuts',
				method: 'GET',
			}),
		}),
		getPageShortcuts: builder.query({
			query: () => ({
				url: '/user/meta_page_shortcuts',
				method: 'GET',
			}),
		}),
		updatePageShortcuts: builder.mutation({
			query: (payload) => ({
				url: '/user/update_meta_page_shortcuts',
				method: 'POST',
				body: {
					meta_page_filter_items: payload.meta_page_filter_items,
				},
			}),
		}),
		getPresets: builder.query({
			query: () => ({
				url: '/user/meta_page_presets',
				method: 'GET',
			}),
			keepUnusedDataFor: 1,
			transformResponse: (res) => res?.data?.users,
		}),
		updatePresets: builder.mutation({
			query: (payload) => ({
				url: '/preset',
				method: 'POST',
				body: {
					setting: payload.setting,
					presetName: payload.presetName,
					isPagePreset: payload.isPagePreset,
					isGeneralRecomm: payload.isGeneralRecomm,
				},
			}),
		}),
		getPagesHistory: builder.mutation({
			query: (payload) => ({
				url: '/pages/history',
				method: 'POST',
				body: {
					pageId: payload.pageId,
					dt_start: payload.dt_start,
					dt_end: payload.dt_end,
				},
			}),
		}),
		savePageCollection: builder.mutation({
			query: (payload) => ({
				url: '/collection/page',
				method: 'POST',
				body: {
					pageId: payload.pageId,
					collectionIds: payload.collectionIds,
				},
			}),
		}),
	}),
});

export const {
	useGetPagesQuery,
	useGetAdsByPageMutation,
	useFavPageApiMutation,
	useHidePageApiMutation,
	useGetShortcutsTypeQuery,
	useGetPageShortcutsQuery,
	useUpdatePageShortcutsMutation,
	useGetPresetsQuery,
	useUpdatePresetsMutation,
	useGetPagesHistoryMutation,
	useSavePageCollectionMutation,
} = pagesAPI;
export default pagesAPI;
