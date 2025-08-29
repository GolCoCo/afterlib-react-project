import {createApi} from '@reduxjs/toolkit/query/react';
import customFetchBaseQuery from 'app/store/customFetchBaseQuery';
import {toQueryString} from 'app/utils/index';

export const presetsApi = createApi({
	reducerPath: 'presetsApi',
	baseQuery: customFetchBaseQuery,
	keepUnusedDataFor: 1,
	endpoints: (builder) => ({
		getMyPresets: builder.mutation({
			query: (payload) => ({
				url: '/preset_list',
				method: 'POST',
				body: payload,
			}),
			keepUnusedDataFor: 1,
			transformResponse: (res) => res?.data,
		}),
		createPreset: builder.mutation({
			query: (payload) => ({
				url: '/preset',
				method: 'POST',
				body: payload,
			}),
			transformResponse: (res) => res?.data,
		}),
		updatePreset: builder.mutation({
			query: (payload) => ({
				url: `/preset/${encodeURIComponent(payload.id)}`,
				method: 'PUT',
				body: {
					presetName: payload.presetName,
					setting: payload.setting,
				},
			}),
			transformResponse: (res) => res?.data,
		}),
		deletePreset: builder.mutation({
			query: (payload) => ({
				url: `/preset/${payload.id}`,
				method: 'DELETE',
			}),
		}),
	}),
});

export const {useGetMyPresetsMutation, useDeletePresetMutation, useUpdatePresetMutation, useCreatePresetMutation} = presetsApi;
export default presetsApi;
