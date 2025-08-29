import React, {useState, useEffect, lazy, Suspense} from 'react';
import {useTour} from '@reactour/tour';
import {styled} from '@mui/material/styles';
import FusePageSimple from '@fuse/core/FusePageSimple';
import AdStatusBar from './AdStatusBar';
import AdsHeader from './components/AdsHeader';
import {useDispatch, useSelector} from 'react-redux';
import {setBreadcrumbs} from 'app/store/fuse/breadcrumbsSlice';
import filterSlice, {
	adsFilterInitialState,
	applyFilterPreset,
	applySearchPage,
	selectAdsFilters,
	toggleFavouritesOnly,
} from './store/filterSlice';
import FuseLoading from '@fuse/core/FuseLoading/FuseLoading';
import {useGetTourValueQuery} from '../../ReactTour/api';
import {
	selectAdsState,
	applyShortcutsOrder,
	applyShortcutsType,
	setPresets,
	setShowUpgradePlanModal,
	setAdsData,
	setCountryList,
} from './store/adsSlice';
import {useGetAdsShortcutsQuery, useGetShortcutsTypeQuery, useSetWelcomeValueMutation, useGetPresetsQuery} from './api';
import WelcomePopUp from 'app/shared-components/WelcomePopUp';
import axios from 'axios';
import UpgradeDialogAlert from 'app/shared-components/UpgradeDialogAlert';
import {useUpdateAdsShortcutsMutation} from './api';
import {setPartnerLink} from 'app/store/userSlice';
import {useGetStatisticsInfoQuery} from '../referral/api';
import {hideTidio} from 'app/utils/index';
import countryCodeLookup from 'country-code-lookup';
import NoCreditDialog from 'app/shared-components/noCreditDialog';
import jwtDecode from 'jwt-decode';
import {useGetNotificationsMutation} from '../../API/notification';
import {useSnackbar} from 'notistack';
const CardSection = lazy(() => import('./components/CardSection'));
const SummaryCardRightSidebar = lazy(() => import('./components/AdCard/SummaryCardRightSidebar'));
import HiddenSuccessToast from 'app/shared-components/HiddenSuccessToast';
import CollectionNew from 'app/shared-components/collectionPageComponents/CollectionNew';
import FilterMenu from './components/Filters/FilterMenu';
import { selectPagesData } from '../pages-page/store/pagesSlice';
import { PresetsSidebar } from 'app/shared-components/Presets/Sidebar';

const Root = styled(FusePageSimple)(({theme}) => ({
	'& .FusePageSimple-header': {
		borderBottomWidth: 0,
		borderStyle: 'solid',
		borderColor: theme.palette.divider,
	},
	'& .FusePageSimple-toolbar': {},
	'& .FusePageSimple-content': {
		maxWidth: 'none !important',
	},
	'& .FusePageSimple-sidebar': {
		background: "unset !important",
		border: "unset !important",
	},
	'& .FusePageSimple-leftSidebar .FusePageSimple-sidebar': {
		borderRadius: "unset !important",
		overflowY: "hidden !important"
	},
	'& .FusePageSimple-sidebarWrapper': {
		border: 'unset !important',
	},
	'& .FusePageSimple-sidebarHeader': {},
	'& .FusePageSimple-sidebarContent': {
		'& > div:first-child': {
			width: "100% !important",
			height: 'auto !important'
		},
		'& > .MuiBox-root:first-child': {
			width: 'auto !important',
		},
	},
}));

function Ads(props) {
	const {enqueueSnackbar} = useSnackbar();
	const [showWelcomePopUp, setShowWelcomePopUp] = useState(false);
	const [isWelcomeClosed, setIsWelcomeClosed] = useState(false);
	const [showNoCreditAlert, setShowNoCreditAlert] = useState(false);
	const [requireDeviceVerify, setRequireDeviceVerify] = useState(true);
	const dispatch = useDispatch();
	const {adsData, showUpgradePlanModal} = useSelector(selectAdsState);
	const {isShowPresets} = useSelector(selectPagesData);
	const {setIsOpen, setCurrentStep} = useTour();
	const {favoritesOnly, infiniteScroll} = useSelector(selectAdsFilters);
	const {data: showTutorial, isSuccess} = useGetTourValueQuery({
		showWelcomePopUp,
	});
	const {data: presetsList} = useGetPresetsQuery();
	const [setWelcomeValue] = useSetWelcomeValueMutation();
	const [updateAddShortcuts, {}] = useUpdateAdsShortcutsMutation();
	const {data: dataRef} = useGetStatisticsInfoQuery();
	const [getNotifications, {data: notifications, isSuccess: isFecthingNotificationsSuccess, error: fetchingNotificationsError}] =
		useGetNotificationsMutation();
	const [selectedCard, setSelectedCard] = useState(null);
	const [affiliateLink, setAffiliateLink] = useState('');
	const [sidebarWidth, setSidebarWidth] = useState(450);
	const [isFilterMenuShow, setIsFilterMenuShow] = useState(false);

	useEffect(() => {
		if (isFecthingNotificationsSuccess && notifications && notifications.length) {
			notifications.map((_) => {
				enqueueSnackbar(_.message, {
					variant: 'info',
				});
			});
		}
	}, [isFecthingNotificationsSuccess, fetchingNotificationsError]);

	useEffect(() => {
		if (!presetsList) return;
		let presets = [];
		presetsList.forEach((preset) => presets.push(JSON.parse(preset)));
		dispatch(setPresets(presets));
	}, [presetsList]);

	useEffect(() => {
		dispatch(setPartnerLink(dataRef && dataRef.partner_link ? dataRef.partner_link : ''));
	}, [dataRef]);

	useEffect(() => {
		hideTidio();

		// set country list
		const {REACT_APP_AVAILABLE_COUNTRIES, REACT_APP_EUROPE_AVAILABLE_COUNTRIES} = import.meta.env;
		const availabeCountries = JSON.parse(REACT_APP_AVAILABLE_COUNTRIES);
		const europeanCountries = JSON.parse(REACT_APP_EUROPE_AVAILABLE_COUNTRIES);
		const top5Countries = ['US', 'AU', 'GB', 'CA', 'NZ'];
		const southAmericanCountries = ['AR', 'BR', 'CL', 'CO', 'PE', 'PY', 'UY', 'VE'];

		const asianCountries = ['AE', 'ID', 'SA', 'SG', 'TR', 'VN'];

		const africanCountries = ['NG'];
		let upcomingList = [];
		let newCountriesList = [
			'AE',
			'AR',
			'BR',
			'CL',
			'CO',
			'ID',
			'MX',
			'NG',
			'PE',
			'PY',
			'SA',
			'SG',
			'TR',
			'UY',
			'VE',
			'VN',
			'AT',
			'BE',
			'BG',
			'CH',
			'CZ',
			'EE',
			'ES',
			'GR',
			'HR',
			'HU',
			'LT',
			'LV',
			'MT',
			'PL',
			'PT',
			'RO',
			'SI',
			'SK',
			'NO',
			'FI',
		];
		let europeList = europeanCountries.filter((item) => upcomingList.indexOf(item) < 0);

		let countryList = asianCountries.map((value) => ({
			value: value,
			status: 'asian',
			label: countryCodeLookup.byIso(value).country,
			newBadge: false,
		}));
		countryList = countryList.concat(
			europeList.map((value) => ({
				value: value,
				status: 'european',
				label: countryCodeLookup.byIso(value).country,
				newBadge: false,
			})),
		);
		countryList = countryList.concat(
			upcomingList.map((value) => ({
				value: value,
				status: 'upcoming',
				label: countryCodeLookup.byIso(value).country,
				newBadge: false,
			})),
		);
		countryList = countryList.concat(
			southAmericanCountries.map((value) => ({
				value: value,
				status: 'southAmerican',
				label: countryCodeLookup.byIso(value).country,
				newBadge: false,
			})),
		);
		countryList = countryList.concat(
			africanCountries.map((value) => ({
				value: value,
				status: 'african',
				label: countryCodeLookup.byIso(value).country,
				newBadge: false,
			})),
		);
		countryList = countryList.concat(
			top5Countries.map((value) => ({
				value: value,
				status: 'top5',
				label: countryCodeLookup.byIso(value).country,
				newBadge: false,
			})),
		);
		countryList.map((item) => {
			if (newCountriesList.indexOf(item.value) >= 0) {
				item.newBadge = true;
			}
		});
		dispatch(setCountryList(countryList));
		getNotifications({notificationType: 'ADS_LIBRARY'});
		return () => {
			dispatch(setAdsData([]));
		};
	}, []);

	useEffect(() => {
		const authToken = localStorage.getItem('jwt_access_token');
		let decodedToken = jwtDecode(authToken);

		const isAdmin = decodedToken.isAdmin;
		const isFreeAccess = decodedToken.freeAccess;
		setRequireDeviceVerify(decodedToken.requireDeviceVerify);
		if (decodedToken.requireDeviceVerify) {
			window.location = '/verify-email';
		}
		if (!(isAdmin || isFreeAccess) && decodedToken.credits == 0) {
			setShowNoCreditAlert(true);
		} else {
			let config = {
				method: 'get',
				maxBodyLength: Infinity,
				url: `${import.meta.env.REACT_APP_API_URL}/show_welcome`,
				headers: {
					Authorization: 'Bearer ' + authToken,
				},
			};

			axios
				.request(config)
				.then((response) => {
					setShowWelcomePopUp(response.data.data.showWelcome);
					setIsWelcomeClosed(!response.data.data.showWelcome);
				})
				.catch((error) => {
					console.log(error);
				});
		}
	}, []);

	const handleWelcomePopUpClose = async () => {
		setIsWelcomeClosed(true);
		await setWelcomeValue(false);
		setShowWelcomePopUp(false);
	};

	useEffect(() => {
		if (isWelcomeClosed) {
			if (isSuccess && showTutorial && adsData) {
				setIsOpen(true);
				setCurrentStep(0);
				return () => {};
			}
			if (isSuccess && !Boolean(showTutorial)) {
				setIsOpen(false);
			}
		}
	}, [showTutorial, adsData, isSuccess, isWelcomeClosed]);
	// bread crumbs states
	const breadCrumbs1 = [
		{
			id: 1,
			name: 'Ads Library',
			path: '/ads',
			type: 'redirect',
			onClick: () => {},
			isCurrentPage: true,
		},
	];
	const breadCrumbs2 = [
		{
			id: 1,
			name: 'Ads Library',
			path: '/ads',
			type: 'onClick',
			onClick: () => {
				dispatch(toggleFavouritesOnly());
			},
			isCurrentPage: false,
		},
		{
			id: 2,
			name: 'Favourites',
			path: '/ads',
			type: 'onClick',
			onClick: () => {},
			isCurrentPage: true,
		},
	];

	const {data: adsShortcuts} = useGetAdsShortcutsQuery({});
	const {data: shortcutsType} = useGetShortcutsTypeQuery({});

	useEffect(() => {
		checkNewRegisterUser();
		if (adsShortcuts) dispatch(applyShortcutsOrder(adsShortcuts.data.users));
	}, [adsShortcuts]);

	useEffect(() => {
		checkNewRegisterUser();
		if (shortcutsType) dispatch(applyShortcutsType(shortcutsType.data.users));
	}, [shortcutsType]);

	useEffect(() => {
		dispatch(setBreadcrumbs(favoritesOnly ? breadCrumbs2 : breadCrumbs1));
		// dispatch(
		//   openTopbarNotification({
		//     message:
		//       "Scheduled server upgrade maintenance on December 9, 2023, from approx. 9:00 AM to 10:00 AM UTC.",
		//     autoClose: false,
		//     variant: "info",
		//   })
		// );
		// dispatch(openTopbarNotification({ autoClose: false, variant: "warning" }));
	}, [favoritesOnly]);

	const checkNewRegisterUser = () => {
		if (adsShortcuts && shortcutsType && adsShortcuts.data.users.length === 0) {
			let paramOrderList = [],
				metaShortcutList = [];
			shortcutsType.data.users.forEach((shortcuts) => {
				if (shortcuts.libraryCategory === 'Meta Ad') {
					paramOrderList.push([shortcuts.id, true]);
					metaShortcutList.push({
						filterItemId: shortcuts.id,
						userId: '',
						marked: true,
					});
				}
			});
			updateAddShortcuts({meta_ad_filter_items: paramOrderList});
			dispatch(applyShortcutsOrder(metaShortcutList));
		}
	};

	const handleCloseDialog = () => {
		dispatch(setShowUpgradePlanModal(false));
	};

	return (
		<Root
			header={<AdsHeader isFilterMenuShow={isFilterMenuShow} setIsFilterMenuShow={setIsFilterMenuShow} />}
			id="scrollableDiv"
			content={
				<div className="w-full px-16 py-16 page-wrapper">
					{showNoCreditAlert == true ? <NoCreditDialog open={showNoCreditAlert} /> : ''}
					{showWelcomePopUp == true ? <WelcomePopUp resizeRef={handleWelcomePopUpClose} /> : ''}
					<AdStatusBar />
					{!requireDeviceVerify && (
						<Suspense fallback={<FuseLoading />}>
							<CardSection
								selectedCard={selectedCard}
								setSelectedCard={setSelectedCard}
								affiliateLink={affiliateLink}
								setAffiliateLink={setAffiliateLink}
								type={'adsLibrary'}
							/>
						</Suspense>
					)}
					<UpgradeDialogAlert open={showUpgradePlanModal} handleCloseDialog={handleCloseDialog} />
					<HiddenSuccessToast type="adsLibrary" />
					<CollectionNew />
				</div>
			}
			scroll="content"
			// scrollOptions={{ scrollToTopOnChildChange: !infiniteScroll }}
			rightSidebarOpen={Boolean(selectedCard)}
			rightSidebarContent={
				<SummaryCardRightSidebar
					cardData={selectedCard}
					setSelectedCard={setSelectedCard}
					partnerLink={affiliateLink}
					sidebarWidth={sidebarWidth}
					setSidebarWidth={setSidebarWidth}
				/>
			}
			rightSidebarWidth={sidebarWidth}
			leftSidebarOpen={isFilterMenuShow ? true : isShowPresets ? true : false}
			leftSidebarContent={isFilterMenuShow ? <FilterMenu setIsFilterMenuShow={setIsFilterMenuShow} /> : <PresetsSidebar type={'ads'} />}
			leftSidebarWidth={260}
		/>
	);
}

export default Ads;
