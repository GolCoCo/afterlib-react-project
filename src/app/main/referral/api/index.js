import {createApi} from '@reduxjs/toolkit/query/react';
import customFetchBaseQuery from 'app/store/customFetchBaseQuery';

export const referralAPI = createApi({
	reducerPath: 'referralPackageAPI',
	baseQuery: customFetchBaseQuery,
	endpoints: (builder) => ({
		getStatisticsInfo: builder.query({
			query: () => ({
				url: '/partner/statistics',
				method: 'GET',
			}),
			transformResponse: (response, meta, args) => response.data.statistics,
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

export const {useGetStatisticsInfoQuery, useSubscribePackageMutation} = referralAPI;
