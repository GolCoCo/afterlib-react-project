import {createApi} from '@reduxjs/toolkit/query/react';
import customFetchBaseQuery from 'app/store/customFetchBaseQuery';

export const subscriptionAPI = createApi({
	reducerPath: 'subscriptionPackageAPI',
	baseQuery: customFetchBaseQuery,
	endpoints: (builder) => ({
		getSession: builder.mutation({
			query: () => ({
				url: '/payment_session_check',
				method: 'GET',
			}),
			transformResponse: (response, meta, args) => response.data?.newRoot,
			transformErrorResponse: (response, meta, args) => response.data,
		}),
		subscribePackage: builder.mutation({
			query: (data) => ({
				url: '/payment_session',
				method: 'POST',
				body: data,
			}),
			transformResponse: (response, meta, args) => response.data,
			transformErrorResponse: (response, meta, args) => response.data,
		}),
	}),
});

export const {useGetSessionMutation, useSubscribePackageMutation} = subscriptionAPI;
