import {createApi} from '@reduxjs/toolkit/query/react';
import customFetchBaseQuery from 'app/store/customFetchBaseQuery';

export const ToturialAPI = createApi({
	reducerPath: 'ToturialAPI',
	baseQuery: customFetchBaseQuery,
	endpoints: (builder) => ({
		// takeTour: builder.mutation({
		//   query: () => {
		//     return {
		//       url: "/show_tutorial",
		//       method: "POST",
		//       body: {
		//         showTutorial: true,
		//       },
		//     };
		//   },
		// }),
	}),
});

export const {} = ToturialAPI;

export default ToturialAPI;
