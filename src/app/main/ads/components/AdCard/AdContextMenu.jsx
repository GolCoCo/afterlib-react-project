import React, { useEffect, useState, useRef } from 'react';
import { Box, styled, Typography, Button, Divider } from '@mui/material';
import {
	AdMenuHiddenEyeIcon,
	OuterSiteLinkIcon,
	ArrowForwardIcon,
	LinkIcon,
	BellIcon,
	SquareBoxIcon,
	CollectionCardEmptyMessageIcon,
	PlusIcon,
	AdDetailIcon,
	ImageIcon,
	DownloadIcon,
	WebsiteIcon,
} from 'app/shared-components/svgs';
import { useDispatch, useSelector } from 'react-redux';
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
import { selectAdsFilters } from '../../store/filterSlice';
import { StyledIconButton } from './CardComponents';
import BlockIcon from '@mui/icons-material/Block';
import DownloadMediaButton from 'app/shared-components/DownloadMediaButton';
import { ThemeColor, ThemeConfigColor, categoryList } from '../Filters/util';
import { useTheme } from '@mui/material/styles';
import { useSnackbar } from 'notistack';
import jwtDecode from 'jwt-decode';
import { generateSharableAdLink, isDarkMode } from 'app/utils/index';
import StyledTooltip from 'app/shared-components/StyledMuiTooltip';
import { changeIsOpenSuccessToast } from '../../../meta-page/store/metaPageSlice';
import SaveToCollectionFilter from './SubComponents/SaveToCollectionFilter';
import CheckFacebookFilter from './SubComponents/CheckFacebookFilter';

const StyledButton = styled(Button)(({ theme }) => ({
	color: theme.palette.text.priamry_30,
	boxShadow: 'none',
	'&:hover': {
		backgroundColor: '#F2F2F2',
		color: `${theme.palette.background.bg_color} !important`,
		'& svg': {
			color: `${theme.palette.background.bg_color} !important`,
		},
		'& path': {
			stroke: `${theme.palette.background.bg_color} !important`,
		},
	},
}));

export default function AdContextMenu({ mouseX, mouseY, cardData, isSharable, fullView, partnerLink, updateCardData, onClose }) {
	const { enqueueSnackbar } = useSnackbar();

	const [anchorEl, setAnchorEl] = useState(null);
	const isHidden = cardData.isHiddenAd;
	const isHiddenPage = cardData.isHiddenPage;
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
	const [adminRemovePageAndAds, { isLoading: isLoadingRemovePageAndAds, isSuccess: isSuccessRemovePageAndAds }] =
		useAdminRemovePageAndAdsMutation();

	const [adminBanWebsite, { isLoading: isLoadingBanWebsite, isSuccess: isSuccessBanWebsite, data: responseData }] =
		useAdminBanWebsiteMutation();
	// remove page api
	const [removePageAPI, { isLoading, isSuccess }] = useRemovePageAdsApiMutation();
	// fav ads api
	const [favAdsApi, { isLoading: isLoadingFavAds, isSuccess: isSuccessFavAds, data: favAdsApiRes, error: favAdsApiError }] = useFavAdsApiMutation();
	// fav page api
	const [favPageApi, { isLoading: isLoadingFavPage, isSuccess: isSuccessPageAds, data: favPageApiRes, error: favPageApiError }] = useFavPageApiMutation();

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
		adminBanWebsite({ site_domain: cardData.siteDomain, site_status: status });
	};
	// hide ads api
	const [hideAdsApi, { isLoading: isLoadingHideAds, isSuccess: isSuccessHideAds }] = useHideAdsApiMutation();
	// hide meta page ads api
	const [hidePageAdsApi, { isLoading: isLoadingHidePageAds, isSuccess: isSuccessHidePageAds }] = useHidePageAdsApiMutation();

	// update admin category api
	const [adminUpdateCategory, { isLoading: isLoadingUpdateCategory, isSuccess: isSuccessUpdateCategory }] = useAdminUpdateCategoryMutation();

	const [adminBlockAd, { isLoading: isLoadingBlockAd, isSuccess: isSuccessBlockAd }] = useAdminBlockAdMutation();

	// add deleted page id into store
	useEffect(() => {
		if (isSuccess) {
			dispatch(addDeletedPages(cardData.id));
		}
	}, [isSuccess]);
	// add favourite ads id into store
	useEffect(() => {
		if (isSuccessFavAds) {
			updateCardData({ ...cardData, isFavoriteAd: !cardData.isFavoriteAd });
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
			updateCardData({ ...cardData, isFavoritePage: !cardData.isFavoritePage });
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
			updateCardData({ ...cardData, isHiddenAd: !cardData.isHiddenAd });
			dispatch(toggleHideAds(cardData.id));
			dispatch(changeIsOpenSuccessToast(true));
		}
	}, [isSuccessHideAds]);
	useEffect(() => {
		if (isSuccessHidePageAds) {
			updateCardData({ ...cardData, isHiddenPage: !cardData.isHiddenPage });
			dispatch(toggleHideAdsPage(cardData.pageId));
			dispatch(changeIsOpenSuccessToast(true));
		}
	}, [isSuccessHidePageAds]);

	useEffect(() => {
		if (isSuccessRemovePageAndAds) {
			enqueueSnackbar('All ads in page have been blocked successfully!', {
				variant: 'success',
			});
			updateCardData({ ...cardData, isRemovedPage: true }, true);
			// dispatch(removedAds(cardData.pageId));
		}
	}, [isSuccessRemovePageAndAds]);

	useEffect(() => {
		if (isSuccessBlockAd) {
			enqueueSnackbar('This ad has been blocked successfully!', {
				variant: 'success',
			});
			updateCardData({ ...cardData, isBlockedAd: true });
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

	const menuRef = useRef(null);
	useEffect(() => {
		function handleClickOutside(event) {
			if (menuRef.current && !menuRef.current.contains(event.target)) {
				onClose();
			}
		}

		document.addEventListener('mousedown', handleClickOutside);
		return () => {
			document.removeEventListener('mousedown', handleClickOutside);
		};
	}, [onClose]);

	useEffect(() => {
		const menu = menuRef.current;
		if (menu) {
			const { width, height } = menu.getBoundingClientRect();
			let adjustedTop = mouseY;
			let adjustedLeft = mouseX;

			// Adjust if the menu goes beyond the right edge of the viewport
			if (adjustedLeft + width > window.innerWidth) {
				adjustedLeft = window.innerWidth - width - 10; // 10px padding
			}

			// Adjust if the menu goes beyond the bottom edge of the viewport
			if (adjustedTop + height > window.innerHeight) {
				adjustedTop = window.innerHeight - height - 10; // 10px padding
			}

			menu.style.top = `${adjustedTop}px`;
			menu.style.left = `${adjustedLeft}px`;
		}
	}, [mouseX, mouseY]);

	return (
		<Box
			ref={menuRef}
			sx={{
				position: 'absolute',
				backgroundColor: isDarkMode() ? 'black' : 'white',
				boxShadow: '0px 0px 10px rgba(0,0,0,0.3)',
				borderRadius: '8px',
				maxWidth: '280px',
				minWidth: '260px',
				zIndex: 1000,
			}}
			onClick={preventDefaultClick}
		>
			{!isSharable && (
				<Box
					className="px-8 py-12 flex items-center"
					sx={{
						background: '#F5F5F5', justifyContent: 'space-between',
						borderTopRightRadius: '8px',
						borderTopLeftRadius: '8px',
					}}
				>
					<Typography className="text-12 font-400" sx={{ color: '#999999' }}>Ad ID {cardData.archiveId}</Typography>
					<StyledTooltip title={linkTooltip} placement="top" arrow onClose={() => setLinkTooltip(null)}>
						<Box className='flex items-center cursor-pointer' onClick={onClickShare}>
							<LinkIcon size={10} stroke={theme.palette.background.bg_color} />
							<Typography
								className="text-10 font-500 pl-4"
								sx={{ color: theme.palette.background.bg_color }}
							>
								Copy link
							</Typography>
						</Box>
					</StyledTooltip>
				</Box>
			)}
			<Divider style={{ margin: '0 -4px' }} />
			<Box color={isDarkMode() ? "#FFFFFF" : "#242424"}>
				<SaveToCollectionFilter adId={cardData.id} />
				<Box className="flex items-center justify-between w-full p-8 cursor-pointer menu-item-hover hide-item">
					<Box className="flex items-center justify-start">
						<BellIcon stroke={isDarkMode() ? "#FFFFFF" : "#3D3D3D"} />
						<Typography className="text-14 font-medium pl-6">
							Receive updates
						</Typography>
					</Box>
				</Box>
				<Box className="flex items-center justify-between w-full p-8 cursor-pointer menu-item-hover hide-item">
					<Box className="flex items-center justify-start">
						<CollectionCardEmptyMessageIcon width='15' height='15' stroke={isDarkMode() ? "#FFFFFF" : "#3D3D3D"} />
						<Typography className="text-14 font-medium pl-6">
							Leave a comment
						</Typography>
					</Box>
				</Box>
			</Box>
			<Divider style={{ margin: '0 -4px' }} />
			<Box color={isDarkMode() ? "#FFFFFF" : "#242424"}>
				<Box className="flex items-center justify-between w-full p-8 cursor-pointer menu-item-hover hide-item">
					<Box className="flex items-center justify-start">
						<AdDetailIcon stroke={isDarkMode() ? "#FFFFFF" : "#3D3D3D"} />
						<Typography className="text-14 font-medium pl-6">
							Ad details
						</Typography>
					</Box>
					<PlusIcon stroke={isDarkMode() ? "#FFFFFF" : '#999999'} />
				</Box>
				<Box className="flex items-center justify-between w-full p-8 cursor-pointer menu-item-hover hide-item">
					<Box className="flex items-center justify-start">
						<AdDetailIcon stroke={isDarkMode() ? "#FFFFFF" : "#3D3D3D"} />
						<Typography className="text-14 font-medium pl-6">
							Page details
						</Typography>
					</Box>
					<PlusIcon stroke={isDarkMode() ? "#FFFFFF" : '#999999'} />
				</Box>
			</Box>
			<Divider style={{ margin: '0 -4px' }} />
			<Box color={isDarkMode() ? "#FFFFFF" : "#242424"}>
				<Box className="flex items-center justify-between w-full p-10 cursor-pointer menu-item-hover hide-item">
					<Box className="flex items-center justify-start">
						<ImageIcon stroke={isDarkMode() ? "#FFFFFF" : "#3D3D3D"} />
						<Typography className="text-14 font-medium pl-6">
							Download media
						</Typography>
					</Box>
					<DownloadIcon stroke={isDarkMode() ? "#FFFFFF" : '#999999'} />
				</Box>
				<Box className="flex items-center justify-between w-full p-8 cursor-pointer menu-item-hover hide-item">
					<Box className="flex items-center justify-start">
						<WebsiteIcon stroke={isDarkMode() ? "#FFFFFF" : "#3D3D3D"} />
						<Typography className="text-14 font-medium pl-6">
							Advertised website
						</Typography>
					</Box>
					<OuterSiteLinkIcon stroke={isDarkMode() ? "#FFFFFF" : '#999999'} />
				</Box>
				<CheckFacebookFilter />
			</Box>
			{!isSharable && (
				<>
					<Divider style={{ margin: '0 -4px' }} />
					<Box className="p-6">
						<StyledButton
							fullWidth
							className="hide-item font-500 text-14"
							variant="text"
							style={{ justifyContent: 'flex-start', color: '#999999' }}
							startIcon={isHidden ? <AdMenuHiddenEyeIcon fill='#999999' /> : <AdMenuHiddenEyeIcon fill='#999999' />}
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
							className="menu-item-hover hide-item text-14 font-500"
							variant="text"
							style={{ justifyContent: 'flex-start', color: '#999999' }}
							startIcon={
								isHiddenPage ? <AdMenuHiddenEyeIcon fill='#999999' /> : <AdMenuHiddenEyeIcon fill='#999999' />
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
									? 'Unhide all ads of this meta page'
									: 'Hide all ads of this meta page'}
						</StyledButton>
					</Box>
				</>
			)}
		</Box>
	);
}
