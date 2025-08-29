import FuseUtils from '@fuse/utils';
import FuseLoading from '@fuse/core/FuseLoading';
import {Navigate} from 'react-router-dom';
import settingsConfig from 'app/configs/settingsConfig';
import SignInConfig from '../main/sign-in/SignInConfig';
import TermsConfig from '../main/terms/TermsConfig';
import SignUpConfig from '../main/sign-up/SignUpConfig';
import AffiliateSignUpConfig from '../main/affiliate-sign-up/AffiliateSignUpConfig';
import RegisterConfig from '../main/signUp/SignUpConfig';
import SignOutConfig from '../main/sign-out/SignOutConfig';
import Error404Page from '../main/404/Error404Page';
import AdsConfig from '../main/ads/AdsConfig';
import PagesConfig from '../main/pages-page/PagesConfig';
import TutorialConfig from '../main/tutorial/TutorialConfig';
import SubscriptionConfig from '../main/subscription/SubscriptionConfig';
import ForgotPasswordConfig from '../main/forget-password/ForgotPasswordConfig';
import InvitesConfig from '../main/invites/InvitesConfig';
import SubscriptionPackagesConfig from '../main/subscription-packages/SubscriptionPackagesConfig';
import ProfileSettingsConfig from '../main/profile-settings/ProfileSettingsConfig';
import AdminPanelConfig from '../main/admin-panel/AdminPanelConfig';
import ConfirmPageConfig from '../main/confirm/ConfirmPageConfig';
import ConfirmPaymentConfig from '../main/confirm-payment/ConfirmPaymentConfig';
import PackagesScreensConfig from '../main/packages-screens/PackagesScreensConfig';
import FAQPageConfig from '../main/FAQ/FAQConfig';
import ReferralConfig from '../main/referral/ReferralConfig';
import RefLinkConfig from '../main/ref-link/RefLinkConfig';
import SharableAdConfig from '../main/sharable-ad/SharableAdConfig';
import SharableAd from '../main/sharable-ad/SharableAd';
import ServicesPageConfig from '../main/services/ServicesPageConfig';
import VerifyEmailConfig from '../main/verifyEmail/VerifyEmailConfig';
import VerifyEmail from '../main/verifyEmail/VerifyEmail';
import HomePageConfig from "../main/homepage/config";
import MylibraryConfig from '../main/Mylibrary/MylibraryConfig';
import PresetsPageConfig from '../main/presets/config';
import MetaPageConfig from '../main/meta-page/MetaPageConfig';
import FullViewAdConfig from '../main/fullview-ad/FullViewAdConfig';
import HiddenPageConfig from '../main/hidden-page/HiddenPageConfig';

const routeConfigs = [
	SignOutConfig,
	SignInConfig,
	TermsConfig,
	SignUpConfig,
	RegisterConfig,
	AdsConfig,
	PagesConfig,
	TutorialConfig,
	SubscriptionConfig,
	ForgotPasswordConfig,
	InvitesConfig,
	SubscriptionPackagesConfig,
	ProfileSettingsConfig,
	AdminPanelConfig,
	ConfirmPageConfig,
	ConfirmPaymentConfig,
	PackagesScreensConfig,
	FAQPageConfig,
	ReferralConfig,
	RefLinkConfig,
	SharableAdConfig,
	ServicesPageConfig,
	VerifyEmailConfig,
	HomePageConfig,
	AffiliateSignUpConfig,
	MylibraryConfig,
	PresetsPageConfig,
	FullViewAdConfig,
	MetaPageConfig,
	HiddenPageConfig,
];

const setLocalStorageBeforeRedirectEmail = () => {
	localStorage.setItem('email_discount', true);
};

const routes = [
	...FuseUtils.generateRoutesFromConfigs(routeConfigs, settingsConfig.defaultAuth),
	{
		path: '/',
		element: <Navigate to="/ads" />,
		auth: settingsConfig.defaultAuth,
	},
	{
		path: '/',
		element: <Navigate to="/subscription-packages" />,
	},
	{
		path: '/sharableAd',
		element: <SharableAd />,
		auth: null,
	},
	{
		path: 'loading',
		element: <FuseLoading />,
	},
	{
		path: '404',
		element: <Error404Page />,
	},
	{
		path: '/email',
		element: (
			<>
				{setLocalStorageBeforeRedirectEmail()}
				<Navigate to="/sign-in" />
			</>
		),
	},
	{
		path: '*',
		element: <Navigate to="404" />,
	},
	{
		path: '/verify-email',
		element: <VerifyEmail></VerifyEmail>,
	},
];

export default routes;
