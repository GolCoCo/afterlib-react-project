export const notificationsEndPoints = (builder) => ({
	getNotifications: builder.query({
		query: (body) => ({
			method: 'POST',
			url: '/admin/app_notifications',
			body,
		}),
		providesTags: ['get-notifications'],
		transformResponse: (res) => res.data,
		invalidatesTags: ['get-adminAcitivtyLogs'],
	}),
	addNotification: builder.mutation({
		query: (body) => ({
			method: 'POST',
			url: `/admin/notification`,
			body: {
				type: body.type,
				title: body.title,
				message: body.message,
			},
		}),
		transformErrorResponse: (err) => err.data,
		invalidatesTags: ['get-adminAcitivtyLogs'],
	}),
	editNotification: builder.mutation({
		query: (body) => ({
			method: 'POST',
			url: `/admin/notification/${body.id}/edit`,
			body: {
				type: body.type,
				title: body.title,
				message: body.message,
				status: body.status,
			},
		}),
		transformErrorResponse: (err) => err.data,
		invalidatesTags: ['get-adminAcitivtyLogs'],
	}),
	deleteNotification: builder.mutation({
		query: (body) => ({
			method: 'DELETE',
			url: `/admin/notification/${body.id}`,
		}),
		transformErrorResponse: (err) => err.data,
		invalidatesTags: ['get-notifications', 'get-adminAcitivtyLogs'],
	}),
	finishNotification: builder.mutation({
		query: (id) => ({
			method: 'POST',
			url: `/admin/notification/${id}/finish`,
		}),
		invalidatesTags: ['get-notifications', 'get-adminAcitivtyLogs'],
	}),
});
