import {createApi} from '@reduxjs/toolkit/query/react';
import customFetchBaseQuery from 'app/store/customFetchBaseQuery';

export const tabAPI = createApi({
	reducerPath: 'tabAPI',
	tagTypes: ['get-tabs'],
	baseQuery: customFetchBaseQuery,
	endpoints: (builder) => ({
		getUserTabs: builder.mutation({
			query: () => {
				return {
					url: `/user/get_user_tabs`,
					method: 'GET',
				};
			},
			transformResponse: (res) => res.data.tabs,
		}),

		updateUserTab: builder.mutation({
			query: (body) => ({
				url: '/user/update_user_tab',
				method: 'POST',
				body: body,
			}),
		}),
		addUserTab: builder.mutation({
			query: (body) => ({
				url: '/user/add_user_tab',
				method: 'POST',
				body: body,
			}),
		}),
		deleteUserTab: builder.mutation({
			query: (body) => ({
				url: '/user/delete_user_tab',
				method: 'DELETE',
				body: body,
			}),
		}),
		putUserTab: builder.mutation({
			query: (body) => ({
				url: '/user/internal_tabs',
				method: 'PUT',
				body: body,
			}),
		}),
	}),
});

export const {useGetUserTabsMutation, useUpdateUserTabMutation, useAddUserTabMutation, useDeleteUserTabMutation,usePutUserTabMutation} = tabAPI;
