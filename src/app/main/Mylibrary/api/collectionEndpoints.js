export const collectionEndpoints = (builder) => ({
	fetchCollectionAds: builder.mutation({
		query: (filters) => {
			let newFilter = {...filters};
			if (newFilter.rowsPerPage < 0) newFilter.rowsPerPage = 20;
			newFilter.EUOnly = newFilter.european_targeted;
			delete newFilter.european_targeted;
			return {
				url: `collection/ads`,
				method: 'POST',
				body: newFilter,
			};
		},
		keepUnusedDataFor: 1,
		transformResponse: (res) => res?.data,
	}),
	getCollectionPages: builder.query({
		query: (filters) => {
			if (filters && filters.sortBy && filters.sortBy === 'audienceReach') {
				filters = {...filters, sortBy: 'audience_reach'};
			}
			return {
				url: 'collection/pages',
				method: 'POST',
				body: filters,
			};
		},
		keepUnusedDataFor: 1,
		transformResponse: (res) => res?.data,
	}),
	createCollection: builder.mutation({
		query: (body) => {
			return {
				url: `/collection`,
				method: 'POST',
				body: body,
			};
		},
		transformResponse: (res) => res.data,

		invalidatesTags: ['get_collections'],
	}),
	getCollection: builder.query({
		query: () => {
			return {
				url: `/collection`,
				method: 'GET',
			};
		},
		transformResponse: (res) => res.result,
		providesTags: ['get_collections'],
	}),
	deleteCollection: builder.mutation({
		query: (collectionId) => {
			return {
				url: `collection`,
				method: 'DELETE',
				body: {
					collectionId,
				},
			};
		},
		invalidatesTags: ['get_collections'],
	}),
	changeCollection: builder.mutation({
		query: (body) => {
			return {
				url: `collection`,
				method: 'PUT',
				body: {
					id: body.id,
					title: body.title,
					isPublished: body.isPublished,
				},
			};
		},
		invalidatesTags: ['get_collections'],
	}),
	addCollectionLinks: builder.mutation({
		query: (body) => {
			return {
				url: `collection/store`,
				method: 'POST',
				body: body,
			};
		},
		transformResponse: (res) => res,

		invalidatesTags: ['get_collections'],
	}),
	deleteCollectionLinks: builder.mutation({
		query: (body) => {
			return {
				url: `collection/store`,
				method: 'DELETE',
				body: body,
			};
		},
		transformResponse: (res) => res,

		invalidatesTags: ['get_collections'],
	}),
	validCollectionLinks: builder.mutation({
		query: (body) => {
			return {
				url: `collection/stores_info`,
				method: 'POST',
				body: body,
			};
		},
		transformResponse: (res) => res,

		invalidatesTags: ['get_collections'],
	}),
});
