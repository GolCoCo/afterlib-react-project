export const userEndPoints = (builder) => ({
	getUsers: builder.query({
		query: (body) => ({
			url: '/admin/users',
			method: 'POST',
			body: body,
		}),
		transformResponse: (res) => res.data,
		providesTags: ['get-users'],
		invalidatesTags: ['get-adminAcitivtyLogs'],
	}),
	deleteUser: builder.mutation({
		query: (body) => ({
			url: `/admin/remove_user`,
			method: 'POST',
			body: {
				email: body.email,
			},
		}),
		transformResponse: (res) => res.data,
		invalidatesTags: ['get-users', 'get-adminAcitivtyLogs'],
	}),
	toggleUserActive: builder.mutation({
		query: (email) => ({
			url: `/admin/user/${encodeURIComponent(email)}/toggle-email`,
			method: 'PUT',
		}),
		invalidatesTags: ['get-users', 'get-adminAcitivtyLogs'],
	}),
	toggleUserBan: builder.mutation({
		query: (email) => ({
			url: `/admin/user/${encodeURIComponent(email)}/toggle-ban`,
			method: 'PUT',
		}),
		invalidatesTags: ['get-users', 'get-adminAcitivtyLogs'],
	}),
	toggleFreeAccessUser: builder.mutation({
		query: (email) => ({
			url: `/admin/user/${encodeURIComponent(email)}/toggle-freeaccess`,
			method: 'PUT',
		}),
		invalidatesTags: ['get-users', 'get-adminAcitivtyLogs'],
	}),
	toggleAdminUser: builder.mutation({
		query: (email) => ({
			url: `/admin/user/${encodeURIComponent(email)}/toggle-admin`,
			method: 'PUT',
		}),
		invalidatesTags: ['get-users', 'get-adminAcitivtyLogs'],
	}),
	createNewUser: builder.mutation({
		query: (body) => {
			return {
				url: `/admin/user`,
				method: 'POST',
				body: body,
			};
		},
		transformErrorResponse: (res) => res.data,
		invalidatesTags: ['get-users', 'get-adminAcitivtyLogs'],
	}),
	resetUserTrail: builder.mutation({
		query: (email) => {
			return {
				url: `/admin/user/${encodeURIComponent(email)}/reset-trial`,
				method: 'PUT',
			};
		},
		invalidatesTags: ['get-users', 'get-adminAcitivtyLogs'],
		transformErrorResponse: (res) => res.data,
	}),
	resetUserCredits: builder.mutation({
		query: (body) => {
			return {
				url: `/admin/user/${encodeURIComponent(body.email)}/reset-credits`,
				method: 'PUT',
				body: {
					from: body.from,
					end: body.end,
				},
			};
		},
		transformErrorResponse: (res) => res.data,
	}),
	clearTeam: builder.mutation({
		query: (userId) => {
			return {
				url: `/admin/delete_all_members`,
				method: 'POST',
				body: {
					userId,
				},
			};
		},
		transformErrorResponse: (res) => res.data,
	}),
	changePassword: builder.mutation({
		query: (body) => {
			return {
				url: `/admin/user/${encodeURIComponent(body.email)}/password`,
				method: 'PUT',
				body: {
					oldPassword: body.oldPassword,
					newPassword: body.newPassword,
				},
			};
		},
		transformErrorResponse: (res) => res.data,
	}),
	changeEmail: builder.mutation({
		query: (body) => {
			return {
				url: `/admin/change_email`,
				method: 'POST',
				body: {
					oldEmail: body.oldEmail,
					newEmail: body.newEmail,
				},
			};
		},
		transformErrorResponse: (res) => res.data,
	}),
	switchLogin: builder.mutation({
		query: (email) => {
			return {
				url: `/admin/user/${encodeURIComponent(email)}/switch-login`,
				method: 'POST',
			};
		},
		transformResponse: (res) => res.data?.auth_token,
		transformErrorResponse: (res) => res.data,
	}),
	forceLogout: builder.mutation({
		query: (email) => {
			return {
				url: `/admin/user/${email}/force-logout`,
				method: 'POST',
			};
		},
		transformResponse: (res) => res.data,
	}),
	getTeamMemberData: builder.query({
		query: (owner) => {
			return {
				url: `/admin/team_members/${owner.id}`,
				method: 'GET',
			};
		},
		transformResponse: (res) => res.data,
	}),
	removeTeamMember: builder.mutation({
		query: (body) => {
			return {
				url: `/admin/remove_team_member`,
				method: 'POST',
				body: {
					email: body.emailToDelete,
					ownerId: body.teamOwnerUserId,
				},
			};
		},
	}),
	declineInvitation: builder.mutation({
		query: (body) => {
			return {
				url: `/invitation/${body.id}`,
				method: 'DELETE',
			};
		},
	}),
	updateCustomCredit: builder.mutation({
		query: (body) => {
			return {
				url: `/admin/updateCustomCredit`,
				method: 'POST',
				body,
			};
		},
		invalidatesTags: ['get-users', 'get-adminAcitivtyLogs'],
	}),
	updateCustomStripe: builder.mutation({
		query: (body) => {
			return {
				url: `/admin/updateCustomStripe`,
				method: 'POST',
				body,
			};
		},
		invalidatesTags: ['get-users', 'get-adminAcitivtyLogs'],
	}),
	updateNote: builder.mutation({
		query: (body) => {
			return {
				url: `/admin/updateNote`,
				method: 'POST',
				body,
			};
		},
		invalidatesTags: ['get-users', 'get-adminAcitivtyLogs'],
	}),
	updatePartnerLink: builder.mutation({
		query: (body) => ({
			url: `/links/update_with_old`,
			method: 'PUT',
			body: {
				newLink: body.partnerLink,
				oldLink: body.oldLink,
			},
		}),
		invalidatesTags: ['get-users', 'get-adminAcitivtyLogs'],
	}),
	getRemainingCredit: builder.mutation({
		query: (payload) => ({
			url: '/admin/get_remaining_credit',
			method: 'POST',
			body: {
				userId: payload.userId,
			},
		}),
		transformResponse: (res) => res.data,
	}),
	changeSuspiciousMode: builder.mutation({
		query: (payload) => ({
			url: '/admin/change_suspicious_mode',
			method: 'POST',
			body: {
				userId: payload.userId,
				suspiciousMode: payload.suspiciousMode,
			},
		}),
		invalidatesTags: ['get-users', 'get-adminAcitivtyLogs'],
		transformResponse: (res) => res.data,
	}),
	changePaymentMethod: builder.mutation({
		query: (payload) => ({
			url: '/admin/change_payment_method',
			method: 'POST',
			body: {
				userId: payload.userId,
				paymentMethod: payload.paymentMethod,
			},
		}),
		invalidatesTags: ['get-users', 'get-adminAcitivtyLogs'],
		transformResponse: (res) => res.data,
	}),
	toggleUserDisorted: builder.mutation({
		query: (email) => ({
			url: `/admin/user/${encodeURIComponent(email)}/toggle-disorted`,
			method: 'PUT',
		}),
		invalidatesTags: ['get-users', 'get-adminAcitivtyLogs'],
	}),
	getUserLoginType: builder.mutation({
		query: (payload) => ({
			url: `/admin/user/login-type`,
			method: 'POST',
			body: {
				userId: payload.id,
			},
		}),
		transformResponse: (res) => res.data,
	}),
	toggleAffiliateApproved: builder.mutation({
		query: (payload) => ({
			url: '/admin/user/toggle-approve',
			method: 'POST',
			body: {
				userId: payload.userId,
			},
		}),
		invalidatesTags: ['get-users', 'get-adminAcitivtyLogs'],
		transformResponse: (res) => res.data,
	}),
	adminConfirmInvitation: builder.mutation({
		query: (payload) => ({
			url: '/admin-confirm-invitation',
			method: 'POST',
			body: {
				invitationId: payload,
			},
		}),
		invalidatesTags: ['get-users', 'get-adminAcitivtyLogs'],
		transformResponse: (res) => res.data,
	}),
});
