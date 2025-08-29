import {createApi} from '@reduxjs/toolkit/query/react';
import customFetchBaseQuery from 'app/store/customFetchBaseQuery';

export const notificationAPI = createApi({
	reducerPath: 'notificationAPI',
	tagTypes: ['notifications'],
	baseQuery: customFetchBaseQuery,
	endpoints: (builder) => ({
		getNotifications: builder.mutation({
			query: (payload) => ({
				url: '/notifications',
				method: 'POST',
				body: {
					notificationType: payload.notificationType,
				},
			}),
			transformResponse: (res) => res?.data?.notifications,
		}),
	}),
});

export const {useGetNotificationsMutation} = notificationAPI;
