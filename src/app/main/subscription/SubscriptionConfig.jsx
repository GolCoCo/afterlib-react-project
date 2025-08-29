import {lazy, Suspense} from 'react';
import FuseLoading from '@fuse/core/FuseLoading/FuseLoading';
import {authRoles} from 'app/auth';

const BillingInformation = lazy(() => import('./BillingInformation'));
const ChoosePaymentMethod = lazy(() => import('./ChoosePaymentMethod'));
const EditCardPage = lazy(() => import('./EditCardPage'));
const SubscriptionPage = lazy(() => import('./SubscriptionPage'));
const TeamSlotPage = lazy(() => import('./TeamSlotPage'));
const SendInvitePage = lazy(() => import('./SendInvitePage'));
const ChangePlanPage = lazy(() => import('./ChangePlanPage'));

const SubscriptionConfig = {
	settings: {
		layout: {
			config: {
				toolbar: {
					display: false,
				},
			},
		},
	},
	auth: authRoles.subscriber.concat(['nocredits']),
	routes: [
		{
			path: 'subscription',
			element: (
				<Suspense fallback={<FuseLoading />}>
					<SubscriptionPage />
				</Suspense>
			),
		},
		{
			path: 'subscription/choose-payment-method',
			element: (
				<Suspense fallback={<FuseLoading />}>
					<ChoosePaymentMethod />
				</Suspense>
			),
		},
		{
			path: 'subscription/edit-card',
			element: (
				<Suspense fallback={<FuseLoading />}>
					<EditCardPage />
				</Suspense>
			),
		},
		{
			path: 'subscription/billing-info',
			element: (
				<Suspense fallback={<FuseLoading />}>
					<BillingInformation />
				</Suspense>
			),
		},
		{
			path: 'subscription/team-slot',
			element: (
				<Suspense fallback={<FuseLoading />}>
					<TeamSlotPage />
				</Suspense>
			),
		},
		{
			path: 'subscription/send-invite',
			element: (
				<Suspense fallback={<FuseLoading />}>
					<SendInvitePage />
				</Suspense>
			),
		},
		{
			path: 'subscription/change-plan/:intervalId/:packageId',
			element: (
				<Suspense fallback={<FuseLoading />}>
					<ChangePlanPage />
				</Suspense>
			),
		},
	],
};

export default SubscriptionConfig;
