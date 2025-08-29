import {createApi} from '@reduxjs/toolkit/query/react';
import customFetchBaseQuery from 'app/store/customFetchBaseQuery';

export const adsAPI = createApi({
	reducerPath: 'adsAPI',
	tagTypes: ['get-ads'],
	baseQuery: customFetchBaseQuery,
	endpoints: (builder) => ({
		getAds: builder.query({
			query: (filters) => {
				let newFilter = {...filters};
				if (newFilter.hasOwnProperty('audienceReach') && newFilter.audienceReach.length > 0) {
					newFilter.audienceReach = [newFilter.audienceReach[0] + '', newFilter.audienceReach[1] + ''];
				}
				if (newFilter.rowsPerPage < 0) newFilter.rowsPerPage = 20;
				newFilter.EUOnly = newFilter.european_targeted;
				delete newFilter.european_targeted;

				return {
					url: `/ads`,
					method: 'POST',
					body: newFilter,
				};
			},
			keepUnusedDataFor: 1,
			transformResponse: (res) => res?.data,
		}),
		fetchAds: builder.mutation({
			query: (filters) => {
				let newFilter = {...filters};
				if (newFilter.rowsPerPage < 0) newFilter.rowsPerPage = 20;
				newFilter.EUOnly = newFilter.european_targeted;
				delete newFilter.european_targeted;

				return {
					url: `/ads`,
					method: 'POST',
					body: newFilter,
				};
			},
			keepUnusedDataFor: 1,
			transformResponse: (res) => res?.data,
		}),
		getMovAds: builder.query({
			query: (filter) => {
				return {
					url: `/mov_ads`,
					method: 'POST',
					body: filter,
				};
			},
		}),
		removePageAdsApi: builder.mutation({
			query: (page_ID) => ({
				url: '/pages/delete',
				method: 'DELETE',
				body: {
					page_ID: Number(page_ID),
				},
			}),
		}),
		getTechnologies: builder.query({
			query: () => ({
				url: '/technology',
				method: 'GET',
			}),
			transformResponse: (res) => res.data?.tech,
		}),
		favAdsApi: builder.mutation({
			query: (payload) => ({
				url: '/user/favorites/ads',
				method: payload.saveAd ? 'POST' : 'DELETE',
				body: {
					adId: payload.adId,
				},
			}),
			transformErrorResponse: (err) => err.data,
		}),
		favAdsCountApi: builder.mutation({
			query: (payload) => ({
				url: '/user/favorites/ads',
				method: 'GET',
			}),
			transformErrorResponse: (err) => err.data,
		}),
		favAdsToAdminApi: builder.mutation({
			query: (payload) => ({
				url: '/user/favorites/adsToAdmin',
				method: 'POST',
				body: {
					adIds: payload.adIds,
				},
			}),
			transformErrorResponse: (err) => err.data,
		}),
		favPageApi: builder.mutation({
			query: (payload) => ({
				url: '/user/favorites/pages',
				method: payload.savePage ? 'POST' : 'DELETE',
				body: {
					pageId: payload.page_ID,
				},
			}),
			transformErrorResponse: (err) => err.data,
		}),
		hideAdsApi: builder.mutation({
			query: (payload) => ({
				url: '/user/hide/ads',
				method: payload.hideAd ? 'POST' : 'DELETE',
				body: {
					adId: payload.adId,
				},
			}),
		}),
		hidePageAdsApi: builder.mutation({
			query: (payload) => ({
				url: '/user/hide/pages',
				method: payload.hidePageAd ? 'POST' : 'DELETE',
				body: {
					pageId: payload.page_ID,
				},
			}),
		}),
		getShortcutsType: builder.query({
			query: () => ({
				url: '/user/get_shortcuts',
				method: 'GET',
			}),
		}),
		getAdsShortcuts: builder.query({
			query: () => ({
				url: '/user/meta_shortcuts',
				method: 'GET',
			}),
		}),
		updateAdsShortcuts: builder.mutation({
			query: (payload) => ({
				url: '/user/update_meta_shortcuts',
				method: 'POST',
				body: {
					meta_ad_filter_items: payload.meta_ad_filter_items,
				},
			}),
		}),
		getWelcomeValue: builder.query({
			query: () => {
				return {
					url: '/show_welcome',
					method: 'GET',
				};
			},
			transformResponse: (res) => res.data?.showWelcome,
		}),
		setWelcomeValue: builder.mutation({
			query: (welcomeValue) => {
				return {
					url: '/show_welcome',
					method: 'POST',
					body: {
						showWelcome: welcomeValue,
					},
				};
			},
		}),
		getPresets: builder.query({
			query: () => ({
				url: '/user/meta_ad_presets',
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
		adminRemovePageAndAds: builder.mutation({
			query: (page_ID) => ({
				url: '/admin/removePageAndAds',
				method: 'POST',
				body: {
					page_ID: page_ID,
				},
			}),
		}),
		adminCancelRemovePageAndAds: builder.mutation({
			query: (page_ID) => ({
				url: '/admin/cancelRemovePageAndAds',
				method: 'POST',
				body: {
					page_ID: page_ID,
				},
			}),
		}),
		adminBanWebsite: builder.mutation({
			query: (payload) => ({
				url: '/admin/ban_website',
				method: 'POST',
				body: {
					banWebsiteUrl: payload.site_domain,
					siteStatus: payload.site_status,
				},
			}),
		}),
		adminUpdateCategory: builder.mutation({
			query: (payload) => ({
				url: '/admin/update_ad_category',
				method: 'POST',
				body: {
					adCollationID: payload.adCollationID,
					category: payload.category,
					applyAll: payload.applyAll,
				},
			}),
		}),
		adminCancelBlockAd: builder.mutation({
			query: (payload) => ({
				url: '/admin/cancel_block_ad',
				method: 'POST',
				body: {
					adId: payload.adId,
				},
			}),
		}),
		adminBlockAd: builder.mutation({
			query: (payload) => ({
				url: '/admin/block_ad',
				method: 'POST',
				body: {
					adId: payload.adId,
				},
			}),
		}),
		saveAdCollection: builder.mutation({
			query: (payload) => ({
				url: '/collection/ad',
				method: 'POST',
				body: {
					adId: payload.adId,
					collectionIds: payload.collectionIds,
				},
			}),
		}),
	}),
});

export const {
	useGetAdsQuery,
	useFetchAdsMutation,
	useGetMovAdsQuery,
	useRemovePageAdsApiMutation,
	useFavAdsApiMutation,
	useFavPageApiMutation,
	useHideAdsApiMutation,
	useHidePageAdsApiMutation,
	useGetTechnologiesQuery,
	useGetShortcutsTypeQuery,
	useGetAdsShortcutsQuery,
	useUpdateAdsShortcutsMutation,
	useGetWelcomeValueQuery,
	useSetWelcomeValueMutation,
	useGetPresetsQuery,
	useUpdatePresetsMutation,
	useAdminRemovePageAndAdsMutation,
	useAdminCancelRemovePageAndAdsMutation,
	useAdminBanWebsiteMutation,
	useAdminUpdateCategoryMutation,
	useAdminCancelBlockAdMutation,
	useAdminBlockAdMutation,
	useFavAdsToAdminApiMutation,
	useFavAdsCountApiMutation,
	useSaveAdCollectionMutation,
} = adsAPI;
