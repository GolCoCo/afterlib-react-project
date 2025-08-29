import {Button, Divider, IconButton, Box} from '@mui/material';
import React, {useEffect, useState, useRef} from 'react';
import {CloseIcon, CollectionsIcon, ExploreIcon, HomeTabIcon, PlanSettingIcon, ProfileSettingIcon, ServiceIcon} from './svgs';
import {usePutUserTabMutation, useDeleteUserTabMutation, useGetUserTabsMutation, useAddUserTabMutation} from '../theme-layouts/layout1/api';
import {useNavigate} from 'react-router-dom';
import {useDispatch, useSelector} from 'react-redux';
import {AdsIcon, PagesIcon, TutorialNewIcon, DollarIcon, TutorialIcon} from 'app/configs/NavIcons';
import {
	setTempTabId,
	setTempTab,
	setIsExistingSingleTabArray,
	setTempTabType,
	userTabState,
	setIsIncrement,
	setTabNumber,
	setActiveMenu,
	setCountlist,
	setIsSuccessUpdatePagesFilter,
	setIsSuccessUpdateAdsFilter,
	setIsSuccessUpdateCollectionPagesFilter,
	setIsSuccessUpdateCollectionAdsFilter,
	setIsTabLeave,
} from 'app/theme-layouts/store/internalTabSlice';
import {useTheme} from '@mui/material/styles';
import {
	collectionState,
	changeIsShowMylibrary,
	saveCollectionDataTemp,
	saveCheckedList,
	saveAdsPageCount,
	saveDeleteCollection,
	changeIsEmptyCollection,
	changeIsShowNavigation,
	changeIsShowAdsStore,
	changeCardIn,
	changeCheckedAll,
	saveCreatedStatus,
	saveCollectionTitle,
	saveEditCollectionData,
} from '../main/Mylibrary/store/collectionSlice';
import {useGetCollectionQuery} from '../main/Mylibrary/api';
import {collectionAdsSetAllState, collectionAdsResetFilters, adsFilterInitialState} from '../main/Mylibrary/store/adsfilterSlice';
import {collectionPagesSetAllState, collectionPagesResetFilters, pageInitialState} from '../main/Mylibrary/store/pagesfilterSlice';
import {adsResetFilters, adsSetAllState, selectAdsFilters} from '../main/ads/store/filterSlice';
import {pagesResetFilters, pagesSetAllState, selectPagesFilter} from '../main/pages-page/store/filterSlice';
import {DragDropContext, Droppable, Draggable} from 'react-beautiful-dnd';
import _ from 'lodash';
import {filterMaxUpdatedValues, filterUpdatedValues, getActiveItem, saveActiveItem} from '../utils';
import {saveCardData, savePagesHistory, selectPagesData} from '../main/pages-page/store/pagesSlice';
import {changeIsShowHiddenContentPage, metaPageState} from '../main/meta-page/store/metaPageSlice';
import {selectAdsState} from '../main/ads/store/adsSlice';

const StyledTabs = () => {
	const navigate = useNavigate();
	const dispatch = useDispatch();
	const [addUserTab, {data: addTabData, isSuccess: addTabIsSuccsess, isError: addTabIsError}] = useAddUserTabMutation();
	const {
		tempTab,
		tempTabId,
		isIncrement,
		countList,
		isExistingSingleTabArray,
		activeMenu,
		isTabLeave,
		isSuccessUpdatePagesFilter,
		isSuccessUpdateAdsFilter,
		isSuccessUpdateCollectionAdsFilter,
		isSuccessUpdateCollectionPagesFilter,
	} = useSelector(userTabState);
	const {deleteCollection, editCollectionData, collectionTitle} = useSelector(collectionState);
	const [deleteUserTab, {}] = useDeleteUserTabMutation();
	const [putUserTab, {isSuccess: putIsSuccess}] = usePutUserTabMutation();
	const [getUserTabs, {data: getData, isSuccess: getIsSuccess}] = useGetUserTabsMutation();
	const {data, isLoading, isSuccess: getCollectionSuccess} = useGetCollectionQuery();

	const [activeTab, setActiveTab] = useState('');
	const [DragActiveNumber, setDragActiveNumber] = useState(0);
	const [avalibleWidth, setAvalibleWidth] = useState(2000);
	const [isCreated, setIsCreated] = useState(false);

	// on purpose

	const [state, setState] = useState(false);

	// active Tab all data (collection, metaPage)
	const [activeTabData, setActiveTabData] = useState([]);

	const collectionList = useRef(null);

	const tabList = useRef([]);
	const theme = useTheme();

	const accessToken = localStorage.getItem('jwt_access_token');

	// chart pageshistory
	const {pagesHistory} = useSelector(selectPagesData);

	// metaPage delete
	const {isShowHiddenContentPage} = useSelector(metaPageState);

	useEffect(() => {
		if (accessToken) getUserTabs();
	}, [accessToken]);

	useEffect(() => {
		if (isTabLeave) {
			setActiveTab('');
			saveActiveItem({});
			setIsCreated(false);
			dispatch(setIsTabLeave(false));
		}
	}, [isTabLeave]);

	useEffect(() => {
		if (getCollectionSuccess) collectionList.current = [...data];
	}, [getCollectionSuccess]);

	useEffect(() => {
		if (tempTab?.tabType) {
			tabList.current = [...tabList.current, tempTab];
			dispatch(setTempTab({}));
		}
	}, [tempTab]);

	// fiter update => tablist update
	const adsFilters = useSelector(selectAdsFilters);
	const {showEuropeFilter: showEuropeFilterForAds} = useSelector(selectAdsState);
	const filterdValues = filterUpdatedValues(adsFilterInitialState, adsFilters);
	let filterdAdsFilters = filterMaxUpdatedValues(adsFilterInitialState, filterdValues, showEuropeFilterForAds);

	const {showEuropeFilter: showEuropeFilterForPages} = useSelector(selectPagesData);
	const pagesFilters = useSelector(selectPagesFilter);
	const updatedValues = filterUpdatedValues(pageInitialState, pagesFilters);
	let filterdPagesFilters = filterMaxUpdatedValues(pageInitialState, updatedValues, showEuropeFilterForPages);

	// =====>  ads update filter
	useEffect(() => {
		if (isSuccessUpdateAdsFilter) {
			const updateTabList = tabList.current.map((_) => {
				if (_.id == tempTabId)
					return {
						id: _.id,
						lastFilter: {
							lastFilter: filterdAdsFilters,
							number: _.lastFilter.number,
						},
						tabType: _.tabType,
					};
				else return _;
			});
			tabList.current = updateTabList;
			dispatch(setIsSuccessUpdateAdsFilter(false));
		}
	}, [isSuccessUpdateAdsFilter]);

	// =====>  collectionAds update filter
	useEffect(() => {
		if (isSuccessUpdateCollectionAdsFilter) {
			const updateTabList = tabList.current.map((_) => {
				if (_.id == tempTabId)
					return {
						id: _.id,
						lastFilter: {
							adsLastFilter: filterdAdsFilters,
							pagesLastFilter: _.pagesLastFilter,
							name: _.lastFilter.name,
						},
						tabType: _.tabType,
					};
				else return _;
			});
			tabList.current = updateTabList;
			dispatch(setIsSuccessUpdateCollectionAdsFilter(false));
		}
	}, [isSuccessUpdateCollectionAdsFilter]);

	// =====>  pages update filter
	useEffect(() => {
		if (isSuccessUpdatePagesFilter) {
			const updateTabList = tabList.current.map((_) => {
				if (_.id == tempTabId)
					return {
						id: _.id,
						lastFilter: {
							lastFilter: filterdPagesFilters,
							number: _.lastFilter.number,
						},
						tabType: _.tabType,
					};
				else return _;
			});
			tabList.current = updateTabList;
			dispatch(setIsSuccessUpdatePagesFilter(false));
		}
	}, [isSuccessUpdatePagesFilter]);

	// =====>  collectionPages update filter
	useEffect(() => {
		if (isSuccessUpdateCollectionPagesFilter) {
			const updateTabList = tabList.current.map((_) => {
				if (_.id == tempTabId)
					return {
						id: _.id,
						lastFilter: {
							adsLastFilter: _.adsLastFilter,
							pagesLastFilter: filterdPagesFilters,
							name: _.lastFilter.name,
						},
						tabType: _.tabType,
					};
				else return _;
			});
			tabList.current = updateTabList;
			dispatch(setIsSuccessUpdateCollectionPagesFilter(false));
		}
	}, [isSuccessUpdateCollectionPagesFilter]);

	// open new tab

	useEffect(() => {
		if (isIncrement) {
			const updateTabList = tabList.current.map((item, index) => {
				if (index !== tabList.current.length - 1) return item;
				else {
					return {
						tabType: item.tabType,
						lastFilter: item.lastFilter,
						id: tempTabId,
					};
				}
			});
			tabList.current = [...updateTabList];
			if (tabList.current[tabList.current.length - 1].tabType == 'collection') {
				saveActiveItem({tabData: tabList.current[tabList.current.length - 1], etcData: collectionList.current});
			} else if (tabList.current[tabList.current.length - 1].tabType == 'fullviewAd') {
				saveActiveItem({tabData: tabList.current[tabList.current.length - 1]});
			} else if (tabList.current[tabList.current.length - 1].tabType == 'metaPage') {
				saveActiveItem({tabData: tabList.current[tabList.current.length - 1], etcData: pagesHistory});
			} else {
				saveActiveItem({tabData: tabList.current[tabList.current.length - 1], etcData: {}});
			}
			setIsCreated(true);
			setActiveTab('');
			dispatch(setIsIncrement(false));
		}
	}, [isIncrement]);

	// exist

	useEffect(() => {
		if (activeMenu != '') {
			setIsCreated(false);
			let tempActiveMenu = '';
			let tempCollectionName = '';
			let tempMetaPageName = '';
			let tempAdFullviewName = '';
			let activeItem = [];
			if (activeMenu?.startsWith('collection')) {
				tempCollectionName = activeMenu.slice(10);
			} else if (activeMenu?.startsWith('fullviewAd')) {
				tempAdFullviewName = activeMenu.slice(10);
			} else if (activeMenu?.startsWith('metaPage')) {
				tempMetaPageName = activeMenu.slice(8);
			} else if (activeMenu == 'Affilicate') tempActiveMenu = 'ref';
			else if (activeMenu == 'Plan settings') tempActiveMenu = 'subscription';
			else if (activeMenu == 'Profile settings') tempActiveMenu = 'ProfileSettings';
			else tempActiveMenu = activeMenu;
			if (tempCollectionName !== '') {
				activeItem =
					tabList.current &&
					tabList.current.filter((item) => {
						if (item.tabType == 'collection' && item.lastFilter.name == tempCollectionName) return item;
					});
				setActiveTab(activeItem && activeItem[0].id);
				dispatch(setTempTabId(activeItem[0].id));
				dispatch(setTempTabType(activeItem[0].tabType));
				dispatch(collectionAdsSetAllState(activeItem[0].lastFilter.adsLastFilter));
				dispatch(collectionPagesSetAllState(activeItem[0].lastFilter.pagesLastFilter));
			} else if (tempAdFullviewName !== '') {
				activeItem =
					tabList.current &&
					tabList.current.filter((item) => {
						if (item.tabType == 'fullviewAd' && item.lastFilter.name == tempAdFullviewName) return item;
					});
				setActiveTab(activeItem && activeItem[0].id);
				dispatch(setTempTabId(activeItem[0].id));
				dispatch(setTempTabType(activeItem[0].tabType));
				navigate(activeItem[0].lastFilter.url);
			} else if (tempMetaPageName !== '') {
				activeItem =
					tabList.current &&
					tabList.current.filter((item) => {
						if (item.tabType == 'metaPage' && item.lastFilter.name == tempMetaPageName) return item;
					});
				setActiveTab(activeItem && activeItem[0].id);
				dispatch(setTempTabId(activeItem[0].id));
				dispatch(setTempTabType(activeItem[0].tabType));
				navigate('/metaPage');
			} else {
				activeItem =
					tabList.current &&
					tabList.current.filter((item) => {
						if (item.tabType == tempActiveMenu) return item;
					});
				if (activeItem[0]) {
					setActiveTab(activeItem[0].id);
					dispatch(setTempTabId(activeItem[0].id));
					dispatch(setTempTabType(activeItem[0].tabType));
				}
			}
			dispatch(setActiveMenu(''));
		}
	}, [activeMenu]);

	useEffect(() => {
		const lastActiveItem = JSON.parse(getActiveItem());
		if (lastActiveItem && Object.keys(lastActiveItem).length == 2 && Object.keys(lastActiveItem.tabData).length !== 0) {
			if (lastActiveItem.tabData.tabType == 'collection') {
				dispatch(saveCollectionTitle(lastActiveItem.tabData.lastFilter.name));
				const newCollectionList = lastActiveItem.etcData;
				if (Object.keys(lastActiveItem.etcData).length !== 0) collectionList.current = [...newCollectionList];
			}
			handleTabClick(lastActiveItem.tabData);
		}
	}, []);

	useEffect(() => {
		const lastData = tabList.current[tabList.current.length - 1];
		if (lastData?.tabType == 'collection') {
			setActiveTabData(lastData);
		} else if (lastData?.tabType == 'fullviewAd') {
			setActiveTabData(lastData);
		} else if (lastData?.tabType == 'metaPage') {
			setActiveTabData(lastData);
		}

		const updateIsExistingSingleTabArray = [];
		const tempCountList = [[], []];
		tabList.current.map((item) => {
			if (item?.tabType == 'ads') {
				tempCountList[0].push(item.lastFilter.number);
			} else if (item?.tabType == 'pages') {
				tempCountList[1].push(item.lastFilter.number);
			} else if (item?.tabType == 'collection') {
				const collectionName = item.lastFilter.name;
				updateIsExistingSingleTabArray.push({[collectionName]: true, lastFilter: item.lastFilter});
			} else if (item?.tabType == 'fullviewAd') {
				const metaPageName = item.lastFilter.name;
				updateIsExistingSingleTabArray.push({[metaPageName]: true, lastFilter: item.lastFilter});
			} else if (item?.tabType == 'metaPage') {
				const metaPageName = item.lastFilter.name;
				updateIsExistingSingleTabArray.push({[metaPageName]: true, lastFilter: item.lastFilter});
			} else updateIsExistingSingleTabArray.push({[item?.tabType]: true});
		});
		tempCountList[0].sort();
		tempCountList[1].sort();
		dispatch(setCountlist(tempCountList));
		dispatch(setIsExistingSingleTabArray(updateIsExistingSingleTabArray));
	}, [tabList.current]);

	useEffect(() => {
		if (getIsSuccess) {
			if (tabList.current.length == 0 || tabList.current.length == getData.length) tabList.current = [...getData];
			setState((prevState) => !prevState);
		}
	}, [getIsSuccess]);

	const GoMylibrary = () => {
		setActiveTab('');
		saveActiveItem({});
		setIsCreated(false);
		navigate('/home');
		dispatch(changeIsShowNavigation(true));
		dispatch(changeIsShowMylibrary(true));
		dispatch(changeIsShowAdsStore(false));
		dispatch(changeCardIn(false));
	};

	const handleTabClick = (tab) => {
		if (tab) {
			setIsCreated(false);
			setActiveTab(tab.id);
			dispatch(setTempTabId(tab.id));
			dispatch(setTempTabType(tab.tabType));
			dispatch(changeIsShowNavigation(false));
			dispatch(changeIsShowAdsStore(false));
			dispatch(saveCreatedStatus({created: false, lastNumber: 0}));
			if (tab.tabType == 'ads') {
				dispatch(adsSetAllState({...adsFilterInitialState, ...tab.lastFilter.lastFilter}));
				dispatch(setTabNumber(tab.lastFilter.number));
				navigate('/ads');
				saveActiveItem({tabData: tab, etcData: {}});
			} else if (tab.tabType == 'pages') {
				dispatch(pagesSetAllState({...pageInitialState, ...tab.lastFilter.lastFilter}));
				dispatch(setTabNumber(tab.lastFilter.number));
				navigate('/pages');
				saveActiveItem({tabData: tab, etcData: {}});
			} else if (tab.tabType == 'collection') {
				dispatch(changeCheckedAll(true));
				setActiveTabData(tab);
				if (tab.lastFilter?.adsLastFilter) {
					dispatch(adsSetAllState({...adsFilterInitialState, ...tab.lastFilter.adsLastFilter}));
				}
				if (tab.lastFilter?.pagesLastFilter) {
					dispatch(pagesSetAllState({...pageInitialState, ...tab.lastFilter.pagesLastFilter}));
				}
				dispatch(changeIsShowMylibrary(false));

				const cardItem = collectionList.current?.find((item) => item.title === tab.lastFilter.name);
				dispatch(saveCollectionDataTemp(cardItem));
				if (cardItem?.ads == 0) dispatch(changeIsEmptyCollection(true));
				else dispatch(changeIsEmptyCollection(false));
				dispatch(saveAdsPageCount([cardItem?.ads, cardItem?.pages]));
				const initialState = [];
				cardItem &&
					cardItem.links &&
					cardItem.links.map((cardItem) => {
						initialState.push({link: cardItem, checked: true});
					});
				dispatch(saveCheckedList(initialState));
				saveActiveItem({tabData: tab, etcData: collectionList.current});
				navigate('/mylibrary');
			} else if (tab.tabType == 'fullviewAd') {
				setActiveTabData(tab);
				navigate(tab.lastFilter.url);
				saveActiveItem({tabData: tab});
			} else if (tab.tabType == 'metaPage') {
				setActiveTabData(tab);
				dispatch(saveCardData(tab.lastFilter.cardData));
				dispatch(savePagesHistory(tab.lastFilter.pagesHistory));
				navigate('/metaPage');
				saveActiveItem({tabData: tab, etcData: {}});
			} else {
				dispatch(adsResetFilters());
				dispatch(pagesResetFilters());
				dispatch(collectionAdsSetAllState(adsFilterInitialState));
				dispatch(collectionPagesSetAllState(pageInitialState));
				if (tab.tabType == 'ProfileSettings') navigate('/profile-settings');
				else navigate(`${tab.tabType}`);
				saveActiveItem({tabData: tab, etcData: {}});
			}
		}
	};

	const closeTab = (tab) => {
		if (tab) {
			let deleteExist = '';
			if (tab.tabType != 'collection') {
				deleteExist = tab.tabType;
			} else {
				deleteExist = tab.lastFilter.name;
			}
			const updateIsExistingSingleTabArray = isExistingSingleTabArray.filter((obj) => !obj.hasOwnProperty(deleteExist));
			dispatch(setIsExistingSingleTabArray(updateIsExistingSingleTabArray));
			if (tab.id) deleteUserTab({tabId: tab.id});

			let position = 0;
			const updateTabData = tabList.current.filter((item, index) => {
				if (item.id === tab.id) {
					position = index;
				}
				return item.id !== tab.id;
			});
			tabList.current = [...updateTabData];

			let changeList = [];

			if (tab.tabType == 'ads') {
				changeList = _.cloneDeep(countList);
				const index = changeList[0].indexOf(tab.lastFilter.number);
				changeList[0].splice(index, 1);
				dispatch(setCountlist(changeList));
			} else if (tab.tabType == 'pages') {
				changeList = _.cloneDeep(countList);
				const index = changeList[1].indexOf(tab.lastFilter.number);
				changeList[1].splice(index, 1);
				dispatch(setCountlist(changeList));
			}

			if (changeList[0]?.length == 1) {
				const updateTabList = tabList.current.map((item) => {
					if (item.tabType == 'ads')
						return {
							id: item.id,
							lastFilter: {
								number: 1,
								lastFilter: item.lastFilter.lastFilter,
							},
							tabType: item.tabType,
						};
					else return item;
				});
				tabList.current = [...updateTabList];
			}
			if (changeList[1]?.length == 1) {
				const updateTabList = tabList.current.map((item) => {
					if (item.tabType == 'pages')
						return {
							id: item.id,
							lastFilter: {
								number: 1,
								lastFilter: item.lastFilter.lastFilter,
							},
							tabType: item.tabType,
						};
					else return item;
				});
				tabList.current = [...updateTabList];
			}

			let lastTab = [];

			if (isShowHiddenContentPage) {
				const isExist =
					isExistingSingleTabArray.length !== 0 ? isExistingSingleTabArray?.some((obj) => obj.hasOwnProperty('hiddenPage')) : false;
				if (!isExist) {
					const newTab = {
						tabType: 'hiddenPage',
						lastFilter: {},
					};
					addUserTab(newTab);
					dispatch(setTempTab(newTab));
					saveActiveItem({tabData: newTab, etcData: {}});
				} else {
					dispatch(setActiveMenu('hiddenPage'));
					saveActiveItem({
						tabData: {
							tabType: 'hiddenPage',
							lastFilter: {},
						},
						etcData: {},
					});
					navigate('/hiddenPage');
				}
				dispatch(changeIsShowHiddenContentPage(false));
			} else if (position == 0 && tabList.current.length == 0) {
				dispatch(changeIsShowMylibrary(true));
				dispatch(changeIsShowNavigation(true));
				dispatch(changeIsShowAdsStore(false));
				dispatch(changeCardIn(false));
				navigate('/home');
				saveActiveItem({});
			} else if (position == 0 && tabList.current.length !== 0) {
				lastTab = tabList.current[0];
				handleTabClick(lastTab);
			} else {
				lastTab = tabList.current[position - 1];
				handleTabClick(lastTab);
			}
			dispatch(saveDeleteCollection({type: 'cardIn', isDeleted: false}));
		}
	};

	useEffect(() => {
		if (addTabIsSuccsess) {
			dispatch(setTempTabType(addTabData.data.result.tabType));
			dispatch(setTempTabId(addTabData.data.result.id));
			dispatch(setIsIncrement(true));
			navigate('/hiddenPage');
		}
	}, [addTabIsSuccsess]);

	// collection delete in tab

	useEffect(() => {
		if (deleteCollection?.isDeleted) {
			if (deleteCollection?.type == 'cardIn') closeTab(activeTabData);
			else {
				const updateTabList = tabList.current.filter((item) => item.lastFilter?.name !== deleteCollection?.title);
				tabList.current = updateTabList;
			}
			dispatch(saveDeleteCollection({type: 'cardIn', isDeleted: false}));
		}
	}, [deleteCollection?.isDeleted]);

	useEffect(() => {
		if (editCollectionData.isEdited) {
			const updateTabList = tabList.current.map((_) => {
				if (_.id == editCollectionData.tabId) {
					return {
						id: _.id,
						tabType: _.tabType,
						lastFilter: {
							name: collectionTitle,
							adsLastFilter: _.adsLastFilter,
							pagesLastFilter: _.pagesLastFilter,
						},
					};
				} else return _;
			});
			tabList.current = [...updateTabList];
			dispatch(saveEditCollectionData({isEdited: false, tabId: ''}));
		}
	}, [editCollectionData]);

	useEffect(() => {
		if (isShowHiddenContentPage) {
			closeTab(activeTabData);
		}
	}, [isShowHiddenContentPage]);

	const reorder = (list, startIndex, endIndex) => {
		const result = Array.from(list);
		const [removed] = result.splice(startIndex, 1);
		result.splice(endIndex, 0, removed);
		return result;
	};

	const onDragEnd = (result) => {
		if (!result) return;
		handleTabClick(tabList.current[DragActiveNumber]);
		const updateTabList = reorder(tabList.current, result.source?.index, result.destination?.index);
		tabList.current = [...updateTabList];
		putUserTab({tabId: activeTab, from: result.source?.index, to: result.destination?.index});
	};

	const onDragStart = (e) => {
		setDragActiveNumber(e.source.index);
		setActiveTab(tabList.current[e.source.index].id);
	};

	useEffect(() => {
		const handleResize = () => {
			setAvalibleWidth(window.innerWidth);
		};

		if (typeof window !== 'undefined') {
			window.addEventListener('resize', handleResize);
		}

		return () => {
			if (typeof window !== 'undefined') {
				window.removeEventListener('resize', handleResize);
			}
		};
	}, []);

	const Tab = ({label, active, onClick, onClose, count, index, id, lastfilter}) => {
		let randomString = '';
		if (id == undefined) randomString = Math.random().toString(36).substring(2, 12);

		return (
			<>
				{active && avalibleWidth / count < 80 ? (
					<Draggable draggableId={id ? id : randomString} index={index}>
						{(provided) => (
							<div
								ref={provided.innerRef}
								{...provided.draggableProps}
								className={`relative max-w-[17rem] flex-1 px-12 py-6 cursor-none border overflow-hidden border-b-0  hover:bg-[#F5F5FA] flex justify-center ${
									(isCreated && index == count - 1 ? true : active)
										? 'bg-[#DCDCE5] text-[#3E3E66] font-medium text-[14px] font-Roboto'
										: ' border-none '
								}`}
							>
								<div
									className={`absolute rounded-full top-0 right-0 left-1 h-full flex items-center hover:bg-[#F5F5FA] justify-center px-4 ${
										active ? 'bg-[#DCDCE5]' : `bg-[#FFFFFF]`
									}`}
									onClick={onClose}
								>
									<CloseIcon />
								</div>
							</div>
						)}
					</Draggable>
				) : (
					<Draggable draggableId={id ? id : randomString} index={index}>
						{(provided) => (
							<div
								ref={provided.innerRef}
								{...provided.draggableProps}
								{...provided.dragHandleProps}
								className={`relative max-w-[17rem] flex-1 px-12 py-6 cursor-none border overflow-hidden border-b-0  hover:bg-[#F5F5FA] flex items-center justify-between ${
									(isCreated && index == count - 1 ? true : active)
										? 'bg-[#DCDCE5] text-[#3E3E66] font-medium text-[14px] font-Roboto'
										: ' border-none '
								}`}
							>
								<div className="flex items-center gap-4 w-full justify-center">
									{!label.startsWith('admin') && !label.startsWith('hidden') && (
										<div className="w-20 h-20 flex items-center" onClick={onClick}>
											{label == 'home' ? (
												<ExploreIcon />
											) : label == 'ads' ? (
												<AdsIcon />
											) : label == 'pages' ? (
												<PagesIcon />
											) : label == 'collection' ? (
												<CollectionsIcon size={16} />
											) : label == 'services' ? (
												<ServiceIcon />
											) : label == 'tutorials' ? (
												<TutorialIcon />
											) : label == 'fullviewAd' ? (
												<AdsIcon />
											) : label == 'metaPage' ? (
												<PagesIcon />
											) : label == 'profile-settings' ? (
												<ProfileSettingIcon />
											) : label == 'subscription' ? (
												<PlanSettingIcon />
											) : label == 'subscription-packages' ? (
												<PlanSettingIcon />
											) : (
												label == 'ref' && <DollarIcon />
											)}
										</div>
									)}
									{avalibleWidth / count > 80 && (
										<>
											<div className={`flex-1 max-w-[120px] overflow-hidden`} onClick={onClick}>
												{label == 'ads' ? (
													<pre>
														<span>Ads Library {lastfilter.number}</span>
													</pre>
												) : label == 'pages' ? (
													<pre>
														<span>Pages Library {lastfilter.number}</span>
													</pre>
												) : label == 'fullviewAd' ? (
													<pre>
														<span>{lastfilter && lastfilter.name}</span>
													</pre>
												) : label == 'metaPage' ? (
													<pre>
														<span>{lastfilter && lastfilter.name}</span>
													</pre>
												) : label == 'hiddenPage' ? (
													<pre>
														<span>Hidden Content</span>
													</pre>
												) : label == 'collection' ? (
													<pre>
														<span>{lastfilter && lastfilter.name}</span>
													</pre>
												) : label == 'home' ? (
													'explore'
												) : label == 'services' ? (
													'Services'
												) : label == 'tutorials' ? (
													'Guides'
												) : label == 'ref' ? (
													'Affiliate'
												) : label == 'profile-settings' ? (
													<pre>
														<span>Profile Settings</span>
													</pre>
												) : label == 'subscription' ? (
													<pre>
														<span>Plan Settings</span>
													</pre>
												) : label == 'subscription-packages' ? (
													<pre>
														<span>subscription-packages</span>
													</pre>
												) : (
													label?.startsWith('admin-panel') && (
														<pre>
															<span>{label}</span>
														</pre>
													)
												)}
											</div>
											<div
												className={`flex items-center justify-center cursor-pointer min-w-20 min-h-20 bg-[#F5F5F5] hover:bg-[#FFFFFF] rounded-4`}
												onClick={onClose}
											>
												<CloseIcon />
											</div>
										</>
									)}
								</div>
							</div>
						)}
					</Draggable>
				)}

				<Divider orientation="vertical" flexItem />
			</>
		);
	};

	const getListStyle = () => ({
		display: 'flex',
		width: '100%',
		userSelect: 'none',
	});

	return (
		<div
			className="flex border fixed left-0 z-[20] w-full h-[4rem]"
			style={{
				backgroundColor: theme.palette.text.primary_0,
			}}
		>
			<div className="flex w-full">
				<div className="w-[4rem] min-w-[4rem] h-full flex absolute z-40 items-center justify-center cursor-pointer" onClick={GoMylibrary}>
					<HomeTabIcon />
				</div>
				<div className="flex flex-1 relative pl-[4rem] w-full z-30">
					<Divider orientation="vertical" flexItem />
					<DragDropContext onDragEnd={onDragEnd} onDragStart={onDragStart}>
						<Droppable droppableId="droppable-list" direction="horizontal">
							{(provided) => {
								return (
									<div ref={provided.innerRef} style={getListStyle()} {...provided.droppableProps}>
										{tabList.current &&
											tabList.current.length > 0 &&
											tabList.current.map((tab, index) => (
												<Tab
													key={index}
													index={index}
													count={tabList.current.length}
													id={tab && tab.id}
													label={tab && tab.tabType}
													lastfilter={tab?.lastFilter}
													active={activeTab === (tab && tab.id)}
													onClick={() => handleTabClick(tab)}
													onClose={() => closeTab(tab)}
												/>
											))}
										{provided.placeholder}
									</div>
								);
							}}
						</Droppable>
					</DragDropContext>
				</div>
			</div>
		</div>
	);
};

export default StyledTabs;
