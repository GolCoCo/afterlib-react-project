import {createApi} from '@reduxjs/toolkit/query/react';
import customFetchBaseQuery from 'app/store/customFetchBaseQuery';
import {method} from 'lodash';

export const homepageAPI = createApi({
	reducerPath: 'homepageAPI',
	tagTypes: ['homepageAPI'],
	baseQuery: customFetchBaseQuery,
	endpoints: (builder) => ({
		getPreviousSearchFilters: builder.mutation({
			query: () => ({
				url: '/filterHistory',
				method: 'GET',
			}),
			transformResponse: (res) => res?.data,
		}),
		getPopularCategories: builder.query({
			query: () => ({
				url: '/popular_categories',
				method: 'GET',
			}),
			transformResponse: (res) => res?.data,
		}),
		getScalingPages: builder.query({
			query: () => ({
				url: '/popular_page',
				method: 'GET',
			}),
			transformResponse: (res) => res?.data,
		}),
		getRecommendations: builder.mutation({
			query: (payload) => ({
				url: '/preset_list',
				method: 'POST',
				body: payload,
			}),
			transformResponse: (res) => res?.data,
		}),
	}),
});

export const {useGetPreviousSearchFiltersMutation, useGetPopularCategoriesQuery, useGetScalingPagesQuery, useGetRecommendationsMutation} =
	homepageAPI;
