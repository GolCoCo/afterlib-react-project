import {Box, Grid} from '@mui/material';
import AdCard from '../../ads/components/AdCard';
import Filters from '../../ads/components/Filters';
import {useState, useEffect, useRef} from 'react';
import {useGetAdsByPageMutation} from '../../pages-page/api';
import {useSelector} from 'react-redux';
import {selectAdsFilters} from '../../ads/store/filterSlice';
import jwtDecode from 'jwt-decode';
import {changeIsSeeAllAds, selectPagesData} from '../../pages-page/store/pagesSlice';
import {useDispatch} from 'react-redux';

var adsData = [],
	fetching = false;

export const MetaPageAdsCard = ({state, allAdsRef, allAdsContentRef, scrollToAllAdsDiv, isFilterMenuShow, setIsFilterMenuShow}) => {
	const [tempPage, setTempPage] = useState(1);
	const pageRef = useRef(tempPage);
	const [isPageBlocked, setIsPageBlocked] = useState(false);

	const [itemList, setItemList] = useState([]);

	const adsFilters = useSelector(selectAdsFilters);
	const {sortBy, sortDirection} = adsFilters;
	const [affiliateLink, setAffiliateLink] = useState('');

	const dispatch = useDispatch();

	const sortByList = ['ad_duplicates', 'ad_trendFactor', 'ad_performance', 'moved_percentage', 'audience_reach', 'ad_date'];
	const [sortByTemp, setSortByTemp] = useState(sortByList.includes(sortBy) ? sortBy : 'ad_performance');
	const [sortDirectionTemp, setSortDirectionTemp] = useState(sortDirection);

	const [getAdsByPageId, {data, isLoading, isSuccess, isError, error}] = useGetAdsByPageMutation();

	useEffect(() => {
		pageRef.current = tempPage;
	}, [tempPage]);

	useEffect(() => {
		const accessToken = localStorage.getItem('jwt_access_token');
		const parsedToken = jwtDecode(accessToken);
		setAffiliateLink('/ref/' + parsedToken.partnerLink);
	}, []);

	useEffect(() => {
		if (state.open && state.data.media) {
			const _pageImg = state.data.media.find((img) => img.type === 'PA_PP');
			setIsPageBlocked(state.data.botWagStatus === 'REMOVED_BY_ADMIN');
		}
	}, [state]);

	useEffect(() => {
		adsData = [];
		const payload = {
			pageId: state.data?.pageId,
			pageNumber: tempPage,
			sortBy: sortByTemp,
			sortDirection: sortDirectionTemp,
			showRemoved: 1,
		};
		getAdsByPageId(payload);
	}, [sortByTemp, sortDirectionTemp, state]);

	useEffect(() => {
		if (data && !isLoading && isSuccess) {
			fetching = false;
			data.items.forEach(
				(item) =>
					adsData.push({
						...item,
						isRemovedPage: isPageBlocked,
						isBlockedAd: item.sysStatus === 'REMOVED_LQ',
					}),
				setItemList(adsData),
			);
		}
	}, [data, isLoading, isSuccess]);

	useEffect(() => {
		if (isError) {
			adsData = [];
			fetching = false;
		}
	}, [isError]);

	const updateCardData =
		(index) =>
		(cardData, asSameforPage = false) => {
			const prevCardData = {...adsData[index]};
			if (prevCardData?.isBannedSiteDomain != cardData?.isBannedSiteDomain && cardData.siteDomain) {
				adsData = adsData.map((item) => ({
					...item,
					isBannedSiteDomain: cardData?.isBannedSiteDomain,
					siteStatus: cardData?.siteStatus,
				}));
			}

			if (prevCardData?.isRemovedPage != cardData?.isRemovedPage || asSameforPage) {
				setIsPageBlocked(cardData?.isRemovedPage);
				adsData = adsData.map((item) => ({
					...item,
					isRemovedPage: cardData?.isRemovedPage,
					isBlockedAd: cardData?.isRemovedPage,
				}));
				setIsReset((prev) => 1 + prev);
				return;
			}
			if (prevCardData.isHiddenPage != cardData.isHiddenPage) {
				adsData = adsData.map((item) => ({
					...item,
					isHiddenPage: cardData.isHiddenPage,
					isHiddenAd: cardData.isHiddenPage,
				}));
			}
			if (prevCardData.isFavoritePage != cardData.isFavoritePage) {
				adsData = adsData.map((item) => ({
					...item,
					isFavoritePage: cardData.isFavoritePage,
					isFavoriteAd: cardData.isFavoritePage,
				}));
			}
			if (cardData.applyAll == true && prevCardData.category != cardData.category) {
				adsData = adsData.map((item) => ({
					...item,
					category: item.pageId == cardData.pageId ? cardData.category : item.category,
				}));
				adsData.forEach((item) => item.pageId == cardData.pageId && (item.category = cardData.category));
			}
			if (prevCardData.isHiddenPage == cardData.isHiddenPage && prevCardData.isFavoritePage == cardData.isFavoritePage) {
				adsData[index] = {...cardData};
			} else {
				adsData[index] = {...adsData[index]};
			}

			setIsReset((prev) => 1 + prev);
		};

	// see all ads

	const {isSeeAllAds} = useSelector(selectPagesData);

	useEffect(() => {
		if (isSeeAllAds && itemList.length > 0) {
			scrollToAllAdsDiv();
			dispatch(changeIsSeeAllAds(false));
		}
	}, [isSeeAllAds, dispatch, itemList]);

	return (
		<Box className="flex flex-col items-start gap-16" ref={allAdsRef}>
			<p className="text-24 font-bold text-[#000000]">{state.data.pageName}’s active ads</p>
			<Filters isFilterMenuShow={isFilterMenuShow} setIsFilterMenuShow={setIsFilterMenuShow} />

			{itemList?.length === 0 && <Box sx={{height: 300}}></Box>}
			{itemList?.length > 0 && (
				<Grid container ref={allAdsContentRef}>
					{itemList?.map((cardData, key) => {
						const showAd = !cardData.isHiddenPage && !cardData.isHiddenAd && !cardData?.isBannedSiteDomain && !cardData?.isBlockedAd;
						return (
							<Grid item xs={12} sm={6} md={3} lg={2} key={key}>
								<Box className="px-3 py-3 md:px-8 md:py-8">
									<AdCard
										cardData={cardData}
										key={key}
										index={key}
										fullView={true}
										partnerLink={affiliateLink}
										showAd={showAd}
										updateCardData={updateCardData(key)}
										showPageHide={cardData.isHiddenPage}
										showRemove={!cardData.isHiddenPage && cardData.isHiddenAd}
										showBlockedAd={cardData?.isBlockedAd}
										showRemovedAd={isPageBlocked}
										showBannedAd={cardData?.isBannedSiteDomain}
									/>
								</Box>
							</Grid>
						);
					})}
				</Grid>
			)}
		</Box>
	);
};
