export const keywordsEndpoints = (builder) => ({
	getKeywords: builder.query({
		query: (body) => ({
			method: 'POST',
			url: '/admin/get_collection_keywords',
			body: body,
		}),
		providesTags: ['get-keywords'],
		transformResponse: (res) => res.data,
		invalidatesTags: ['get-adminAcitivtyLogs'],
	}),
	updateKeyword: builder.mutation({
		query: (body) => ({
			method: 'POST',
			url: `/admin/collection_keywords/update`,
			body: {
				keywordId: body.id,
				keywCountry: body.keyw_country,
				searchTerm: body.search_term,
			},
		}),
		transformErrorResponse: (err) => err.data,
		invalidatesTags: ['get-keywords', 'get-adminAcitivtyLogs'],
	}),
	deleteKeyword: builder.mutation({
		query: (id) => ({
			method: 'DELETE',
			url: `/admin/collection_keywords/${id}`,
		}),
		transformErrorResponse: (err) => err.data,
		invalidatesTags: ['get-keywords', 'get-adminAcitivtyLogs'],
	}),
	createNewKeyword: builder.mutation({
		query: (body) => ({
			method: 'POST',
			url: `/admin/collection_keywords`,
			body: body,
		}),
		transformErrorResponse: (err) => err.data,
		invalidatesTags: ['get-keywords', 'get-adminAcitivtyLogs'],
	}),
});
