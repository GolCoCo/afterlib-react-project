import {createApi} from '@reduxjs/toolkit/query/react';
import customFetchBaseQuery from 'app/store/customFetchBaseQuery';

export const ProfileAPI = createApi({
	reducerPath: 'ProfileAPI',
	baseQuery: customFetchBaseQuery,
	endpoints: (builder) => ({
		initiateUserEmailUpdate: builder.mutation({
			query: (email) => {
				return {
					url: '/initiate_user_email_update',
					method: 'POST',
					body: {
						email: email,
					},
				};
			},
		}),
		userVerifyEmail: builder.mutation({
			query: (data) => {
				return {
					url: '/user_verify_email',
					method: 'POST',
					body: {
						currentEmail: data.currentEmail,
						newEmail: data.newEmail,
						currentEmailCode: data.currentEmailCode,
						newEmailCode: data.newEmailCode,
					},
				};
			},
		}),
		changePassword: builder.mutation({
			query: (data) => {
				return {
					url: '/change-password',
					method: 'POST',
					body: {
						oldPassword: data.oldPassword,
						newPassword: data.newPassword,
					},
				};
			},
		}),
		changeName: builder.mutation({
			query: (data) => {
				return {
					url: '/change-name',
					method: 'POST',
					body: {
						firstName: data.firstName,
						lastName: data.lastName,
					},
				};
			},
		}),
	}),
});

export const {useInitiateUserEmailUpdateMutation, useUserVerifyEmailMutation, useChangePasswordMutation, useChangeNameMutation} =
	ProfileAPI;

export default ProfileAPI;
