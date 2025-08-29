import {createApi} from '@reduxjs/toolkit/query/react';
import customFetchBaseQuery from 'app/store/customFetchBaseQuery';

export const hiddenPageAPI = createApi({
	reducerPath: 'hiddenPageAPI',
	baseQuery: customFetchBaseQuery,
	endpoints: (builder) => ({
		getHiddenInfo: builder.mutation({
			query: () => {
				return {
					url: `/user/hidden_info`,
					method: 'GET',
				};
			},
			transformResponse: (res) => res.data,
		}),
	}),
});

export const {useGetHiddenInfoMutation} = hiddenPageAPI;
export default hiddenPageAPI;
