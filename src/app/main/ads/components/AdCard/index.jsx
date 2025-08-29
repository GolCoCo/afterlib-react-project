import {Box, Card, CardContent, Divider, Skeleton, styled, Typography, Grid, Popover} from '@mui/material';
import {useTheme} from '@mui/material/styles';
import React, {useEffect, useState, useRef} from 'react';
import {useSnackbar} from 'notistack';
import {
	ActiveAdsMovePercent,
	AudienceAge,
	AudienceGender,
	AudienceReachMovePercent,
	TrendFactorCount,
	PerformanceAdsCount,
	CountryCount,
	SocialLinksCount,
	AdCardContentFooter,
} from './CardComponents';
import {useDispatch, useSelector} from 'react-redux';
import {cancelRemoveAds, selectAdsState} from '../../store/adsSlice';
import {selectAdsFilters} from '../../store/filterSlice';
import LazyLoad from 'react-lazyload';
import {
	useHideAdsApiMutation,
	useHidePageAdsApiMutation,
	useAdminBanWebsiteMutation,
	useAdminCancelRemovePageAndAdsMutation,
	useFavAdsApiMutation,
	useFavPageApiMutation,
	useAdminCancelBlockAdMutation,
} from '../../api';
import {toggleHideAds, toggleHideAdsPage, toggleBannedWebsite} from '../../store/adsSlice';
import websiteList from 'app/shared-components/static/websiteList';
import {selectUserEmail} from 'app/store/userSlice';
import {borderColor} from '@mui/system';
import jwtDecode from 'jwt-decode';
import {BellIcon, MoreHorizentalIcon, SquareBoxIcon} from 'app/shared-components/svgs';
import AdContextMenu from './AdContextMenu';
import { isDarkMode, saveActiveItem } from 'app/utils/index';
import {
	AdMenuHiddenEyeIcon,
} from 'app/shared-components/svgs';
import {
	userTabState,
	setTempTab,
	setActiveMenu,
} from 'app/theme-layouts/store/internalTabSlice';
import {useAddUserTabMutation} from 'app/theme-layouts/layout1/api';
import { changeIsOpenSuccessToast } from '../../../meta-page/store/metaPageSlice';
import AdOptions from './AdOptions';
import {StyledMenu} from 'app/shared-components/StyleMenuComponents';
import {useSaveAdCollectionMutation} from '../../api';
import {SaveToCollectionPopover} from 'app/shared-components/SaveToCollectionPopover';

const StyledCard = styled(Card)(({theme, full_view, isSelected = false}) => ({
	borderRadius: '8px',
	border: isSelected ? '2px solid #58CF8E' : `1px solid ${theme.palette.text.primary_5}`,
	boxShadow: 'none',
	width: '100%',
	margin: 'auto',
	position: 'relative',
	overflow: 'visible',
	[theme.breakpoints.up('sm')]: {
		textAlign: 'center',
		width: '100%%',
		margin: 'auto',
	},

	// Media query for screens that are at least 'md' (medium) size
	[theme.breakpoints.up('md')]: {
		width: '100%',
	},

	// Media query for screens that are at least 'lg' (large) size
	[theme.breakpoints.up('lg')]: {
		width: '100%',
	},
	[theme.breakpoints.up('xl')]: {
		width: '100%',
	},

	// hover
	'&.clickable': {
		cursor: 'pointer',
	},
	'&.clickable:hover': {
		border: '1.5px solid #BFBFBF',
		boxShadow: '0px 4px 6px 0px rgba(10, 19, 53, 0.12)',
		// clickable icon
		'& .click-icon-bar:after': {
			content:
				"url('data:image/svg+xml,%3Csvg%20%20%20%20%20%20%20width%3D%228%22%20%20%20%20%20%20%20height%3D%228%22%20%20%20%20%20%20%20viewBox%3D%220%200%208%209%22%20%20%20%20%20%20%20fill%3D%22none%22%20%20%20%20%20%20%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20%20%20%20%3E%3Cpath%20%20%20%20%20%20%20%20%20d%3D%22M2.5%200.5V0.5C1.39543%200.5%200.5%201.39543%200.5%202.5V2.5M2.5%207.5V7.5C1.39543%207.5%200.5%206.60457%200.5%205.5V5.5M5.5%200.5V0.5C6.60457%200.5%207.5%201.39543%207.5%202.5V2.5M5.5%207.5V7.5C6.60457%207.5%207.5%206.60457%207.5%205.5V5.5%22%20%20%20%20%20%20%20%20%20stroke%3D%22%233E3E66%22%20%20%20%20%20%20%20%20%20strokeLinecap%3D%22round%22%20%20%20%20%20%20%20%20strokeLinejoin%3D%22round%22%20%20%20%20%20%20%2F%3E%3C%2Fsvg%3E')",
			position: 'absolute',
			right: -10,
			top: -10,
			display: 'flex',
			width: 20,
			height: 20,
			borderRadius: '50%',
			background: 'white', //theme.palette.background.default,
			alignItems: 'center',
			justifyContent: 'center',
			border: '1px solid ' + theme.palette.text.primary_10,
		},
	},
}));

const AdCard = React.memo(
	({
		cardData,
		index,
		fullView,
		popoverView,
		chartView,
		openSummaryModal,
		isSharableAd = false,
		partnerLink,
		offset = [-150, 0],
		updateCardData,
		onOpenPageModal,
		showPageHide,
		showRemove,
		showAd,
		showRemovedAd,
		showBlockedAd,
		showBannedAd,
		isAdminSelectedFav,
		updatedSelectedFavAds,
		showSelectableBox,
		isAdminUnderUserMode,
		selectedCard,
		setSelectedCard,
		type,
	}) => {
		// const { hiddenAds, hiddenAdsPage, removedAds, bannedAds } =
		//   useSelector(selectAdsState);
		const {cardComponentStatus} = useSelector(selectAdsState);
		const {hiddenAdsOnly} = useSelector(selectAdsFilters);
		const email = useSelector(selectUserEmail);
		const dispatch = useDispatch();
		const {enqueueSnackbar} = useSnackbar();
		const theme = useTheme();
		const cardRef = useRef(null);
		const [anchorEl, setAnchorEl] = useState(null);
		const open = Boolean(anchorEl);

		// hide ads api
		const [hideAdsApi, {isLoading: isLoadingHideAds, isSuccess: isSuccessHideAds}] = useHideAdsApiMutation();
		const [hidePageAdsApi, {isLoading: isLoadingHideAdsPage, isSuccess: isSuccessHideAdsPage}] = useHidePageAdsApiMutation();
		const [adminBanWebsite, {isLoading: isLoadingBanWebsite, isSuccess: isSuccessBanWebsite}] = useAdminBanWebsiteMutation();

		const [adminCancelRemovePageAndAds, {isLoading: isLoadingCancelRemovePage, isSuccess: isSuccessCancelRemovePage}] =
			useAdminCancelRemovePageAndAdsMutation();

		// fav ads api
		const [favAdsApi, {isLoading: isLoadingFavAds, isSuccess: isSuccessFavAds, data: favAdsApiRes, error: favAdsApiError}] =
			useFavAdsApiMutation();
		// fav page api
		const [favPageApi, {isLoading: isLoadingFavPage, isSuccess: isSuccessPageAds, data: favPageApiRes, error: favPageApiError}] =
			useFavPageApiMutation();

		const [adminCancelBlockAd, {isLoading: isLoadingCancelBlockAd, isSuccess: isSuccessCancelBlockAd}] = useAdminCancelBlockAdMutation();
		const [contextMenu, setContextMenu] = useState(null);
		const {isExistingSingleTabArray} = useSelector(userTabState);
		const [addUserTab, {data: addTabData, isSuccess: addTabIsSuccsess, isError: addTabIsError}] = useAddUserTabMutation();
		const anchorElRefSaveCollection = useRef(null);
		const [anchorElSaveCollection, setAnchorElSaveCollection] = useState(null);
		const openSaveCollection = Boolean(anchorElSaveCollection);
		const [isSelected, setIsSelected] = useState(false);
		const [itemList, setItemList] = useState([]);
		const [saveAdCollection, {data, isSuccess}] = useSaveAdCollectionMutation();

		// add hidden page id into store
		useEffect(() => {
			if (isSuccessHideAds) {
				updateCardData({...cardData, isHiddenAd: false});
				dispatch(toggleHideAds(cardData.id));
				dispatch(changeIsOpenSuccessToast(true));
			}
		}, [isSuccessHideAds]);

		useEffect(() => {
			if (isSuccessHideAdsPage) {
				updateCardData({...cardData, isHiddenPage: false});
				dispatch(toggleHideAdsPage(cardData.pageId));
				dispatch(changeIsOpenSuccessToast(true));
			}
		}, [isSuccessHideAdsPage]);

		useEffect(() => {
			if (isSuccessCancelBlockAd) {
				updateCardData({...cardData, isBlockedAd: false});
			}
		}, [isSuccessCancelBlockAd]);

		useEffect(() => {
			if (isSuccessCancelRemovePage) {
				enqueueSnackbar('All ads in page have been restored successfully!', {
					variant: 'success',
				});
				updateCardData({...cardData, isRemovedPage: false, isBlockedAd: false}, true);
			}
		}, [isSuccessCancelRemovePage]);

		useEffect(() => {
			if (isSuccessBanWebsite) {
				updateCardData({
					...cardData,
					isBannedSiteDomain: false,
				});
				// dispatch(
				//   toggleBannedWebsite({
				//     siteDomain: cardData.siteDomain,
				//     siteStatus: "",
				//   })
				// );
			}
		}, [isSuccessBanWebsite]);

		// add favourite ads id into store
		useEffect(() => {
			if (isSuccessFavAds) {
				updateCardData({...cardData, isFavoriteAd: !cardData.isFavoriteAd});
				// dispatch(toggleSaveAds(cardData.id));
			} else {
				if (favAdsApiError) {
					enqueueSnackbar(favAdsApiError.message, {
						variant: 'warning',
					});
				}
			}
		}, [isLoadingFavAds, isSuccessFavAds, favAdsApiRes, favAdsApiError]);
		// add favourite page id into store
		useEffect(() => {
			if (isSuccessPageAds) {
				updateCardData({
					...cardData,
					isFavoritePage: !cardData.isFavoritePage,
				});
				// dispatch(toggleSaveAdsPage(cardData.pageId));
			} else {
				if (favPageApiError && !favPageApiError.success) {
					enqueueSnackbar(favPageApiError.message, {
						variant: 'warning',
					});
				}
			}
		}, [isLoadingFavPage, isSuccessPageAds, favPageApiRes, favPageApiError]);

		const handleCancelHideAds = (e) => {
			e.preventDefault();
			hideAdsApi({
				adId: cardData.id,
				hideAd: false,
			});
		};

		const handleCancelBlockAd = (e) => {
			e.preventDefault();
			adminCancelBlockAd({
				adId: cardData.id,
			});
		};

		const handleCancelRemovePage = (e) => {
			e.preventDefault();
			adminCancelRemovePageAndAds(cardData.pageId);
		};

		const handleCancelBanWebsite = () => {
			// const result = bannedAds.find(
			//   (item) => item.siteDomain === cardData.siteDomain
			// );
			adminBanWebsite({
				site_domain: cardData.siteDomain,
				site_status: cardData?.siteStatus ?? 'BANNED', //result.siteStatus,
			});
		};

		const handleCancelHideAdsPage = (e) => {
			e.preventDefault(e);
			hidePageAdsApi({
				page_ID: cardData.pageId,
				hidePageAd: false,
			});

			// dispatch(toggleHideAdsPage(cardData.pageId));
		};

		const isValidAdSpend = cardData.adSpendMin && cardData.adSpendMax && cardData.adSpendMin > 0 && cardData.adSpendMax > 0;
		const isValidRevenue = false;

		const onClickCard = () => {
			setSelectedCard(cardData);
			!window.getSelection().toString() && !isSharableAd && !fullView && openSummaryModal && showAd && openSummaryModal(0);
		};

		const handleFavClick = (e) => {
			e.stopPropagation();

			if (cardData.isFavoriteAd || cardData.isFavoritePage) {
				if (cardData.isFavoriteAd) {
					favAdsApi({
						adId: cardData.id,
						saveAd: false,
					});
				}

				if (!cardData.isFavoriteAd && cardData.isFavoritePage) {
					favPageApi({
						page_ID: cardData.pageId,
						savePage: false,
					});
				}
			} else {
				favAdsApi({
					adId: cardData.id,
					saveAd: true,
				});
			}
		};

		const [showSelectBox, setShowSelectBox] = useState(false);
		const handleMouseEnter = () => {
			setShowSelectBox(true);
		};

		const handleMouseLeave = () => {
			setShowSelectBox(false);
		};

		const handleSelectAsFav = (e) => {
			e.stopPropagation();
			updatedSelectedFavAds(cardData.id, isAdminSelectedFav ? false : true);
		};

		const handleContextMenu = (event) => {
			event.preventDefault();
			const card = cardRef.current;
			let top = 0,
				left = 0;
			if (card) {
				top = card.getBoundingClientRect().top;
				left = card.getBoundingClientRect().left;
			}
			setContextMenu({
				mouseX: event.clientX - card.getBoundingClientRect().left,
				mouseY: event.clientY - card.getBoundingClientRect().top,
			});
		};
		const handleContextMenuClose = () => {
			setContextMenu(null);
		};

		const toggleMoreOptionsOpen = (event) => {
			event.stopPropagation();
			setAnchorEl(event.currentTarget);
		};
		const toggleMoreOptionsClose = (event) => {
			event.stopPropagation();
			setAnchorEl(null);
		};

		const handleClickSaveCollection = (e) => {
			e.stopPropagation();
			setAnchorElSaveCollection(anchorElRefSaveCollection.current);
		};
	
		const handleCloseSaveCollection = () => {
			setAnchorElSaveCollection(null);
		};

		return (
			// <LazyLoad offset={offset} scrollContainer=".FusePageSimple-content">
			<>
				{type == 'adsLibrary' && showPageHide && type !== "hiddenContent" && (
					<StyledCard className={!isSharableAd && !fullView ? 'clickable' : ''}>
						<Box className="flex items-center justify-center" style={{height: 645}}>
							<Box>
								<Typography className="text-14 font-400">Page hidden from feed</Typography>
								<Typography className="mt-16 font-medium cursor-pointer text-14" color="cta.main" onClick={handleCancelHideAdsPage}>
									Undo
								</Typography>
							</Box>
						</Box>
					</StyledCard>
				)}
				{showRemove && type !== "hiddenContent" && (
					<StyledCard className={!isSharableAd && !fullView ? 'clickable' : ''}>
						<Box className="flex items-center justify-center" style={{height: 645}}>
							<Box>
								<Typography className="text-14 font-400">Ad hidden from feed</Typography>
								<Typography className="mt-16 font-medium cursor-pointer text-14" color="cta.main" onClick={handleCancelHideAds}>
									Undo
								</Typography>
							</Box>
						</Box>
					</StyledCard>
				)}
				{showBlockedAd && (
					<StyledCard className={!isSharableAd && !fullView ? 'clickable' : ''}>
						<Box className="flex items-center justify-center" style={{height: 645}}>
							<Box>
								<Typography className="text-14 font-bold">Ad blocked</Typography>
								<Box>
									<Typography className="mt-16 font-medium cursor-pointer text-14" color="cta.main" onClick={handleCancelBlockAd}>
										Undo
									</Typography>
									<Typography className="mt-16 font-medium cursor-pointer text-14" color="cta.main" onClick={handleCancelRemovePage}>
										Undo All
									</Typography>
								</Box>
							</Box>
						</Box>
					</StyledCard>
				)}
				{showBannedAd && (
					<StyledCard className={!isSharableAd && !fullView ? 'clickable' : ''}>
						<Box className="flex items-center justify-center" style={{height: 645}}>
							<Box>
								<Typography className="text-14 font-bold">All the ads from this advertisers is banned</Typography>
								<Typography className="mt-16 font-medium cursor-pointer text-14" color="cta.main" onClick={handleCancelBanWebsite}>
									Undo
								</Typography>
							</Box>
						</Box>
					</StyledCard>
				)}
				{((showAd && type !== "hiddenContent") || (!showAd && type === "hiddenContent") ) && (
					<StyledCard
						ref={cardRef}
						onClick={onClickCard}
						className={!isSharableAd && !fullView ? 'clickable' : ''}
						onMouseEnter={handleMouseEnter}
						onMouseLeave={handleMouseLeave}
						isSelected={selectedCard ? selectedCard.id === cardData.id : false}
						onContextMenu={handleContextMenu}
					>
						{email === 's.ahmedan@hotmail.com' && (
							<Box className="absolute -top-20 -left-20 w-40 h-40 z-20" onClick={handleFavClick}>
								{cardData.isFavoriteAd || cardData.isFavoritePage ? (
									<img src="assets/afterlib/images/ads-images/heart-fill.svg" alt="F" />
								) : (
									<img src="assets/afterlib/images/ads-images/heart-outline.svg" alt="U" />
								)}
							</Box>
						)}
						{(showSelectableBox || showSelectBox) && cardData.isFavoriteAd && isAdminUnderUserMode && (
							<div
								onClick={handleSelectAsFav}
								className={`w-[14px] h-[14px] absolute top-[-7px] left-[-7px] ${
									isAdminSelectedFav
										? 'bg-[#15B725] border-[#15B725] shadow-1 hover:bg-[#3baf46] hover:border-[#4abb55]'
										: 'bg-white border-[#dfdfdf]'
								} rounded-[50%]  border-1 transition-all`}
							></div>
						)}
						<Grid container spacing={1} className="px-8">
							<Grid item xs={12} sm={cardComponentStatus.showCountries ? 6 : 12}>
								{cardComponentStatus.showActiveAds && (
									<Box className="pt-8 click-icon-bar">
										<ActiveAdsMovePercent index={index} cardData={cardData} fullView={fullView} />
									</Box>
								)}
							</Grid>
							<Grid item xs={12} sm={cardComponentStatus.showActiveAds ? 6 : 12}>
								{cardComponentStatus.showCountries && (
									<Box className="pt-8 click-icon-bar">
										{Boolean(cardData.country) && Array.isArray(cardData.country) && <CountryCount cardData={cardData} />}
									</Box>
								)}
							</Grid>
						</Grid>

						<Grid container spacing={1} className="px-8">
							<Grid item xs={12} sm={isValidAdSpend || (isValidRevenue && cardComponentStatus.showEstimatedAdSpent) ? 6 : 12}>
								{cardData.audienceReach != null && cardComponentStatus.showAudienceReach && (
									<Box className="pt-8 click-icon-bar">
										<AudienceReachMovePercent
											index={index}
											cardData={cardData}
											fullView={fullView}
											className={isValidAdSpend || isValidRevenue ? 'v-top rounded-8 p-6' : 'v-full rounded-8 p-6'}
										/>
									</Box>
								)}
							</Grid>
							<Grid item xs={12} sm={cardData.audienceReach != null && cardComponentStatus.showAudienceReach ? 6 : 12}>
								{(isValidAdSpend || isValidRevenue) && cardComponentStatus.showEstimatedAdSpent && (
									<Box className="pt-8 click-icon-bar">
										{isValidAdSpend && (
											<AudienceReachMovePercent
												index={index}
												cardData={cardData}
												fullView={fullView}
												reachType="spend"
												className={isValidRevenue ? 'h-left rounded-8 p-6' : 'h-full rounded-8 p-6'}
											/>
										)}
										{isValidRevenue && (
											<AudienceReachMovePercent
												index={index}
												cardData={cardData}
												fullView={fullView}
												reachType="revenue"
												className={isValidAdSpend ? 'h-right rounded-8' : 'h-full rounded-8'}
											/>
										)}
									</Box>
								)}
							</Grid>
						</Grid>
						<Divider
							sx={{
								marginTop: '8px',
								borderColor: 'primary.light',
							}}
						/>
						<AdCardContentFooter
							index={index}
							cardData={cardData}
							fullView={fullView}
							popoverView={popoverView}
							isSharable={isSharableAd}
							partnerLink={partnerLink}
							updateCardData={updateCardData}
							onOpenPageModal={onOpenPageModal}
							showPageDetails={cardComponentStatus.showPageDetails}
							showMedia={cardComponentStatus.showMedia}
							showCreationDate={cardComponentStatus.showCreationDate}
							showCopywrite={cardComponentStatus.showCopywrite}
						/>
						<Grid container spacing={1} className="p-6">
							{cardComponentStatus.showEfficiency && (
								<Grid item xs={12} sm={cardComponentStatus.showTrend ? 6 : 12}>
									<PerformanceAdsCount cardData={cardData} />
								</Grid>
							)}
							{cardComponentStatus.showTrend && (
								<Grid item xs={12} sm={cardComponentStatus.showEfficiency ? 6 : 12}>
									<TrendFactorCount cardData={cardData} />
								</Grid>
							)}
						</Grid>
						<Divider
							sx={{
								borderColor: 'primary.light',
							}}
						/>
						<Grid
							container
							spacing={1}
							className="p-6"
							onContextMenu={(event) => {
								event.stopPropagation();
							}}
						>
							<Grid item xs={2}>
								<Box
									className="flex items-center justify-center py-8 border cursor-pointer rounded-8"
									sx={{background: isDarkMode() ? '#232335' : '#242424'}}
								>
									<BellIcon stroke="#FFFFFF" />
								</Box>
							</Grid>
							<Grid item xs={8}>
								<Box
									className="flex items-center justify-center py-8 h-full border cursor-pointer rounded-8"
									sx={{background: isDarkMode() ? '#232335' : '#242424', color: '#FFFFFF'}}
									ref={anchorElRefSaveCollection}
									onClick={(e) => handleClickSaveCollection(e)}
								>
									<SquareBoxIcon stroke="#FFFFFF" />
									<Typography className="font-500 text-12 pl-4">Save to collection</Typography>
								</Box>
							</Grid>
							<Grid item xs={2}>
								<Box
									className="flex items-center justify-center py-8 h-full border cursor-pointer rounded-8"
									sx={{background: isDarkMode() ? '#232335' : '#242424'}}
									onClick={toggleMoreOptionsOpen}
								>
									<MoreHorizentalIcon stroke="#FFFFFF" />
									<StyledMenu
										id="page-more-menu"
										anchorEl={anchorEl}
										open={open}
										onClose={toggleMoreOptionsClose}
										anchorOrigin={{
											vertical: 'bottom',
											horizontal: 'right',
										}}
										transformOrigin={{
											vertical: 'top',
											horizontal: 'left',
										}}
										MenuListProps={{
											'aria-labelledby': 'add-filter-button',
										}}
									>
										<AdOptions cardData={cardData} partnerLink={partnerLink} />
									</StyledMenu>
								</Box>
							</Grid>
						</Grid>
						{contextMenu && (
							<AdContextMenu
								mouseX={contextMenu.mouseX}
								mouseY={contextMenu.mouseY}
								cardData={cardData}
								isSharable={isSharableAd}
								fullView={fullView}
								partnerLink={partnerLink}
								updateCardData={updateCardData}
								onClose={handleContextMenuClose}
							/>
						)}
					</StyledCard>
				)}
				<Popover
					id="menu"
					anchorEl={anchorElSaveCollection}
					open={openSaveCollection}
					onClose={handleCloseSaveCollection}
					anchorOrigin={{
						vertical: 'top',
						horizontal: 'right',
					}}
					sx={{
						left: 50,
					}}
				>
					<SaveToCollectionPopover type="ads" activeId={cardData.id} handleClose={handleCloseSaveCollection} />
				</Popover>
			</>
			// </LazyLoad>
		);
	},
);

export const AdSkelton = () => {
	return (
		<StyledCard>
			<Box className="flex px-12 py-10 space-x-4">
				<Skeleton variant="rounded" className="h-24 w-60" />
				<Skeleton variant="rounded" className="h-24 w-60" />
				<Skeleton variant="rounded" className="h-24 w-60" />
			</Box>
			<Box className="flex px-12 mt-4 space-x-4">
				<Skeleton variant="rounded" className="h-24 w-72" />
				<Skeleton variant="rounded" className="h-24 w-72" />
			</Box>
			<Box className="px-12">
				<Skeleton variant="rectangular" className="w-8/12 h-14 mt-9" />
			</Box>
			<Skeleton variant="rectangular" className="h-1 my-12" />
			<CardContent className="px-0">
				<Box className="flex justify-between px-12">
					<Box className="flex items-center w-full space-x-12">
						<Skeleton variant="rounded" className="w-40 h-40" />
						<Skeleton variant="rectangular" className="w-8/12 h-16" />
					</Box>
					<Skeleton variant="rectangular" className="w-20 h-20 my-24" />
				</Box>
				<Box className="px-12 mb-24">
					<Skeleton variant="rectangular" className="w-full h-12 mb-10" />
					<Skeleton variant="rectangular" className="w-full h-12 mb-10" />
					<Skeleton variant="rectangular" className="w-full h-12 mb-10" />
				</Box>
				<Skeleton variant="rectangular" className="w-full h-224" />
				<Box className="flex justify-between px-12 mt-16">
					<Box className="w-10/12">
						<Skeleton variant="rectangular" className="w-full h-12 mb-4" />
						<Skeleton variant="rectangular" className="w-full h-12 mb-4" />
						<Skeleton variant="rectangular" className="w-full h-12 mb-4" />
					</Box>
					<Skeleton variant="rectangular" className="w-20 h-20 my-24" />
				</Box>
			</CardContent>
		</StyledCard>
	);
};

export default AdCard;
