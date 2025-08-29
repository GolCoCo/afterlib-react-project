import {createApi} from '@reduxjs/toolkit/query/react';
import customFetchBaseQuery from 'app/store/customFetchBaseQuery';
import moment from 'moment';

export const StoreAPI = createApi({
	reducerPath: 'StoreAPI',
	tagTypes: ['createStores'],
	baseQuery: customFetchBaseQuery,
	endpoints: (builder) => ({
		getStoreList: builder.query({
			query: ({page}) => ({
				url: '/stores_get',
				method: 'POST',
				body: {
					timezoneOffset: '1',
					orderByDir: 'ASC',
					orderBy: 'name',
					page: page,
					// searchText: "",
				},
			}),
			providesTags: ['createStores'],
		}),
		getStoreReport: builder.query({
			query: (props) => {
				return {
					url: '/stores_report',
					method: 'POST',
					body: {
						shopify_ID: props?.shopifyId,
						store_ID: props?.storeId,
						startUNIX: props.dateRange.startDate,
						endUNIX: props.dateRange.endDate,
						timezoneOffset: `${props.timezone}`,
					},
				};
			},
		}),
		addNewStore: builder.mutation({
			query: (storeDomain) => {
				return {
					url: '/store',
					method: 'POST',
					body: {
						store_domain: storeDomain,
					},
				};
			},
			invalidatesTags: ['createStores'],
		}),
	}),
});

export const {useGetStoreListQuery, useAddNewStoreMutation, useGetStoreReportQuery} = StoreAPI;

export default StoreAPI;
