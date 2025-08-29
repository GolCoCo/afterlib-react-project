export const adPagesEndpoints = (builder) => ({
	getAdPages: builder.query({
		query: (body) => ({
			method: 'POST',
			url: '/admin/get_ad_pages',
			body: body,
		}),
		transformResponse: (res) => res.data,
		providesTags: ['get-adPages'],
		invalidatesTags: ['get-adminAcitivtyLogs'],
	}),
	getAdsByPage: builder.mutation({
		query: (payload) => ({
			url: '/top_ads_from_page',
			method: 'POST',
			body: payload,
		}),
		transformResponse: (res) => res.data,
		invalidatesTags: ['get-adminAcitivtyLogs'],
	}),
	toggleBlockAdPage: builder.mutation({
		query: (payload) => ({
			url: '/admin/toggle_block_ad_page',
			method: 'POST',
			body: payload,
		}),
		invalidatesTags: ['get-adPages', 'get-adminAcitivtyLogs'],
	}),
	updateAdPage: builder.mutation({
		query: (payload) => ({
			url: '/admin/update_ad_page',
			method: 'POST',
			body: payload,
		}),
		invalidatesTags: ['get-adPages', 'get-adminAcitivtyLogs'],
	}),
});
