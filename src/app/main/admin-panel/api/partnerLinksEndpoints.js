export const partnerLinksEndpoints = (builder) => ({
	getPartnerLinks: builder.query({
		query: ({linkFilter, page, pageSize, sortOrder}) => {
			let url = `/links?pageSize=${pageSize}&page=${page}&sortOrder=${sortOrder}`;
			if (linkFilter) {
				url += `&linkFilter=${encodeURIComponent(linkFilter)}`;
			}

			return {
				method: 'GET',
				url,
			};
		},
		providesTags: ['get-partnerlinks'],
		transformResponse: (res) => res.data,
		invalidatesTags: ['get-adminAcitivtyLogs'],
	}),
	changePartnerLink: builder.mutation({
		query: ({id, link, commissionRate, promoCode, autoAddPromotion}) => ({
			method: 'PATCH',
			url: `/links/${id}`,
			body: {
				link,
				commissionRate,
				promoCode,
				autoAddPromotion,
			},
		}),
		transformErrorResponse: (err) => err.data,
		invalidatesTags: ['get-partnerlinks', 'get-users', 'get-adminAcitivtyLogs'],
	}),
	addCustomLink: builder.mutation({
		query: ({partner_ID, link, commissionRate, promoCode, autoAddPromotion}) => ({
			method: 'POST',
			url: `/links`,
			body: {
				partner_ID,
				link,
				clicks: 0,
				clicks_unique: 0,
				commissionRate,
				promoCode,
				autoAddPromotion,
			},
		}),
		transformErrorResponse: (err) => err.data,
		invalidatesTags: ['get-partnerlinks', 'get-users', 'get-adminAcitivtyLogs'],
	}),
	deleteLink: builder.mutation({
		query: (id) => ({
			method: 'DELETE',
			url: `/links/${id}`,
		}),
		transformErrorResponse: (err) => err.data,
		invalidatesTags: ['get-partnerlinks', 'get-users', 'get-adminAcitivtyLogs'],
	}),
	// createNewKeyword: builder.mutation({
	//   query: (body) => ({
	//     method: "POST",
	//     url: `/admin/collection_keywords`,
	//     body: body,
	//   }),
	//   transformErrorResponse: (err) => err.data,
	//   invalidatesTags: ["get-keywords"],
	// }),
});
