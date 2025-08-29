import React, {useEffect} from 'react';
import {Box, Button, Divider} from '@mui/material';
import {
	UniqueIcon,
	DuplicationIcon,
	HiddenIcon,
	DupIcon,
	CollectionShareIcon,
	CreationdatePagesIcon,
	InstagramIcon,
	ReachIcon,
	FacebookIcon,
	PageDetailIcon,
	PageEuropeanIcon,
} from 'app/shared-components/svgs';
import {useFavPageApiMutation, useHidePageApiMutation} from '../api';
import {useGetCollectionQuery} from '../../Mylibrary/api';
import {useDispatch, useSelector} from 'react-redux';
import {saveCardData, toggleHiddenPages, toggleSavePages} from '../store/pagesSlice';
import {formatNumber, saveActiveItem} from 'app/utils/index';
import {useTheme} from '@mui/material/styles';
import {useSnackbar} from 'notistack';
import ReceiveUpdatesFilter from './Options/ReceiveUpdatesFilter';
import LeaveCommentFilter from './Options/LeaveCommentFilter';
import SaveToCollectionFilter from 'app/shared-components/SaveToCollectionFilter';
import PagesDetailsFilter from './Options/PageDetailsFilter';
import CheckFacebookFilter from './Options/CheckFacbookFilter';
import {changeIsOpenSuccessToast} from '../../meta-page/store/metaPageSlice';
import {useAddUserTabMutation} from 'app/theme-layouts/layout1/api';
import {userTabState} from 'app/theme-layouts/store/internalTabSlice';
import {setTempTab, setIsIncrement, setTempTabId, setTempTabType, setActiveMenu} from 'app/theme-layouts/store/internalTabSlice';
import {useNavigate} from 'react-router-dom';

const ConvertDate = (initialDate) => {
	const date = new Date(initialDate);
	const day = String(date.getUTCDate()).padStart(2, '0');
	const month = String(date.getUTCMonth() + 1).padStart(2, '0');
	const year = date.getUTCFullYear();
	const formattedDate = `${day}.${month}.${year}`;
	return formattedDate;
};

const PageStatusBox = ({label, value, Icon = () => {}}) => {
	return (
		<Box className="flex items-center h-[2rem] rounded-4 gap-8">
			<Icon stroke="#242424" size="20" />
			<p className="text-14 font-medium text-[#242424]">
				{label == 'Page creation date' ? `${label} ${ConvertDate(value)}` : `${label} ${formatNumber(value || 0)}`}
			</p>
			{label == 'Unique ads' && <PageDetailIcon size="12" stroke={'#999999'} />}
			{label == 'Audience reach' && <PageEuropeanIcon />}
		</Box>
	);
};

export const PagesOptions = ({pageData = {}, savedPages = [], hiddenPages = []}) => {
	const {enqueueSnackbar} = useSnackbar();
	const theme = useTheme();
	const {media} = pageData;
	const img = media?.find((item) => item.type === 'PA_PP');

	const dispatch = useDispatch();
	const isPageSaved = savedPages.includes(pageData.pageId);
	const isPageHidden = hiddenPages.includes(pageData.pageId);

	const [favPageApi, {isLoading: isLoadingFavPage, isSuccess: isSuccessFavPage, data: favPageApiRes, error: favPageApiError}] =
		useFavPageApiMutation();
	const [hidePageApi, {isLoading: isLoadingHidePage, isSuccess: isSuccessHidePage}] = useHidePageApiMutation();
	const {data, isSuccess} = useGetCollectionQuery();

	const {isExistingSingleTabArray} = useSelector(userTabState);
	const [addUserTab, {data: addTabData, isSuccess: addTabIsSuccsess, isError: addTabIsError}] = useAddUserTabMutation();
	const navigate = useNavigate();

	useEffect(() => {
		if (isSuccessFavPage) {
			dispatch(toggleSavePages(pageData.pageId));
		} else {
			if (favPageApiError && !favPageApiError.success) {
				enqueueSnackbar(favPageApiError.message, {
					variant: 'warning',
				});
			}
		}
	}, [isSuccessFavPage, isLoadingFavPage, favPageApiError, favPageApiRes]);

	useEffect(() => {
		if (isSuccessHidePage) {
			dispatch(toggleHiddenPages(pageData.pageId));
			dispatch(changeIsOpenSuccessToast(true));
		}
	}, [isSuccessHidePage]);

	const copyLink = () => {
		navigator.clipboard.writeText(``);
	};

	// click page details

	const openMetaPage = () => {
		const isExist =
			isExistingSingleTabArray.length !== 0 ? isExistingSingleTabArray?.some((obj) => obj.hasOwnProperty(pageData.pageName)) : false;
		if (!isExist) {
			const newTab = {
				tabType: 'metaPage',
				lastFilter: {
					name: pageData.pageName,
					cardData: {open: true, data: pageData, type: 'view'},
				},
			};
			addUserTab(newTab);
			// saveActiveItem({tabData: newTab, etcData: {}});
		} else {
			const activeMetaPageTab = isExistingSingleTabArray.find((tab) => {
				for (let key in tab) {
					if (key.includes(pageData.pageName)) {
						return true;
					}
				}
				return false;
			});
			dispatch(setActiveMenu('metaPage' + pageData.pageName));
			saveActiveItem({
				tabData: {
					tabType: 'metaPage',
					lastFilter: {
						name: pageData.pageName,
						cardData: activeMetaPageTab.lastFilter.cardData,
					},
				},
				etcData: {},
			});
		}
	};

	useEffect(() => {
		if (addTabIsSuccsess) {
			dispatch(
				setTempTab({
					tabType: 'metaPage',
					lastFilter: {
						name: pageData.pageName,
						cardData: {open: true, data: pageData, type: 'view'},
					},
				}),
			);
			dispatch(setTempTabType(addTabData.data.result.tabType));
			dispatch(setTempTabId(addTabData.data.result.id));
			dispatch(setIsIncrement(true));
			dispatch(saveCardData({open: true, data: pageData, type: 'view'}));
			navigate('/metaPage');
		}
	}, [addTabIsSuccsess]);

	return (
		<Box>
			<Box className="flex justify-between items-center gap-6 py-6 pl-6 pr-12 bg-[#F5F5F5]">
				<p className="text-12 text-[#999999] font-normal">Page ID: {pageData.pageId}</p>
				<Box className="flex justify-end items-center gap-6 cursor-pointer" onClick={copyLink}>
					<CollectionShareIcon stroke="#242424" size={12} />
					<p className="text-10 font-medium text-[#242424]">Copy link</p>
				</Box>
			</Box>
			<Divider
				orientation="horizontal"
				flexItem
				style={{
					marginLeft: -8,
					marginRight: -8,
				}}
			/>
			<Box className="p-4">
				<SaveToCollectionFilter pageId={pageData.pageId} />
				<ReceiveUpdatesFilter />
				<LeaveCommentFilter />
			</Box>
			<Divider
				orientation="horizontal"
				flexItem
				style={{
					marginLeft: -8,
					marginRight: -8,
				}}
			/>
			<Box className="p-4">
				<PagesDetailsFilter onClick={openMetaPage} />
			</Box>
			<Divider
				orientation="horizontal"
				flexItem
				style={{
					marginLeft: -8,
					marginRight: -8,
				}}
			/>
			<Box className="p-4">
				<CheckFacebookFilter />
			</Box>
			<Divider
				orientation="horizontal"
				flexItem
				style={{
					marginLeft: -8,
					marginRight: -8,
				}}
			/>
			<Box className="p-4">
				<Box className="flex flex-col px-8 py-6 gap-8">
					<Box className="flex gap-8">
						<img
							src={`${import.meta.env.REACT_APP_CDN_URL}/${img?.url}`}
							alt={img?.reference_ID}
							onError={(e) => (e.target.src = '/assets/afterlib/images/meta-images/page-default.png')}
							className="w-[2rem] h-[2rem]"
						/>
						<p className="font-bold text-[#242424] text-14">{pageData.pageName}</p>
					</Box>
					<PageStatusBox label="Unique ads" value={pageData.adsAmount} Icon={UniqueIcon} />
					<PageStatusBox label="Total ads" value={pageData.adsTotalDuplicates} Icon={DuplicationIcon} />
					<PageStatusBox label="Average duplicated" value={pageData.averageDuplicates} Icon={DupIcon} />
					<PageStatusBox label="Audience reach" value={pageData.audienceReach} Icon={ReachIcon} />
					<PageStatusBox label="Facebook followers" value={pageData.pageLikes} Icon={FacebookIcon} />
					<PageStatusBox label="Instagram followers" value={pageData.pageIgFollowers} Icon={InstagramIcon} />
					<PageStatusBox label="Page creation date" value={pageData.createdAt} Icon={CreationdatePagesIcon} />
				</Box>
			</Box>
			<Divider
				orientation="horizontal"
				flexItem
				style={{
					marginLeft: -8,
					marginRight: -8,
				}}
			/>
			<Box className="flex flex-col p-4 items-start h-[4rem]">
				<Button
					fullWidth
					variant="contained"
					color="secondary"
					className="flex items-center justify-start pl-12 rounded-8"
					startIcon={isPageHidden ? <HiddenIcon stroke="#999999" /> : <HiddenIcon stroke={theme.palette.text.primary} />}
					// disabled={isLoadingHidePage}
					onClick={() =>
						hidePageApi({
							pageId: pageData.pageId,
							hidePage: !isPageHidden,
						})
					}
				>
					<p className="text-[#999999]">{isLoadingHidePage ? 'Hiding...' : isPageHidden ? 'Hidden' : 'Hide this meta page'}</p>
				</Button>
			</Box>
		</Box>
	);
};
