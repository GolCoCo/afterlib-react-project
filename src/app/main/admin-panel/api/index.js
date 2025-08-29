import {createApi} from '@reduxjs/toolkit/query/react';
import {userEndPoints} from './usersEndpoints';
import {keywordsEndpoints} from './keywordsEndpoints';
import {collectionSitesEndpoints} from './collectionSitesEndpoints';
import {partnerLinksEndpoints} from './partnerLinksEndpoints';
import {notificationsEndPoints} from './notificationsEndpoints';
import {adminActivityLogsEndPoints} from './adminActivityLogsEndpoints';
import {adPagesEndpoints} from './adPagesEndpoints';
import customFetchBaseQuery from 'app/store/customFetchBaseQuery';

export const adminPanelApi = createApi({
	reducerPath: 'adminAPI',
	tagTypes: ['get-users', 'get-collection', 'get-keywords', 'get-notifications', 'get-partnerlinks', 'get-adminAcitivtyLogs', 'get-adPages'],
	baseQuery: customFetchBaseQuery,
	endpoints: (builder) => ({
		// users endpoints
		...userEndPoints(builder),
		// keywords endpoints
		...keywordsEndpoints(builder),
		// collection endpoints
		...collectionSitesEndpoints(builder),
		// partnerlinks endpoints
		...partnerLinksEndpoints(builder),
		// notifications
		...notificationsEndPoints(builder),
		// adminActivityLogs endpoints
		...adminActivityLogsEndPoints(builder),
		// adPagesLogs endpoints
		...adPagesEndpoints(builder),
	}),
});

export const {
	useGetUsersQuery,
	useDeleteUserMutation,
	useToggleUserActiveMutation,
	useToggleUserBanMutation,
	useToggleFreeAccessUserMutation,
	useToggleAdminUserMutation,
	useCreateNewUserMutation,
	useResetUserTrailMutation,
	useResetUserCreditsMutation,
	useClearTeamMutation,
	useChangePasswordMutation,
	useChangeEmailMutation,
	useSwitchLoginMutation,
	useForceLogoutMutation,
	useGetTeamMemberDataQuery,
	useRemoveTeamMemberMutation,
	useDeclineInvitationMutation,
	useUpdateCustomCreditMutation,
	useUpdateCustomStripeMutation,
	useUpdateNoteMutation,
	useUpdatePartnerLinkMutation,
	useGetRemainingCreditMutation,
	useChangeSuspiciousModeMutation,
	useChangePaymentMethodMutation,
	useToggleUserDisortedMutation,
	useGetUserLoginTypeMutation,
	useToggleAffiliateApprovedMutation,
	useAdminConfirmInvitationMutation,
	// keywords hooks
	useGetKeywordsQuery,
	useDeleteKeywordMutation,
	useCreateNewKeywordMutation,
	useUpdateKeywordMutation,
	// collection sites hooks
	useGetCollectionsQuery,
	useCreateNewSiteMutation,
	useUpdateSiteMutation,
	useDeleteSiteMutation,
	// partnerlinks hooks
	useGetPartnerLinksQuery,
	useChangePartnerLinkMutation,
	useAddCustomLinkMutation,
	useDeleteLinkMutation,
	// notifications
	useGetNotificationsQuery,
	useAddNotificationMutation,
	useEditNotificationMutation,
	useDeleteNotificationMutation,
	useFinishNotificationMutation,
	// adminActivityLogs
	useGetAdminActivityLogsQuery,
	useDeleteAdminActivityLogMutation,
	// adPages
	useGetAdPagesQuery,
	useGetAdsByPageMutation,
	useToggleBlockAdPageMutation,
	useUpdateAdPageMutation,
} = adminPanelApi;
