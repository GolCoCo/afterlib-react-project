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
import {useNavigate} from 'react-router-dom';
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
import {
    userTabState,
	setTempTab,
	setIsIncrement,
	setTempTabId,
	setTempTabType,
	setTabNumber,
	setActiveMenu,
} from 'app/theme-layouts/store/internalTabSlice';
import { useAddUserTabMutation } from 'app/theme-layouts/layout1/api';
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

export default function AdOptions({ cardData, partnerLink }) {
	const { enqueueSnackbar } = useSnackbar();

	const [anchorEl, setAnchorEl] = useState(null);
	const isHidden = cardData.isHiddenAd;
	const isHiddenPage = cardData.isHiddenPage;
	const dispatch = useDispatch();
    const navigate = useNavigate();
	const theme = useTheme();
	const [linkTooltip, setLinkTooltip] = useState(null);
	const [sharableLink, setSharableLink] = useState('');
	const open = Boolean(anchorEl);
    const { isExistingSingleTabArray } = useSelector(userTabState);
    const [addUserTab, { data: addTabData, isSuccess: addTabIsSuccsess, isError: addTabIsError }] = useAddUserTabMutation();

	const handleClick = (event) => {
		event.stopPropagation();

		setAnchorEl(event.currentTarget);
	};
	const handleClose = () => {
		setAnchorEl(null);
	};

	// hide ads api
	const [hideAdsApi, { isLoading: isLoadingHideAds, isSuccess: isSuccessHideAds }] = useHideAdsApiMutation();
	// hide meta page ads api
	const [hidePageAdsApi, { isLoading: isLoadingHidePageAds, isSuccess: isSuccessHidePageAds }] = useHidePageAdsApiMutation();

	const onClickShare = (event) => {
		navigator.clipboard.writeText(sharableLink);
		setLinkTooltip('Link is copied');
	};

	const downloadMedia = cardData.media?.filter((media) => media.type && media.type !== 'PA_PP');

	const preventDefaultClick = (event) => {
		event.stopPropagation();
	};

    const openFullviewPage = () => {
        const url = '/fullviewAd?adId=' + cardData?.id + '&affiliate_link=' + partnerLink.substring(5);
		const currentTabName = "Ad " + cardData?.id;
		const isExist =
			isExistingSingleTabArray.length !== 0 ? isExistingSingleTabArray?.some((obj) => obj.hasOwnProperty(currentTabName)) : false;

		if (!isExist) {
			const newTab = {
				tabType: 'fullviewAd',
				lastFilter: {
					name: currentTabName,
					url: url,
				},
			};
			addUserTab(newTab);
			dispatch(setTempTab(newTab));
			saveActiveItem({tabData: newTab});
		} else {
			dispatch(setActiveMenu('fullviewAd' + currentTabName));
			saveActiveItem({
				tabData: {
					tabType: 'fullviewAd',
					lastFilter: {
						name: currentTabName,
						url: url,
					},
				},
			});
		}
    }

    const openMetaPage = () => {
		const isExist =
			isExistingSingleTabArray.length !== 0 ? isExistingSingleTabArray?.some((obj) => obj.hasOwnProperty(cardData.pageName)) : false;
		// if (!isExist) {
		// 	const newTab = {
		// 		tabType: 'metaPage',
		// 		lastFilter: {
		// 			name: cardData.pageName,
		// 			cardData: {open: true, data: pageData, type: 'view'},
		// 		},
		// 	};
		// 	addUserTab(newTab);
		// } else {
		// 	const activeMetaPageTab = isExistingSingleTabArray.find((tab) => {
		// 		for (let key in tab) {
		// 			if (key.includes(cardData.pageName)) {
		// 				return true;
		// 			}
		// 		}
		// 		return false;
		// 	});
		// 	dispatch(setActiveMenu('metaPage' + cardData.pageName));
		// 	saveActiveItem({
		// 		tabData: {
		// 			tabType: 'metaPage',
		// 			lastFilter: {
		// 				name: cardData.pageName,
		// 				cardData: activeMetaPageTab.lastFilter.cardData,
		// 			},
		// 		},
		// 		etcData: {},
		// 	});
		// }
	};

    useEffect(() => {
		if (addTabIsSuccsess) {
			dispatch(setTempTabType(addTabData.data.result.tabType));
			dispatch(setTempTabId(addTabData.data.result.id));
			dispatch(setTabNumber(addTabData.data.result.lastFilter.number));
			dispatch(setIsIncrement(true));
			navigate(addTabData.data.result.lastFilter.url);
		}
	}, [addTabIsSuccsess]);
    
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
		if (partnerLink) {
			setSharableLink(generateSharableAdLink(cardData, partnerLink));
		}
	}, [partnerLink, cardData]);

	return (
		<Box
			sx={{
				backgroundColor: isDarkMode() ? 'black' : 'white',
				borderRadius: '8px',
				maxWidth: '280px',
				minWidth: '240px',
			}}
			onClick={preventDefaultClick}
		>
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
				<Box 
                    className="flex items-center justify-between w-full p-8 cursor-pointer menu-item-hover hide-item"
                    onClick={openFullviewPage}
                >
					<Box className="flex items-center justify-start">
						<AdDetailIcon stroke={isDarkMode() ? "#FFFFFF" : "#3D3D3D"} />
						<Typography className="text-14 font-medium pl-6">
							Ad details
						</Typography>
					</Box>
					<PlusIcon stroke={isDarkMode() ? "#FFFFFF" : '#999999'} />
				</Box>
				<Box 
                    className="flex items-center justify-between w-full p-8 cursor-pointer menu-item-hover hide-item"
                    onClick={openMetaPage}
                >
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
		</Box>
	);
}