import React, {useEffect, useState, useRef} from 'react';
import {IconButton, Box, styled, Tooltip, Typography, Button, Divider, Popover, List, ListItem, ListItemText} from '@mui/material';
import {
	AdMenuHiddenEyeIcon,
	MoreHorizentalIcon,
	OuterSiteLinkIcon,
	StarFilledIcon,
	StarIcon,
	DeleteIcon,
	DuplicationIcon,
	ArrowForwardIcon,
	HideMetaPageIcon,
	CursorFilterIcon,
	ItemUncheckedIcon,
	ItemCheckedIcon,
} from 'app/shared-components/svgs';
import {useDispatch, useSelector} from 'react-redux';
import {selectIsAdmin} from 'app/store/userSlice';
import {
	useFavAdsApiMutation,
	useFavPageApiMutation,
	useRemovePageAdsApiMutation,
	useHideAdsApiMutation,
	useHidePageAdsApiMutation,
	useAdminRemovePageAndAdsMutation,
	useAdminBanWebsiteMutation,
	useAdminUpdateCategoryMutation,
	useAdminBlockAdMutation,
} from '../../api';
import {
	addDeletedPages,
	toggleSaveAds,
	toggleSaveAdsPage,
	selectAdsState,
	toggleHideAds,
	toggleHideAdsPage,
	removedAds,
	toggleBannedWebsite,
} from '../../store/adsSlice';
import {selectAdsFilters} from '../../store/filterSlice';
import {StyledIconButton} from './CardComponents';
import BlockIcon from '@mui/icons-material/Block';
import DownloadMediaButton from 'app/shared-components/DownloadMediaButton';
import {ThemeColor, ThemeConfigColor, categoryList} from '../Filters/util';
import {useTheme} from '@mui/material/styles';
import {useSnackbar} from 'notistack';
import jwtDecode from 'jwt-decode';
import {generateSharableAdLink} from 'app/utils/index';
import StyledUrlBox from 'app/shared-components/StyledUrlBox';
import StyledTooltip from 'app/shared-components/StyledMuiTooltip';

const StyledPopover = styled(Popover)(({theme}) => ({
	zIndex: 1500,
	'& .MuiPopover-root': {
		width: 'fit-content',
	},
	'& .MuiPaper-root': {
		padding: '10px',
		minWidth: '310px',
		maxWidth: '310px',
	},
	'& .caption': {
		color: '#AAA',
	},
	'& .menu-item-hover': {
		marginLeft: -8,
		marginRight: -8,
		paddingLeft: 8,
		paddingRight: 8,
	},
	'& .menu-item-hover.hide-item': {
		marginLeft: 0,
		marginRight: 0,
		paddingLeft: 10,
		paddingRight: 10,
	},
	'& .menu-item-hover:hover': {
		background: theme.palette.text.primary_10,
	},
}));

const StyledButton = styled(Button)(({theme}) => ({
	color: theme.palette.text.priamry_30,
	'&:hover': {
		boxShadow: 'none',
	},
}));

const CategoryPopup = ({anchorEl, open, onClose, onSelect, selectedCategory}) => {
	const theme = useTheme();
	const [currentCategory, setCurrentCategory] = useState(selectedCategory);

	return (
		<Popover
			open={open}
			onClose={onClose}
			anchorEl={anchorEl}
			anchorOrigin={{
				vertical: 'bottom',
				horizontal: 'right',
			}}
			transformOrigin={{
				vertical: 'top',
				horizontal: 'left',
			}}
			style={{zIndex: 1400}}
		>
			<List>
				{categoryList.map((category) => (
					<ListItem button key={category.id} onClick={() => setCurrentCategory(category.name)} className="py-2">
						<ListItemText primary={category.label} className="mr-4" />
						{category.name?.toLowerCase() == currentCategory?.toLowerCase() ? <ItemCheckedIcon /> : <ItemUncheckedIcon />}
					</ListItem>
				))}
			</List>
			<Box className="flex items-center justify-between p-12 space-x-8">
				<StyledButton fullWidth color="primary" variant="contained" className="btn-default" onClick={onClose}>
					Cancel
				</StyledButton>
				<Button color="cta" variant="contained" fullWidth onClick={() => onSelect(currentCategory)}>
					Apply
				</Button>
				<StyledTooltip title="Apply all ads of current pages" arrow>
					<Button color="cta" variant="contained" fullWidth onClick={() => onSelect(currentCategory, true)}>
						Apply(all)
					</Button>
				</StyledTooltip>
			</Box>
		</Popover>
	);
};

const AdminCategory = ({cardData, adminUpdateCategory, isLoadingUpdateCategory, updateCardData}) => {
	const [isPopupOpen, setPopupOpen] = useState(false);
	const [selectedCategory, setSelectedCategory] = useState(cardData?.category);
	const [anchorEl, setAnchorEl] = useState(null);

	const handleButtonClick = (event) => {
		setPopupOpen(true);
		setAnchorEl(event.currentTarget);
	};

	const handlePopupClose = () => {
		setPopupOpen(false);
	};

	const handleCategorySelect = (category, applyAll = false) => {
		setSelectedCategory(category);
		setPopupOpen(false);
		adminUpdateCategory({
			adId: cardData.id,
			category: category.toUpperCase(),
			applyAll: applyAll,
		});
		updateCardData({...cardData, category: category, applyAll});
	};

	return (
		<>
			<Box className="flex items-center justify-between w-full p-8 cursor-pointer menu-item-hover hide-item" onClick={handleButtonClick}>
				<Box className="flex items-center justify-start">
					<CursorFilterIcon />
					<Typography className="ml-8 font-medium" color="text.primary">
						{isLoadingUpdateCategory
							? 'Updating...'
							: categoryList.find((category) => category.name && selectedCategory && category.name.toLowerCase() == selectedCategory.toLowerCase())
							? `Current Category: ${
									categoryList.find((category) => category.name && selectedCategory && category.name.toLowerCase() == selectedCategory.toLowerCase())
										.label
							  }`
							: 'Current Category: undefined'}
					</Typography>
				</Box>
				<ArrowForwardIcon />
			</Box>
			<CategoryPopup
				open={isPopupOpen}
				anchorEl={anchorEl}
				onClose={handlePopupClose}
				onSelect={handleCategorySelect}
				selectedCategory={selectedCategory}
			/>
		</>
	);
};

export default function AdDetailMenu({index, cardData, isSharable, fullView, partnerLink, updateCardData}) {
	const {hiddenAdsOnly} = useSelector(selectAdsFilters);

	const {enqueueSnackbar} = useSnackbar();

	const [anchorEl, setAnchorEl] = useState(null);
	const isHidden = cardData.isHiddenAd;
	const isHiddenPage = cardData.isHiddenPage;
	const isSaved = cardData.isFavoriteAd;
	const isSavedPage = cardData.isFavoritePage;
	const dispatch = useDispatch();
	const theme = useTheme();

	const [linkTooltip, setLinkTooltip] = useState(null);
	const [sharableLink, setSharableLink] = useState('');
	const copyIconRef = useRef();

	var isAdmin = false;
	if (!isSharable) {
		const accessToken = localStorage.getItem('jwt_access_token');
		const parsedToken = jwtDecode(accessToken);
		isAdmin = parsedToken.isAdmin;
	}
	// active states for ads and pages
	const open = Boolean(anchorEl);
	// admin remove Ads and Page
	const [adminRemovePageAndAds, {isLoading: isLoadingRemovePageAndAds, isSuccess: isSuccessRemovePageAndAds}] =
		useAdminRemovePageAndAdsMutation();

	const [adminBanWebsite, {isLoading: isLoadingBanWebsite, isSuccess: isSuccessBanWebsite, data: responseData}] =
		useAdminBanWebsiteMutation();
	// remove page api
	const [removePageAPI, {isLoading, isSuccess}] = useRemovePageAdsApiMutation();
	// fav ads api
	const [favAdsApi, {isLoading: isLoadingFavAds, isSuccess: isSuccessFavAds, data: favAdsApiRes, error: favAdsApiError}] = useFavAdsApiMutation();
	// fav page api
	const [favPageApi, {isLoading: isLoadingFavPage, isSuccess: isSuccessPageAds, data: favPageApiRes, error: favPageApiError}] = useFavPageApiMutation();

	const handleClick = (event) => {
		event.stopPropagation();

		setAnchorEl(event.currentTarget);
	};
	const handleClose = () => {
		setAnchorEl(null);
	};
	const handleRemoveClick = () => {
		// setShowNotification(true);
		adminRemovePageAndAds(cardData.pageId);
	};
	const handleBlockAdClick = () => {
		adminBlockAd({
			adId: cardData.id,
		});
	};
	const handleBanClick = (status) => {
		enqueueSnackbar('Ban request has been sent successfully!', {
			variant: 'info',
		});
		adminBanWebsite({site_domain: cardData.siteDomain, site_status: status});
	};
	// hide ads api
	const [hideAdsApi, {isLoading: isLoadingHideAds, isSuccess: isSuccessHideAds}] = useHideAdsApiMutation();
	// hide meta page ads api
	const [hidePageAdsApi, {isLoading: isLoadingHidePageAds, isSuccess: isSuccessHidePageAds}] = useHidePageAdsApiMutation();

	// update admin category api
	const [adminUpdateCategory, {isLoading: isLoadingUpdateCategory, isSuccess: isSuccessUpdateCategory}] = useAdminUpdateCategoryMutation();

	const [adminBlockAd, {isLoading: isLoadingBlockAd, isSuccess: isSuccessBlockAd}] = useAdminBlockAdMutation();

	// add deleted page id into store
	useEffect(() => {
		if (isSuccess) {
			dispatch(addDeletedPages(cardData.id));
		}
	}, [isSuccess]);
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
			updateCardData({...cardData, isFavoritePage: !cardData.isFavoritePage});
			// dispatch(toggleSaveAdsPage(cardData.pageId));
		} else {
			if (favPageApiError && !favPageApiError.success) {
				enqueueSnackbar(favPageApiError.message, {
					variant: 'warning',
				});
			}
		}
	}, [isLoadingFavAds, isSuccessPageAds, favPageApiRes, favPageApiError]);
	// add hidden page id into store
	useEffect(() => {
		if (isSuccessHideAds) {
			updateCardData({...cardData, isHiddenAd: !cardData.isHiddenAd});
			// dispatch(toggleHideAds(cardData.id));
		}
	}, [isSuccessHideAds]);
	useEffect(() => {
		if (isSuccessHidePageAds) {
			updateCardData({...cardData, isHiddenPage: !cardData.isHiddenPage});
			// dispatch(toggleHideAdsPage(cardData.pageId));
		}
	}, [isSuccessHidePageAds]);

	useEffect(() => {
		if (isSuccessRemovePageAndAds) {
			enqueueSnackbar('All ads in page have been blocked successfully!', {
				variant: 'success',
			});
			updateCardData({...cardData, isRemovedPage: true}, true);
			// dispatch(removedAds(cardData.pageId));
		}
	}, [isSuccessRemovePageAndAds]);

	useEffect(() => {
		if (isSuccessBlockAd) {
			enqueueSnackbar('This ad has been blocked successfully!', {
				variant: 'success',
			});
			updateCardData({...cardData, isBlockedAd: true});
			// dispatch(removedAds(cardData.pageId));
		}
	}, [isSuccessBlockAd]);

	useEffect(() => {
		if (isSuccessBanWebsite) {
			if (responseData.data) {
				enqueueSnackbar('The ad has been banned successfully!', {
					variant: 'success',
				});

				updateCardData({
					...cardData,
					isBannedSiteDomain: true,
					siteStatus: responseData.data.siteStatus,
				});
				// dispatch(
				//   toggleBannedWebsite({
				//     siteDomain: cardData.siteDomain,
				//     siteStatus: responseData.data.siteStatus,
				//   })
				// );
			} else {
				enqueueSnackbar('There is no site domain!', {
					variant: 'warning',
				});
			}
		}
	}, [isSuccessBanWebsite]);

	useEffect(() => {
		if (partnerLink) {
			setSharableLink(generateSharableAdLink(cardData, partnerLink));
		}
	}, [partnerLink, cardData]);

	const onClickShare = (event) => {
		navigator.clipboard.writeText(sharableLink);
		setLinkTooltip('Link is copied');
	};

	const downloadMedia = cardData.media?.filter((media) => media.type && media.type !== 'PA_PP');

	const preventDefaultClick = (event) => {
		event.stopPropagation();
	};

	return (
		<Box onClick={preventDefaultClick}>
			<Box>
				<StyledIconButton
					className="flex items-center justify-center w-20 h-20 p-0 rounded"
					onClick={handleClick}
					style={{
						// background: "white",
						border: '1px solid ' + theme.palette.background.bg_5,
					}}
				>
					<MoreHorizentalIcon />
				</StyledIconButton>
			</Box>
			<StyledPopover
				id="mouse-over-popover"
				anchorEl={anchorEl}
				open={open}
				onClose={handleClose}
				anchorOrigin={{
					vertical: 'bottom',
					horizontal: 'center',
				}}
				transformOrigin={{
					vertical: 'top',
					horizontal: 'center',
				}}
				className={'ads-summary-popover ' + (fullView ? 'over-modal' : '')}
				PaperProps={{
					style: {
						width: 'fit-content',
						overflow: 'hidden',
						padding: '4px',
						maxHeight: '650px',
						overflowY: 'auto',
					},
				}}
			>
				{!isSharable && (
					<Box className="p-8">
						<Typography className="mb-8 text-10">Ad’s ID: {cardData.archiveId}</Typography>
						<Box className="flex flex-wrap mb-8">
							<Typography className="mr-4 font-medium text-10" color="text.primary_30">
								Share this ad and participate in
							</Typography>
							<Typography className="font-medium underline text-10" color="text.primary_30">
								affiliate program
							</Typography>
							<ArrowForwardIcon className="mt-4 ml-4" height={7} />
						</Box>
						<StyledUrlBox className="flex p-8 mb-8 rounded" ref={copyIconRef}>
							<Typography
								className="flex-1 text-12"
								color="text.secondary"
								style={{
									whiteSpace: 'nowrap',
									overflow: 'hidden',
									textOverflow: 'ellipsis',
								}}
							>
								{sharableLink}
							</Typography>

							<StyledTooltip title={linkTooltip} placement="top" arrow onClose={() => setLinkTooltip(null)}>
								<Box className="pt-3 ml-8 cursor-pointer" onClick={onClickShare}>
									<DuplicationIcon stroke={theme.palette.text.primary} />
								</Box>
							</StyledTooltip>
						</StyledUrlBox>
						<Box className="flex">
							<Button
								className="flex-1"
								variant="outlined"
								color="secondary"
								startIcon={isSaved ? <StarFilledIcon /> : <StarIcon stroke={theme.palette.text.primary} />}
								disabled={isLoadingFavAds}
								onClick={() =>
									favAdsApi({
										adId: cardData.id,
										saveAd: !isSaved,
									})
								}
							>
								{isLoadingFavAds ? (isSaved ? 'Removing...' : 'Saving...') : isSaved ? 'Remove ad' : 'Save ad'}
							</Button>
							<Button
								className="flex-1 ml-12"
								variant="outlined"
								color="secondary"
								startIcon={isSavedPage ? <StarFilledIcon /> : <StarIcon stroke={theme.palette.text.primary} />}
								disabled={isLoadingFavPage}
								onClick={() =>
									favPageApi({
										page_ID: cardData.pageId,
										savePage: !isSavedPage,
									})
								}
							>
								{isLoadingFavPage ? (isSavedPage ? 'Removing...' : 'Saving...') : isSavedPage ? 'Remove Meta page' : 'Save Meta page'}
							</Button>
						</Box>
					</Box>
				)}
				{/* {isIncluded && isAdmin && (
          <div className="px-12 pb-12">
            <Chip size="small" color="error" label="Deleted" />
          </div>
        )} */}
				{!isSharable && <Divider style={{margin: '0 -4px'}} />}
				<Box className="p-8">
					<Typography className="text-10">External links</Typography>
					<Box
						className="flex py-6 menu-item-hover"
						component="a"
						href={
							'https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=ALL&view_all_page_id=' +
							cardData.pageId +
							'&search_type=page&media_type=all'
						}
						style={{textDecoration: 'none', borderBottom: 'none'}}
						target="_blank"
						rel="noreferrer nofollow noopener"
					>
						<Typography className="flex-1 font-medium" color="text.primary">
							Go to Meta Page
						</Typography>
						<OuterSiteLinkIcon stroke={theme.palette.text.primary} />
					</Box>
					<Box
						className="flex py-6 menu-item-hover"
						component="a"
						href={
							'https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=ALL&id=' + cardData.archiveId + '&media_type=all'
						}
						style={{textDecoration: 'none', borderBottom: 'none'}}
						target="_blank"
						rel="noreferrer nofollow noopener"
					>
						<Typography className="flex-1 font-medium" color="text.primary">
							Go to Meta Ad
						</Typography>
						<OuterSiteLinkIcon stroke={theme.palette.text.primary} />
					</Box>
					<Box
						className="flex py-6 menu-item-hover"
						component="a"
						href={cardData.offerLink}
						style={{textDecoration: 'none', borderBottom: 'none'}}
						target="_blank"
						rel="noreferrer nofollow noopener"
					>
						<Typography className="flex-1 font-medium" color="text.primary">
							Offer link
						</Typography>
						<OuterSiteLinkIcon stroke={theme.palette.text.primary} />
					</Box>
				</Box>
				{!isSharable && (
					<>
						<Divider style={{margin: '0 -4px'}} />
						<Box className="py-8 pb-0">
							<StyledButton
								fullWidth
								className="menu-item-hover hide-item"
								variant="text"
								style={{justifyContent: 'flex-start'}}
								startIcon={isHidden ? <AdMenuHiddenEyeIcon fill={theme.palette.cta.main} /> : <AdMenuHiddenEyeIcon fill={ThemeColor('primary')} />}
								disabled={isLoadingHideAds || isLoadingHidePageAds}
								onClick={() => {
									hideAdsApi({
										adId: cardData.id,
										hideAd: !isHidden,
									});
								}}
							>
								{isLoadingHideAds ? (isHidden ? 'Unhiding...' : 'Hiding...') : isHidden ? 'Unhide this ad' : 'Hide this ad'}
							</StyledButton>
							<StyledButton
								fullWidth
								className="menu-item-hover hide-item"
								variant="text"
								style={{justifyContent: 'flex-start'}}
								startIcon={
									isHiddenPage ? <HideMetaPageIcon stroke={theme.palette.cta.main} /> : <HideMetaPageIcon stroke={ThemeColor('primary')} />
								}
								disabled={isLoadingHidePageAds}
								onClick={() =>
									hidePageAdsApi({
										page_ID: cardData.pageId,
										hidePageAd: !isHiddenPage,
									})
								}
							>
								{isLoadingHidePageAds
									? isHiddenPage
										? 'Unhiding...'
										: 'Hiding...'
									: isHiddenPage
									? 'Unhide this Meta page'
									: 'Hide this Meta page'}
							</StyledButton>
							{isAdmin && <Divider style={{margin: '0 -4px'}} />}
							{isAdmin && (
								<Box className="p-8">
									<Typography className="text-10">Admin</Typography>
								</Box>
							)}
							{isAdmin && (
								<AdminCategory
									cardData={cardData}
									adminUpdateCategory={adminUpdateCategory}
									isLoadingUpdateCategory={isLoadingUpdateCategory}
									updateCardData={updateCardData}
								/>
							)}
							{isAdmin && (
								<StyledButton
									fullWidth
									className="menu-item-hover hide-item"
									variant="text"
									style={{justifyContent: 'flex-start'}}
									startIcon={<BlockIcon />}
									disabled={isLoadingBlockAd}
									onClick={() => handleBlockAdClick()}
								>
									{isLoadingBlockAd ? 'Blocking...' : 'Block Ad'}
								</StyledButton>
							)}
							{isAdmin && (
								<StyledButton
									fullWidth
									className="menu-item-hover hide-item"
									variant="text"
									style={{justifyContent: 'flex-start'}}
									startIcon={<BlockIcon />}
									disabled={isLoadingRemovePageAndAds}
									onClick={() => handleRemoveClick()}
								>
									{isLoadingRemovePageAndAds ? 'Blocking...' : 'Block Page'}
								</StyledButton>
							)}
							{isAdmin && cardData.siteDomain && (
								<StyledButton
									fullWidth
									className="menu-item-hover hide-item"
									variant="text"
									style={{justifyContent: 'flex-start'}}
									startIcon={<BlockIcon />}
									disabled={isLoadingBanWebsite}
									onClick={() => handleBanClick('BANNED')}
								>
									{isLoadingBanWebsite ? 'Banning...' : 'Ban Website'}
								</StyledButton>
							)}
						</Box>
						<Divider style={{margin: '0 -4px'}} />
						<Box className="p-8">
							<Typography className="mb-8 text-10">Media content</Typography>
							{/* {downloadMedia.length > 1 && (
                <DownloadMediaButton
                  media={downloadMedia}
                  index={-1}
                  key={-1}
                />
              )} */}
							{downloadMedia.map((media, key) => (
								<DownloadMediaButton media={media} index={key} key={key} />
							))}
						</Box>
					</>
				)}
			</StyledPopover>
		</Box>
	);
}
