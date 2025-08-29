import React, {useEffect, useRef, useState, useCallback} from 'react';
import {Grid, Box, Button, styled, Typography, Fab, useTheme, Card} from '@mui/material';
import useThemeMediaQuery from '@fuse/hooks/useThemeMediaQuery';
import AdCard, {AdSkelton} from '../AdCard';
import FirstPageIcon from '@mui/icons-material/FirstPage';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import UpIcon from '@mui/icons-material/KeyboardArrowUp';
import {adsFilterInitialState, selectAdsFilters, resetFilters, setInfiniteScroll} from '../../store/filterSlice';
import {useDispatch, useSelector} from 'react-redux';
import {useFavAdsCountApiMutation, useFavAdsToAdminApiMutation, useFetchAdsMutation} from '../../api';
import {filterUpdatedValues, filterMaxUpdatedValues, isDarkMode} from 'app/utils/index';
import {
	resetAdminSelectedFavAds,
	selectAdsState,
	selectAllAdminFavAds,
	setIsAdsLoading,
	toggleAdminSelectedFavAds,
	setFavAdsCount,
} from '../../store/adsSlice';
import SummaryCardDialog from '../AdCard/SummaryCardDialog';
import {selectUser} from 'app/store/userSlice';
import {InfiniteScrollSpinner} from 'app/shared-components/svgs';
import jwtDecode from 'jwt-decode';
import PageAdsDialog from 'app/main/pages-page/PagesListing/PageAdsDialog';
import NoCreditDialog from 'app/shared-components/noCreditDialog';
import {useSnackbar} from 'notistack';
import {
	userTabState,
	setIsSuccessUpdateAdsFilter,
	setIsSuccessUpdateCollectionAdsFilter,
} from 'app/theme-layouts/store/internalTabSlice';
import {useUpdateUserTabMutation} from 'app/theme-layouts/layout1/api';

const StyledGrid = styled(Grid)(({theme}) => ({
	display: 'grid',
	gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
	[theme.breakpoints.up('sm')]: {
		gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
	},
	[theme.breakpoints.up('lg')]: {
		gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
	},
	gridGap: 0,
}));

var tempPage = 0,
	isLoadingtemp = true,
	tempInfiniteScroll = false,
	filterdFilterstemp,
	sortBytemp,
	sortDirectiontemp,
	favoritesOnlytemp,
	hiddenAdsOnlytemp,
	isResettemp,
	isContinuetemp = true;

const AdsCardGrid = React.memo(
	({index, currentCard, openSummaryModal, updateCardData, affiliateLink, onOpenPageModal, updatedSelectedFavAds, type, ...props}) => {
		return (
			<Grid item className="w-full pl-0" key={index}>
				<AdCard
					cardData={currentCard}
					index={index}
					fullView={false}
					openSummaryModal={openSummaryModal(currentCard)}
					partnerLink={affiliateLink}
					updateCardData={updateCardData(index)}
					updatedSelectedFavAds={updatedSelectedFavAds(index)}
					onOpenPageModal={onOpenPageModal(currentCard)}
					type={type}
					{...props}
				/>
			</Grid>
		);
	},
);

var itemsList = [];
const CardSection = ({selectedCard, setSelectedCard, affiliateLink, setAffiliateLink, type, collectionDataTemp}) => {
	const theme = useTheme();
	const matchesSM = useThemeMediaQuery((theme) => theme.breakpoints.down('sm'));
	const matchesMD = useThemeMediaQuery((theme) => theme.breakpoints.between('sm', 'md'));
	const matchesLG = useThemeMediaQuery((theme) => theme.breakpoints.between('md', 'lg'));
	const matchesXL = useThemeMediaQuery((theme) => theme.breakpoints.between('lg', 'xl'));

	const [updateUserTab, {isSuccess: updateIsSuccess, isError: updateIsError}] = useUpdateUserTabMutation();
	const {tempTabId, tempTabType, tabNumber} = useSelector(userTabState);

	const {enqueueSnackbar} = useSnackbar();
	const dispatch = useDispatch();
	const [isPageLoading, setIsPageLoading] = useState(true);
	const [isContinue, setIsContinue] = useState(true);
	const {showEuropeFilter, adminSelectedFavsAds, totalFavAdsCount} = useSelector(selectAdsState);
	const [message, setMessage] = useState(undefined);
	const adsFilters = useSelector(selectAdsFilters);
	const {infiniteScroll} = useSelector(selectAdsFilters);
	const [showResetFilter, setShowResetFilter] = useState(false);
	const [summaryCardInfo, setSummaryCardInfo] = useState({
		cardData: null,
		currentCard: 0,
	});
	const [isReset, setIsReset] = useState(0);
	const [showSummaryModal, setShowSummaryModal] = useState(0);
	const [clickUpDisplay, setClickUpDisplay] = useState('none');
	const [pageDialogState, setPageDialogState] = useState({
		visible: false,
		data: null,
	});
	const [showNoCreditDialog, setShowNoCreditDialog] = useState(false);
	// const [changed, setChanged] = useState(false)
	// const [oldAdsData, setOldAdsData] = useState([])

	const accessToken = localStorage.getItem('jwt_access_token');
	const parsedToken = jwtDecode(accessToken);
	const isAdminUnderUserMode = parsedToken.isAdminUnderUserMode;

	const userSlice = useSelector(selectUser);

	const filterdValues = filterUpdatedValues(adsFilterInitialState, adsFilters);
	let filterdFilters = filterMaxUpdatedValues(adsFilterInitialState, filterdValues, showEuropeFilter);

	if (filterdFilters.hasOwnProperty('advancedTechnologies')) {
		if (filterdFilters.advancedTechnologies.technologies.length == 0) delete filterdFilters.advancedTechnologies;
	}
	if (filterdFilters.hasOwnProperty('advancedCountries')) {
		if (filterdFilters.advancedCountries.countries.length == 0) delete filterdFilters.advancedCountries;
	}
	if (filterdFilters.hasOwnProperty('advancedLanguages')) {
		if (filterdFilters.advancedLanguages.languages.length == 0) delete filterdFilters.advancedLanguages;
	}
	if (filterdFilters.hasOwnProperty('advancedDisplayFormats')) {
		if (filterdFilters.advancedDisplayFormats.displayFormats.length == 0) delete filterdFilters.advancedDisplayFormats;
	}

	const {page, sortBy, sortDirection, favoritesOnly, hiddenAdsOnly, pageVariety} = adsFilters;

	tempInfiniteScroll = infiniteScroll;

	filterdFilterstemp = filterdFilters;
	sortBytemp = sortBy;
	sortDirectiontemp = sortDirection;
	favoritesOnlytemp = favoritesOnly;
	hiddenAdsOnlytemp = hiddenAdsOnly;
	isResettemp = isReset;

	isContinuetemp = isContinue;

	const [fetchAds, {data: adsProps, error, isLoading, isSuccess, isError, status}] = useFetchAdsMutation();
	const [
		favAdsToAdminApi,
		{data: favAdsToAdminRes, error: favAdsToAdminError, isLoading: isCloningFavAds, isSuccess: isSuccessCloningFavAds},
	] = useFavAdsToAdminApiMutation();
	const [favAdsCountApi, {data: favAdsCountRes, error: favAdsCountError, isLoading: isLoadingFavAdsCount, isSuccess: isSuccessFavAdsCount}] =
		useFavAdsCountApiMutation();
	const [localStorageValue, setLocalStorageValue] = useState(localStorage.getItem('afterlib-theme') || '');

	const handlePageChange = (page) => () => {
		tempPage = page;
		fetchAds({
			...filterdFilters,
			page: tempPage,
			sortBy,
			sortDirection,
			favoritesOnly,
			hiddenAdsOnly: type !== 'hiddenContent' ? false : true,
			isReset,
			pageVariety,
			tabId: tempTabId,
			collectionId: collectionDataTemp && collectionDataTemp.id,
			// storeLinks: collectionDataTemp && collectionDataTemp.links,
		});
		setIsPageLoading(true);
		setIsAdsLoading(true);
	};

	const handleClickUp = useCallback(() => {
		window.scrollTo({
			top: 0,
			behavior: 'smooth',
		});
	}, []);

	const addAdsPropsItems = (isAppending = true) => {
		if (!isAppending) itemsList = [];
		let newItems = adsProps?.items || [];
		for (let i = 0; i < newItems.length; i++) {
			itemsList.push({
				...newItems[i],
				isBlockedAd: newItems[i]?.sysStatus === 'REMOVED_LQ',
			});
		}
	};

	const handleClickInfiniteScroll = () => {
		if (window.scrollY === 0) setClickUpDisplay('none');
		else setClickUpDisplay('block');
		if (!tempInfiniteScroll || tempPage === 0) return;
		if (isLoadingtemp) {
			return;
		}
		if (!isContinuetemp) return;
		tempPage++;
		isLoadingtemp = true;
		fetchAds({
			...filterdFilterstemp,
			page: tempPage,
			sortBy: sortBytemp,
			sortDirection: sortDirectiontemp,
			favoritesOnly: favoritesOnlytemp,
			hiddenAdsOnly: type !== 'hiddenContent' ? false : true,
			isReset: isResettemp,
			pageVariety: pageVariety,
			tabId: tempTabId,
			collectionId: collectionDataTemp && collectionDataTemp.id,
			// storeLinks: collectionDataTemp && collectionDataTemp.links,
		});
		setIsPageLoading(true);
		setIsAdsLoading(true);
	};

	useEffect(() => {
		setTimeout(() => (isLoadingtemp = isPageLoading), 1000);
	});

	useEffect(() => {
		const accessToken = localStorage.getItem('jwt_access_token');
		const parsedToken = jwtDecode(accessToken);
		setAffiliateLink('/ref/' + parsedToken.partnerLink);
		const handleStorageChange = () => {
			setLocalStorageValue(localStorage.getItem('afterlib-theme') || '');
		};

		window.addEventListener('storage', handleStorageChange);

		const handleScroll = () => {
			// if (window.scrollY === 0) setClickUpDisplay('none');
			// else setClickUpDisplay('block');
			// if (!tempInfiniteScroll || tempPage === 0) return;
			// if (isLoadingtemp) {
			// 	return;
			// }
			// if (!isContinuetemp) return;
			// if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 600) {
			// 	tempPage++;
			// 	isLoadingtemp = true;
			// 	fetchAds({
			// 		...filterdFilterstemp,
			// 		page: tempPage,
			// 		sortBy: sortBytemp,
			// 		sortDirection: sortDirectiontemp,
			// 		favoritesOnly: favoritesOnlytemp,
			// 		hiddenAdsOnly: hiddenAdsOnlytemp,
			// 		isReset: isResettemp,
			// 		pageVariety: pageVariety,
			// 	});
			// 	setIsPageLoading(true);
			// 	setIsAdsLoading(true);
			// 	window.scrollTo(
			// 		0,
			// 		document.body.offsetHeight -
			// 			600 -
			// 			window.innerHeight -
			// 			Math.max(Number(document.getElementById('bottomNotificationBar').offsetHeight), 70) -
			// 			10,
			// 	);
			// }
		};

		window.addEventListener('scroll', handleScroll);
		return () => {
			window.removeEventListener('storage', handleStorageChange);
			window.removeEventListener('scroll', handleScroll);
		};
	}, []);

	useEffect(() => {
		if (status !== 'fulfilled' || adsProps === undefined) return;
		if (infiniteScroll && adsProps?.page === tempPage) {
			addAdsPropsItems(tempPage !== 1);
		} else if (!infiniteScroll) {
			addAdsPropsItems(false);
			window.scrollTo(0, 0);
		}
		// if (infiniteScroll && adsProps?.isContinue === true && adsProps?.items.length == 0) {
		// 	handlePageChange(tempPage + 1);
		// }
		setShowSummaryModal(0);

		setIsContinue(Boolean(adsProps?.isContinue));
		setIsPageLoading(false);
		setIsAdsLoading(false);
	}, [status, infiniteScroll]);

	useEffect(() => {
		if (isLoading) return;
		if (isError && !isLoading) {
			setMessage('Please refresh the page');
			if (error.status == 406) {
				if (error.data.data.dailyHourlyLimitReached) {
					setShowNoCreditDialog(true);
				}
				setMessage(error.data?.message);
			}
			setIsPageLoading(false);
			setIsAdsLoading(false);
			dispatch(setInfiniteScroll(false));
			// dispatch(setAdsData([]));
			itemsList = [];
			return () => {};
		}
		if (!isLoading && Boolean(adsProps) && adsProps?.items.length === 0) {
			if (!infiniteScroll) {
				setMessage("Oops, we couldn't find ads matching your filters");
				setShowResetFilter(true);
				// dispatch(setAdsData(adsProps));
				addAdsPropsItems(false);
			}
			return () => {};
		}
		if (isSuccess && !isLoading && Boolean(adsProps) && adsProps?.items.length > 0) {
			setMessage(undefined);
			// dispatch(setAdsData(adsProps));
			// addAdsPropsItems();
			setShowSummaryModal(0);
			// itemsList = [];

			if (!infiniteScroll) window.scroll(0, 0);

			if (collectionDataTemp && collectionDataTemp.id) {
				dispatch(setIsSuccessUpdateCollectionAdsFilter(true));
			} else dispatch(setIsSuccessUpdateAdsFilter(true));

			return () => {};
		}
	}, [isSuccess, isError, adsProps, isLoading]);

	useEffect(() => {
		tempPage = 1;
		fetchAds({
			...filterdFilters,
			page: tempPage,
			sortBy,
			sortDirection,
			favoritesOnly,
			hiddenAdsOnly: type !== 'hiddenContent' ? false : true,
			isReset,
			pageVariety,
			tabId: tempTabId,
			collectionId: collectionDataTemp && collectionDataTemp.id,
			// storeLinks: collectionDataTemp && collectionDataTemp.links,
		});
		if (favoritesOnly) {
			favAdsCountApi({});
		}
		setIsPageLoading(true);
		setIsContinue(true);
	}, [adsFilters]);

	// useEffect(() => {
	// 	if (infiniteScroll && !isPageLoading && document.documentElement.scrollHeight <= window.innerHeight && isContinue) {
	// 		handlePageChange(tempPage + 1)();
	// 	}
	// }, [isPageLoading]);

	useEffect(() => {
		if (infiniteScroll && !isContinue && itemsList.length === 0) {
			setMessage("Oops, we couldn't find ads matching your filters");
			setShowResetFilter(true);
		}
	}, [isContinue, itemsList]);

	useEffect(() => {
		if (
			(hiddenAdsOnly && itemsList.filter((ad) => ad.isHiddenAd || ad.isHiddenPage).length === 0) ||
			(favoritesOnly && itemsList.filter((ad) => ad.isFavoriteAd || ad.isFavoritePage).length === 0)
		) {
			setMessage("Oops, we couldn't find ads matching your filters");
			setShowResetFilter(true);
		}
	}, [isReset, hiddenAdsOnly, favoritesOnly]);

	useEffect(() => {
		if (isSuccessCloningFavAds) {
			enqueueSnackbar('Successfully cloned', {
				variant: 'success',
			});
		}
	}, [isCloningFavAds, isSuccessCloningFavAds, favAdsToAdminRes, favAdsToAdminError]);

	useEffect(() => {
		if (isSuccessFavAdsCount) {
			dispatch(setFavAdsCount(favAdsCountRes.data.count));
		}
	}, [isSuccessFavAdsCount, isLoadingFavAdsCount, favAdsCountError, favAdsCountRes]);

	const handleResetFilters = () => {
		setShowResetFilter(false);
		dispatch(resetFilters());
	};

	const openSummaryModal = useCallback(
		(cardData) => (currentCard) => {
			setSummaryCardInfo({
				cardData: cardData,
				currentCard: currentCard,
			});
			setShowSummaryModal((prev) => prev + 1);
		},
		[],
	);

	const updatedSelectedFavAds = useCallback(
		(index) => (adId, isSelected) => {
			dispatch(toggleAdminSelectedFavAds({adId, isSelected}));
		},
		[],
	);

	const updateCardData = useCallback(
		(index) =>
			(cardData, asSameinPage = false) => {
				const prevCardData = {...itemsList[index]};
				if (prevCardData?.isBannedSiteDomain != cardData?.isBannedSiteDomain && cardData.siteDomain) {
					itemsList.forEach(
						(item) =>
							item.siteDomain == cardData.siteDomain &&
							((item.isBannedSiteDomain = cardData?.isBannedSiteDomain), (item.siteStatus = cardData?.siteStatus)),
					);
				}
				if (prevCardData?.isRemovedPage != cardData?.isRemovedPage || asSameinPage) {
					itemsList.forEach((item) => {
						if (item.pageId == cardData.pageId) {
							item.isRemovedPage = cardData?.isRemovedPage;
							item.isBlockedAd = cardData?.isRemovedPage;
						}
					});
					setIsReset((prev) => 1 + prev);
					return;
				}
				if (prevCardData.isHiddenPage != cardData.isHiddenPage) {
					itemsList.forEach(
						(item) => item.pageId == cardData.pageId && ((item.isHiddenPage = cardData.isHiddenPage), (item.isHiddenAd = cardData.isHiddenPage)),
					);
				}
				if (prevCardData.isFavoritePage != cardData.isFavoritePage) {
					itemsList.forEach(
						(item) =>
							item.pageId == cardData.pageId && ((item.isFavoritePage = cardData.isFavoritePage), (item.isFavoriteAd = cardData.isFavoritePage)),
					);
				}
				if (cardData.applyAll == true && prevCardData.category != cardData.category) {
					itemsList.forEach((item) => item.pageId == cardData.pageId && (item.category = cardData.category));
				}
				if (
					prevCardData.isHiddenPage == cardData.isHiddenPage &&
					!hiddenAdsOnly &&
					prevCardData.isFavoritePage == cardData.isFavoritePage &&
					!favoritesOnly
				) {
					itemsList[index] = {...cardData};
				} else {
					itemsList[index] = {...itemsList[index]};
				}
				setIsReset((prev) => 1 + prev);
			},
		[],
	);

	const onOpenPageModal = useCallback(
		(cardData) => () => {
			setPageDialogState({open: true, data: cardData});
		},
		[],
	);

	const handleDialogClose = () => {
		setPageDialogState({open: false, data: null});
	};

	const handleCloseNoCreditDialog = () => {
		setShowNoCreditDialog(false);
	};
	if (isPageLoading && (!infiniteScroll || tempPage <= 1)) {
		return (
			<StyledGrid container spacing={2}>
				{Array(10)
					.fill('1')
					.map((val, idx) => (
						<Grid item className="w-full" key={idx}>
							<AdSkelton />
						</Grid>
					))}
			</StyledGrid>
		);
	}

	if (message) {
		// If there are more items to be loaded then add an extra row to hold a loading indicator.
		const columnsCount = matchesSM ? 1 : matchesMD ? 2 : matchesLG ? 3 : matchesXL ? 4 : 5;

		return (
			<Box className="flex items-center justify-center w-full space-x-10" style={{height: '70vh'}}>
				{showNoCreditDialog && (
					<NoCreditDialog
						open={showNoCreditDialog}
						subModel={5}
						handleCloseDialog={handleCloseNoCreditDialog}
						limitReached={true}
					></NoCreditDialog>
				)}
				{Array(columnsCount)
					.fill('1')
					.map((val, idx) => (
						<Box
							key={idx}
							className="flex-1"
							style={{
								background: isDarkMode() ? 'linear-gradient(#1D1D26 0%, #18191C 100%)' : 'linear-gradient(#ECEFF5 0%, #F5F5FA 100%)',
								height: '70vh',
							}}
						/>
					))}
				<Box style={{position: 'absolute', textAlign: 'center'}}>
					<Typography className="font-medium text-18">{message}</Typography>
					{showResetFilter && (
						<Button variant="contained" color="primary" onClick={handleResetFilters} className="mt-16">
							Reset all filters
						</Button>
					)}
				</Box>
			</Box>
		);
	}
	const handleUnselectAdminFavAds = () => {
		dispatch(resetAdminSelectedFavAds());
	};
	const handleCloneFavAdsToAdmin = () => {
		favAdsToAdminApi({
			adIds: adminSelectedFavsAds,
		});
	};
	const handleSelectAllAdminFavAds = () => {
		dispatch(selectAllAdminFavAds(itemsList.filter((ad) => ad.isFavoriteAd == true).map((ad) => ad.id)));
	};
	return (
		<Box id="ad-main-section-id" sx={{overflow: 'visible'}}>
			<StyledGrid container spacing={2}>
				{!message &&
					itemsList.map((cardData, index) => {
						const showAd =
							(!hiddenAdsOnly &&
								!favoritesOnly &&
								!cardData.isHiddenPage &&
								!cardData.isHiddenAd &&
								!cardData?.isBlockedAd &&
								!cardData?.isBannedSiteDomain) ||
							(hiddenAdsOnly && (cardData.isHiddenPage || cardData.isHiddenAd)) ||
							(favoritesOnly && (cardData.isFavoritePage || cardData.isFavoriteAd));
						if (hiddenAdsOnly && !showAd) return <></>;
						if (favoritesOnly && !showAd) return <></>;
						return (
							<AdsCardGrid
								key={index}
								showSelectableBox={!!adminSelectedFavsAds.length}
								isAdminSelectedFav={adminSelectedFavsAds.includes(cardData.id)}
								updatedSelectedFavAds={updatedSelectedFavAds}
								index={index}
								currentCard={cardData}
								openSummaryModal={openSummaryModal}
								affiliateLink={affiliateLink}
								updateCardData={updateCardData}
								onOpenPageModal={onOpenPageModal}
								showPageHide={!hiddenAdsOnly && cardData.isHiddenPage}
								showRemove={!hiddenAdsOnly && !cardData.isHiddenPage && cardData.isHiddenAd}
								showBlockedAd={cardData?.isBlockedAd}
								showAd={showAd}
								showRemovedAd={!hiddenAdsOnly}
								showBannedAd={!hiddenAdsOnly && cardData?.isBannedSiteDomain}
								isAdminUnderUserMode={isAdminUnderUserMode}
								selectedCard={selectedCard}
								setSelectedCard={setSelectedCard}
								type={type}
							/>
						);
					})}
			</StyledGrid>

			{!!adminSelectedFavsAds.length && isAdminUnderUserMode && (
				<Card className="fixed p-5 pt-6 top-[55px] left-[30%] w-[40%] rounded-32 flex flex-col items-center justify-center z-9999">
					<span className="font-500">
						You've selected
						<span className="text-[#15B725] mx-6">
							{adminSelectedFavsAds.length} / {totalFavAdsCount}
						</span>
						ads
					</span>
					<span>
						<Button onClick={handleSelectAllAdminFavAds}>Select All</Button>
						<Button onClick={handleUnselectAdminFavAds}>Unselect All</Button>
						<Button onClick={handleCloneFavAdsToAdmin}>Clone to Admin</Button>
					</span>
				</Card>
			)}
			{infiniteScroll ? (
				<Box
					className="text-center border rounded-12 font-bold text-14 py-8 mx-auto mt-16 cursor-pointer"
					sx={{
						maxWidth: '400px',
						color: '#242424',
						...(!isDarkMode() && {
							background: '#FFFFFF',
						}),
						...(isDarkMode() && {
							borderColor: '#FFFFFF',
							color: '#FFFFFF',
						}),
					}}
					onClick={handleClickInfiniteScroll}
				>
					{isPageLoading ? (
						<InfiniteScrollSpinner size={30} fill={isDarkMode() ? '#FFFFFF' : theme.palette.background.bg_color} />
					) : (
						'Load more ads'
					)}
				</Box>
			) : (
				<></>
			)}
			<Box className="flex justify-center" style={{marginTop: 20}}>
				{itemsList.length > 0 && !isLoading && isSuccess && !isError && !infiniteScroll && (
					<Box className="pagination flex items-center space-x-16" style={{marginBottom: 20}}>
						{/* <Button disabled={tempPage <= 1} onClick={handlePageChange(1)} sx={{minWidth: 32, padding: '6px'}}>
							<FirstPageIcon />
						</Button> */}
						<Box
							disabled={tempPage <= 1}
							onClick={handlePageChange(Math.max(1, tempPage - 1))}
							sx={{
								minWidth: 32,
								opacity: tempPage <= 1 ? 0.5 : 1,
								...(isDarkMode() && {
									borderColor: '#FFFFFF',
									color: '#FFFFFF',
								}),
							}}
							className="border cursor-pointer flex items-center justify-center rounded-8 pl-6 pr-16 py-8"
						>
							<ChevronLeftIcon />
							<Typography
								className="text-14 font-bold"
								color="background.bg_color"
								sx={{
									...(isDarkMode() && {
										color: '#FFFFFF',
									}),
								}}
							>
								Previous
							</Typography>
						</Box>
						<Box
							onClick={handlePageChange(tempPage + 1)}
							sx={{
								minWidth: 32,
								opacity: adsFilters.rowsPerPage > itemsList.length,
								...(isDarkMode() && {
									borderColor: '#FFFFFF',
								}),
							}}
							disabled={adsFilters.rowsPerPage > itemsList.length}
							className="border cursor-pointer flex items-center justify-center rounded-8 pl-16 pr-6 py-8"
						>
							<Typography
								className="text-14 font-bold"
								color="background.bg_color"
								sx={{
									...(isDarkMode() && {
										color: '#FFFFFF',
									}),
								}}
							>
								Next
							</Typography>
							<ChevronRightIcon />
						</Box>
					</Box>
				)}
			</Box>

			{/* <SummaryCardDialog
				key="card-dialog"
				id="card-dialog"
				cardData={summaryCardInfo.cardData}
				currentCard={summaryCardInfo.currentCard}
				showModal={showSummaryModal}
				partnerLink={affiliateLink}
			/> */}

			{/* Popup Pages page */}
			{pageDialogState.open && <PageAdsDialog state={pageDialogState} handleClose={handleDialogClose} />}

			{infiniteScroll && (
				<Fab
					color="secondary"
					size="small"
					sx={{
						position: 'fixed',
						left: '60px',
						top: window.innerHeight - 50,
						display: clickUpDisplay,
					}}
					onClick={handleClickUp}
				>
					<UpIcon />
				</Fab>
			)}
		</Box>
	);
};

export default React.memo(CardSection);
