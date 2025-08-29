export const adminActivityLogsEndPoints = (builder) => ({
	getAdminActivityLogs: builder.query({
		query: (body) => ({
			method: 'POST',
			url: '/admin/admin_activity_logs',
			body,
		}),
		providesTags: ['get-adminAcitivtyLogs'],
		transformResponse: (res) => res.data,
	}),
	deleteAdminActivityLog: builder.mutation({
		query: (body) => ({
			method: 'DELETE',
			url: `/admin/admin_activity_log/${body.id}`,
		}),
		transformErrorResponse: (err) => err.data,
		invalidatesTags: ['get-adminAcitivtyLogs'],
	}),
});
