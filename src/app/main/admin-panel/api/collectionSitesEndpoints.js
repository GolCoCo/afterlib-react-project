export const collectionSitesEndpoints = (builder) => ({
	getCollections: builder.query({
		query: (body) => ({
			method: 'POST',
			url: '/admin/get_collection_sites',
			body: body,
		}),
		transformResponse: (res) => res.data,
		providesTags: ['get-collection'],
		invalidatesTags: ['get-adminAcitivtyLogs'],
	}),
	createNewSite: builder.mutation({
		query: (body) => ({
			method: 'POST',
			url: '/admin/collection_sites',
			body: body,
		}),
		transformResponse: (res) => res.data,
		invalidatesTags: ['get-collection', 'get-adminAcitivtyLogs'],
	}),
	updateSite: builder.mutation({
		query: (body) => ({
			method: 'PUT',
			url: `/admin/collection_sites/${body.id}/edit`,
			body: {
				status: body.status,
				technologies: body.technologies,
				shopifyTheme: body.shopifyTheme,
			},
		}),
		invalidatesTags: ['get-collection', 'get-adminAcitivtyLogs'],
	}),
	deleteSite: builder.mutation({
		query: (body) => ({
			method: 'DELETE',
			url: `/admin/collection_sites/${body.id}`,
		}),
		transformResponse: (res) => res.data,
		invalidatesTags: ['get-collection', 'get-adminAcitivtyLogs'],
	}),
});
