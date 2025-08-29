import {useState} from 'react';
import {styled} from '@mui/material/styles';
import FusePageSimple from '@fuse/core/FusePageSimple';
import PagesListing from './PagesListing';
import PageStatusBar from './PageStatusBar';
import PageHeader from './components/PageHeader';
import {pageInitialState, selectPagesFilter, toggleFavouritesOnly} from './store/filterSlice';
import {useDispatch, useSelector} from 'react-redux';
import {useEffect} from 'react';
import {setBreadcrumbs} from 'app/store/fuse/breadcrumbsSlice';
import jwtDecode from 'jwt-decode';
import NoCreditDialog from 'app/shared-components/noCreditDialog';
import LazyLoad from 'react-lazyload';
import {selectPagesData, applyFilterShotcut, applyShotcutsType, setPresets, setShowUpgradePlanModal} from './store/pagesSlice';
import {useGetPageShortcutsQuery, useGetShortcutsTypeQuery, useGetPresetsQuery} from './api';
import UpgradeDialogAlert from 'app/shared-components/UpgradeDialogAlert';
import {setPartnerLink} from 'app/store/userSlice';
import {useGetStatisticsInfoQuery} from '../referral/api';
import {hideTidio} from 'app/utils/index';
import {useGetNotificationsMutation} from '../../API/notification';
import {useSnackbar} from 'notistack';
import PageRightBar from './PagesListing/PagesRightBar';
import HiddenSuccessToast from 'app/shared-components/HiddenSuccessToast';
import FilterMenu from './components/Filters/FilterMenu';
import {PresetsSidebar} from 'app/shared-components/Presets/Sidebar';

const Root = styled(FusePageSimple)(({theme}) => ({
	'& .FusePageSimple-header': {
		backgroundColor: theme.palette.background.paper,
		borderBottomWidth: 1,
		borderStyle: 'solid',
		borderColor: theme.palette.divider,
	},
	'& .FusePageSimple-toolbar': {},
	'& .FusePageSimple-content': {},
	'& .FusePageSimple-sidebarHeader': {},
	'& .FusePageSimple-sidebarContent': {},
}));

function Pages(props) {
	const {enqueueSnackbar} = useSnackbar();
	const [requireDeviceVerify, setRequireDeviceVerify] = useState(true);
	const [showNoCreditAlert, setShowNoCreditAlert] = useState(false);
	const dispatch = useDispatch();
	const {favoritesOnly} = useSelector(selectPagesFilter);
	const {showUpgradePlanModal, isShowPresets} = useSelector(selectPagesData);
	const {data: presetsList} = useGetPresetsQuery();
	const {data: dataRef} = useGetStatisticsInfoQuery();
	const [getNotifications, {data: notifications, isSuccess: isFecthingNotificationsSuccess, error: fetchingNotificationsError}] =
		useGetNotificationsMutation();

	const [dialogState, setDialogState] = useState({
		open: false,
		data: null,
		type: 'view',
	});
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
	// bread crumbs states
	const breadCrumbs1 = [
		{
			id: 1,
			name: 'Pages Library',
			path: '/pages',
			type: 'redirect',
			onClick: () => {},
			isCurrentPage: true,
		},
	];
	const breadCrumbs2 = [
		{
			id: 1,
			name: 'Pages Library',
			path: '/pages',
			type: 'onClick',
			onClick: () => {
				dispatch(toggleFavouritesOnly());
			},
			isCurrentPage: false,
		},
		{
			id: 2,
			name: 'Favourites',
			path: '/pages',
			type: 'onClick',
			onClick: () => {},
			isCurrentPage: true,
		},
	];

	const {data: pageShortcuts} = useGetPageShortcutsQuery({});

	const {data: shortcutsType} = useGetShortcutsTypeQuery({});

	useEffect(() => {
		dispatch(setBreadcrumbs(favoritesOnly ? breadCrumbs2 : breadCrumbs1));
	}, [favoritesOnly]);

	useEffect(() => {
		dispatch(setPartnerLink(dataRef && dataRef.partner_link ? dataRef.partner_link : ''));
	}, [dataRef]);

	useEffect(() => {
		hideTidio();
		const authToken = localStorage.getItem('jwt_access_token');
		let decodedToken = jwtDecode(authToken);
		setRequireDeviceVerify(decodedToken.requireDeviceVerify);
		if (decodedToken.requireDeviceVerify) {
			window.location = '/verify-email';
		}
	}, []);

	useEffect(() => {
		if (pageShortcuts && pageShortcuts.data && pageShortcuts.data.users)
			dispatch(applyFilterShotcut(pageShortcuts.data.users.map((shortcut) => [shortcut.filterItemId, shortcut.marked])));
	}, [pageShortcuts]);

	useEffect(() => {
		if (shortcutsType) dispatch(applyShotcutsType(shortcutsType.data.users));
	}, [shortcutsType]);

	useEffect(() => {
		if (!presetsList) return;
		let presets = [];
		presetsList.forEach((preset) => presets.push(JSON.parse(preset)));
		dispatch(setPresets(presets));
	}, [presetsList]);

	useEffect(() => {
		const authToken = localStorage.getItem('jwt_access_token');
		let decodedToken = jwtDecode(authToken);

		const isAdmin = decodedToken.isAdmin;
		const isFreeAccess = decodedToken.freeAccess;
		if (!(isAdmin || isFreeAccess) && decodedToken.credits == 0) {
			setShowNoCreditAlert(true);
		}
		getNotifications({notificationType: 'PAGES_LIBRARY'});

		const queryString = window.location.search;
		const urlParams = new URLSearchParams(queryString);
		const filterParam = urlParams.get('filter');
		const searchPageParam = urlParams.get('searchPage');
		if (filterParam) {
			try {
				const filter = JSON.parse(filterParam);
				const altKeyPairs = {
					dateRangeFilter: 'dateRange',
					sortByFilter: 'sortBy',
					sortDirectionFilter: 'sortDirection',
				};
				Object.keys(altKeyPairs).map((key) => {
					if (filter.hasOwnProperty(key)) {
						filter[altKeyPairs[key]] = filter[key];
						delete filter[key];
					}
				});
				dispatch(applyFilterPreset({...pageInitialState, ...filter}));
			} catch (error) {
				console.log('failed parsing');
			}
		}
		if (searchPageParam) {
			dispatch(applySearchPage(searchPageParam));
		}
	}, []);

	const handleCloseDialog = () => {
		dispatch(setShowUpgradePlanModal(false));
	};

	const handleCloseSidebar = () => {
		setDialogState({open: false, data: null, type: 'view'});
	};

	return (
		<Root
			content={
				<div className="flex flex-col justify-start w-full h-full p-32 md:px-24 page-wrapper">
					<PageHeader handleClose={setDialogState} isFilterMenuShow={isFilterMenuShow} setIsFilterMenuShow={setIsFilterMenuShow} />
					{showNoCreditAlert == true ? <NoCreditDialog open={showNoCreditAlert} /> : ''}
					{/* <PageStatusBar /> */}
					{!requireDeviceVerify && <PagesListing dialogState={dialogState} setDialogState={setDialogState} type={'pageLibrary'} />}

					<UpgradeDialogAlert open={showUpgradePlanModal} handleCloseDialog={handleCloseDialog} />
					<HiddenSuccessToast type="pagesLibrary" />
				</div>
			}
			scroll="content"
			rightSidebarOpen={dialogState?.open}
			rightSidebarOnClose={handleCloseSidebar}
			rightSidebarContent={
				<PageRightBar state={dialogState} handleClose={setDialogState} sidebarWidth={sidebarWidth} setSidebarWidth={setSidebarWidth} />
			}
			rightSidebarWidth={sidebarWidth}
			leftSidebarOpen={isFilterMenuShow ? true : isShowPresets ? true : false}
			leftSidebarContent={isFilterMenuShow ? <FilterMenu setIsFilterMenuShow={setIsFilterMenuShow} /> : <PresetsSidebar type={'page'} />}
			leftSidebarWidth={260}
		/>
	);
}

export default Pages;
