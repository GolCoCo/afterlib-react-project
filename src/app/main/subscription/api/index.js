import {createApi} from '@reduxjs/toolkit/query/react';
import customFetchBaseQuery from 'app/store/customFetchBaseQuery';

export const subscriptionInfoAPI = createApi({
	reducerPath: 'subscriptionInfoAPI',
	baseQuery: customFetchBaseQuery,
	endpoints: (builder) => ({
		getUserSubType: builder.query({
			query: () => ({
				url: '/get_user_subsription_type',
				method: 'GET',
			}),
			transformResponse: (response, meta, args) => response.data?.newRoot,
			transformErrorResponse: (response, meta, args) => response.data,
		}),
		getUserStripeSubInfo: builder.query({
			query: () => ({
				url: '/get_user_stripe_subscription_info',
				method: 'GET',
			}),
			transformResponse: (response, meta, args) => response.data?.newRoot?.subscriptionInfo,
			transformErrorResponse: (response, meta, args) => response.data,
		}),
		getTeamMemberInfo: builder.query({
			query: () => ({
				url: '/team-members',
				method: 'GET',
			}),
			transformResponse: (response, meta, args) => response.data,
			transformErrorResponse: (response, meta, args) => response.data,
		}),
		getSubscriptionInfo: builder.query({
			query: () => ({
				url: '/subscription',
				method: 'GET',
			}),
			transformResponse: (response, meta, args) => response.data,
			transformErrorResponse: (response, meta, args) => response.data,
		}),
		getTeamSlotPricingInfo: builder.query({
			query: () => ({
				url: '/team-members/pricing',
				method: 'GET',
			}),
			transformResponse: (response, meta, args) => response.data,
			transformErrorResponse: (response, meta, args) => response.data,
		}),
		sendInvitation: builder.mutation({
			query: (email) => {
				return {
					url: '/invitation',
					method: 'POST',
					body: {
						email,
					},
				};
			},
		}),
		increaseSlots: builder.mutation({
			query: (additionalSeats) => {
				return {
					url: '/increase-seats',
					method: 'POST',
					body: {
						additionalSeats,
					},
				};
			},
		}),
		sendBulkInvitations: builder.mutation({
			query: (emails) => {
				return {
					url: '/bulk-invitations',
					method: 'POST',
					body: {
						emails,
					},
				};
			},
		}),
		decreaseSlots: builder.mutation({
			query: (decreaseBy) => {
				return {
					url: '/decrease-seats',
					method: 'POST',
					body: {
						decreaseBy,
					},
				};
			},
		}),
		deleteTeamMember: builder.mutation({
			query: (id) => {
				return {
					url: `/team-members/${id}`,
					method: 'DELETE',
				};
			},
		}),
		changeSubPlan: builder.mutation({
			query: ({actionType, paymentInterval, packageNr, promoCode, isFastUpgrade = false}) => {
				return {
					url: `/change_subscription_plan`,
					method: 'POST',
					body: {
						actionType,
						paymentInterval,
						packageNr,
						promoCode,
						isFastUpgrade,
					},
				};
			},
		}),
		cancelPlan: builder.mutation({
			query: () => {
				return {
					url: '/cancel_plan',
					method: 'POST',
				};
			},
		}),
		resumePlan: builder.mutation({
			query: () => {
				return {
					url: '/resume_plan',
					method: 'POST',
				};
			},
		}),
		declineInvitation: builder.mutation({
			query: (id) => {
				return {
					url: `/invitation/${id}`,
					method: 'DELETE',
				};
			},
		}),
	}),
});

export const {
	useGetUserSubTypeQuery,
	useGetUserStripeSubInfoQuery,
	useGetTeamMemberInfoQuery,
	useGetSubscriptionInfoQuery,
	useGetTeamSlotPricingInfoQuery,
	useSendInvitationMutation,
	useIncreaseSlotsMutation,
	useSendBulkInvitationsMutation,
	useDecreaseSlotsMutation,
	useDeleteTeamMemberMutation,
	useChangeSubPlanMutation,
	useCancelPlanMutation,
	useResumePlanMutation,
	useDeclineInvitationMutation,
} = subscriptionInfoAPI;
