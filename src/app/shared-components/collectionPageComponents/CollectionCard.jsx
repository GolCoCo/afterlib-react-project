import React, {useEffect, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {Box, styled, Skeleton} from '@mui/material';
import CollectionInfo from 'app/main/Mylibrary/Collection/PagesFilters/Options/CollectionInfo';
import CollectionOption from 'app/main/Mylibrary/Collection/PagesFilters/Options/CollectionOption';
import {
	CollectionCardAdsIcon,
	CollectionCardMessageIcon,
	CollectionsOptionInfoPersonalIcon,
	CollectionsOptionStoreIcon,
	MetaPagesLibraryIcon,
} from 'app/shared-components/svgs';
import {
	changeIsShowMylibrary,
	saveCollectionDataTemp,
	saveAdsPageCount,
	saveCheckedList,
	changeCardIn,
	collectionState,
	changeIsEmptyCollection,
	changeIsShowNavigation,
	changeCheckedAll,
} from 'app/main/Mylibrary/store/collectionSlice';
import {useAddUserTabMutation} from 'app/theme-layouts/layout1/api';
import {
	setTempTabType,
	setTempTabId,
	setTabNumber,
	setTempTab,
	userTabState,
	setIsIncrement,
	setActiveMenu,
} from 'app/theme-layouts/store/internalTabSlice';
import {adsFilterInitialState, collectionAdsSetAllState} from 'app/main/Mylibrary/store/adsfilterSlice';
import {collectionPagesSetAllState, pageInitialState} from 'app/main/Mylibrary/store/pagesfilterSlice';
import {useGetCollectionQuery} from 'app/main/Mylibrary/api';
import {saveActiveItem} from 'app/utils/index';

const StyleBox = styled(Box)(({theme}) => ({
	boxSizing: 'border-box',
	display: 'flex',
	flexDirection: 'column',
	alignItems: 'flex-start',
	width: '100%',
	borderRadius: 8,
	border: '1px solid #ECEFF5',
	backgroundColor: theme.palette.secondary.main,
}));

const StyleHeaderBox = styled(Box)(() => ({
	display: 'flex',
	flexDirection: 'row',
	justifyContent: 'space-between',
	alignItems: 'flex-start',
	padding: 8,
	width: '100%',
	height: 54,
	borderBottom: '1px solid #ECEFF5',
}));

const StyleHeaderInfoBox = styled(Box)(() => ({
	display: 'flex',
	flexDirection: 'column',
	alignItems: 'flex-start',
	height: 38,
	gap: 2,
}));

const StyleHeaderTitleP = styled('p')(() => ({
	display: 'flex',
	flexDirection: 'row',
	alignItems: 'center',
	gap: 10,
	height: 24,
	fontFamily: 'Roboto',
	fontStyle: 'normal',
	fontWeight: 700,
	fontSize: 18,
	color: '#12121F',
	cursor: 'pointer',
}));

const StyleHeaderUpdateP = styled('p')(() => ({
	height: 14,
	fontFamily: 'Roboto',
	fontStyle: 'normal',
	fontWeight: 400,
	fontSize: 10,
	color: '#9696B2',
}));

const StyleContentDiv = styled(Box)(() => ({
	height: 14,
	textAlign: 'center',
	fontFamily: 'Roboto',
	fontStyle: 'normal',
	fontWeight: 400,
	fontSize: 12,
	color: '#9696B2',
	width: '100%',
	display: 'flex',
	alignItems: 'center',
	justifyContent: 'center',
}));

const StyleHeaderButtonBox = styled(Box)(() => ({
	display: 'flex',
	flexDirection: 'row',
	alignItems: 'flex-start',
	justifyContent: 'end',
	gap: 4,
	height: 20,
}));

const StyleInfoBox = styled(Box)(() => ({
	boxSizing: 'border-box',
	display: 'flex',
	flexDirection: 'row',
	alignItems: 'flex-start',
	padding: 8,
	gap: 4,
	height: 40,
	width: '100%',
	borderBottom: '0.5px solid #D0D0D0',
}));

const StyleInfoButtonBox = styled(Box)(() => ({
	display: 'flex',
	flexDirection: 'row',
	alignItems: 'flex-start',
	gap: 6,
	width: '100%',
	height: 24,
}));

const StyleInfoButton = styled(Box)(() => ({
	display: 'flex',
	flexDirection: 'row',
	alignItems: 'center',
	justifyContent: 'center',
	padding: 4,
	gap: 4,
	height: 24,
	border: '0.5px solid #DADADA',
	borderRadius: 8,
	width: '100%',
}));

const StyleInfoButtonAddCount = styled('p')(() => ({
	display: 'flex',
	alignItems: 'center',
	padding: '0px 4px',
	height: 16,
	borderRadius: 4,
}));

const StyleContentBox = styled(Box)(() => ({
	display: 'flex',
	flexWrap: 'wrap',
	height: 193,
	width: '100%',
	borderRadius: 8,
}));

const StyleSkeletonBox = styled(Box)(({theme}) => ({
	boxSizing: 'border-box',
	display: 'flex',
	flexDirection: 'column',
	alignItems: 'flex-start',
	width: '100%',
	borderRadius: 8,
	border: '1px solid #ECEFF5',
	backgroundColor: theme.palette.secondary.main,
}));

const StyleSkeletonContentBox = styled(Box)(() => ({
	display: 'flex',
	flexWrap: 'wrap',
	height: 193,
	width: '100%',
	borderRadius: 8,
}));

const CollectionCard = ({item}) => {
	const [addUserTab, {data: addTabData, isSuccess, isError}] = useAddUserTabMutation();
	const {data, isLoading, isSuccess: getCollectionSuccess} = useGetCollectionQuery();

	const createdAt = item.createdAt;
	const lastUpdatedAt = item.lastUpdatedAt;
	const createdAtDate = new Date(createdAt);
	const lastUpdatedAtDate = new Date(lastUpdatedAt);
	const timeDifferenceInMs = Math.abs(createdAtDate.getTime() - lastUpdatedAtDate.getTime());

	const timeDifferenceInTimes = timeDifferenceInMs / (1000 * 3600);
	const timeDifferenceInDays = timeDifferenceInTimes / 24;
	const timeDifferenceInMonths = timeDifferenceInDays / 30;
	const timeDifferenceInYears = timeDifferenceInDays / 365;

	const timesDifference = Math.floor(timeDifferenceInTimes);
	const daysDifference = Math.floor(timeDifferenceInDays);
	const monthsDifference = Math.floor(timeDifferenceInMonths);
	const yearsDifference = Math.floor(timeDifferenceInYears);

	const [imageWidth, setImageWidth] = useState();
	const [imageHeigth, setImageHeight] = useState();
	const {isExistingSingleTabArray} = useSelector(userTabState);

	const dispatch = useDispatch();

	useEffect(() => {
		if (item.topTrendAds.length == 1) {
			setImageWidth(100);
			setImageHeight(100);
		} else if (item.topTrendAds.length == 2) {
			setImageWidth(50);
			setImageHeight(100);
		} else if (item.topTrendAds.length > 2) {
			setImageWidth(50);
			setImageHeight(50);
		}
	}, []);

	const goAdsCards = (item) => {
		dispatch(changeCheckedAll(true));
		const isExist = isExistingSingleTabArray.length !== 0 ? isExistingSingleTabArray?.some((obj) => obj.hasOwnProperty(item.title)) : false;
		if (!isExist) {
			const newTab = {
				tabType: 'collection',
				lastFilter: {name: item.title, adsLastFilter: adsFilterInitialState, pagesLastFilter: pageInitialState},
			};
			addUserTab(newTab);
			dispatch(setTempTab(newTab));
			saveActiveItem({tabData: newTab, etcData: data});
		} else {
			dispatch(changeCardIn(true));
			dispatch(changeIsShowNavigation(false));
			dispatch(changeIsShowMylibrary(false));
			dispatch(saveCollectionDataTemp(item));
			if (item.ads == 0) dispatch(changeIsEmptyCollection(true));
			else dispatch(changeIsEmptyCollection(false));
			dispatch(saveAdsPageCount([item.ads, item.pages]));
			const initialState = [];
			item &&
				item.links &&
				item.links.map((item) => {
					initialState.push({link: item, checked: true});
				});
			dispatch(saveCheckedList(initialState));
			dispatch(setActiveMenu('collection' + item.title));
			const activeCollectionTab = isExistingSingleTabArray.find((tab) => {
				for (let key in tab) {
					if (key.includes(item.title)) {
						return true;
					}
				}
				return false;
			});

			dispatch(collectionAdsSetAllState(activeCollectionTab.lastFilter.adsLastFilter));
			dispatch(collectionPagesSetAllState(activeCollectionTab.lastFilter.pagesLastFilter));
			saveActiveItem({
				tabData: {
					tabType: 'collection',
					lastFilter: {
						name: item.title,
						adsLastFilter: activeCollectionTab.lastFilter.adsLastFilter,
						pagesLastFilter: activeCollectionTab.lastFilter.pagesLastFilter,
					},
				},
				etcData: data,
			});
		}
	};

	useEffect(() => {
		if (isSuccess) {
			dispatch(changeCardIn(true));
			dispatch(changeIsShowNavigation(false));
			dispatch(changeIsShowMylibrary(false));
			dispatch(saveCollectionDataTemp(item));
			dispatch(saveAdsPageCount([item.ads, item.pages]));
			if (item.ads == 0) dispatch(changeIsEmptyCollection(true));
			else dispatch(changeIsEmptyCollection(false));
			const initialState = [];
			item &&
				item.links &&
				item.links.map((item) => {
					initialState.push({link: item, checked: true});
				});
			dispatch(saveCheckedList(initialState));
			dispatch(setTempTabType(addTabData.data.result.tabType));
			dispatch(setTempTabId(addTabData.data.result.id));
			dispatch(setTabNumber(addTabData.data.result.lastFilter.number));
			dispatch(setIsIncrement(true));
		}
	}, [isSuccess]);

	return (
		<StyleBox>
			<StyleHeaderBox>
				<StyleHeaderInfoBox>
					<StyleHeaderTitleP onClick={() => goAdsCards(item)}>{item.title}</StyleHeaderTitleP>
					<StyleHeaderUpdateP>
						{lastUpdatedAt !== null ? (
							yearsDifference > 0 ? (
								<>
									Last updated {yearsDifference} <span>years ago</span>
								</>
							) : monthsDifference > 0 ? (
								<>
									Last updated {monthsDifference} <span>months ago</span>
								</>
							) : daysDifference > 0 ? (
								<>
									Last updated {daysDifference} <span>days ago</span>
								</>
							) : timesDifference > 0 ? (
								<>
									Last updated {timesDifference} <span>hours ago</span>
								</>
							) : (
								<span>No updates</span>
							)
						) : (
							<span>No updates</span>
						)}
					</StyleHeaderUpdateP>
				</StyleHeaderInfoBox>
				<StyleHeaderButtonBox>
					<CollectionCardMessageIcon />
					<CollectionInfo type="collection" item={item} />
					{item.title != 'Favorites' && item.title != 'Extension collection' && <CollectionOption type="collection" item={item} />}
				</StyleHeaderButtonBox>
			</StyleHeaderBox>
			<StyleInfoBox>
				<div className="w-full">
					<StyleInfoButtonBox>
						<StyleInfoButton>
							<CollectionCardAdsIcon />
							<span className="font-bold pt-2">{item.ads}</span>
							{item.createdAt == null ? (
								<></>
							) : (
								item.newAds > 0 && (
									<StyleInfoButtonAddCount>
										<span className="text-[#15B725]">+{item.newAds}</span>
									</StyleInfoButtonAddCount>
								)
							)}
						</StyleInfoButton>
						<StyleInfoButton>
							<MetaPagesLibraryIcon size={16} />
							<span className="font-bold pt-2">{item.pages}</span>
							{item.createdAt == null ? (
								<></>
							) : (
								item.newPages > 0 && (
									<StyleInfoButtonAddCount>
										<span className="text-[#15B725] pt-2">+{item.newPages}</span>
									</StyleInfoButtonAddCount>
								)
							)}
						</StyleInfoButton>
						{item.title !== 'Extension collection' && (
							<StyleInfoButton>
								<CollectionsOptionStoreIcon />
								<span className="font-bold pt-2">{item.links.length}</span>
							</StyleInfoButton>
						)}
					</StyleInfoButtonBox>
				</div>
				{item.isPublished && (
					<div>
						<StyleInfoButton>
							<CollectionsOptionInfoPersonalIcon />
						</StyleInfoButton>
					</div>
				)}
			</StyleInfoBox>
			<StyleContentBox>
				{item.ads == 0 ? (
					item.title == 'Favorites' || item.title == 'Extension collection' ? (
						item.title == 'Favorites' ? (
							<div className="flex items-center justify-center w-full">
								<span className="font-normal text-[12px] text-[#999999]">
									Your default collection<br></br>for any Ads & Meta Pages
								</span>
							</div>
						) : (
							<div className="flex items-center justify-center w-full">
								<span className="font-normal text-[12px] text-[#999999]">
									Collection for Ads & Meta Pages<br></br>from <a style={{color: '#50CD89', cursor: 'pointer'}}>Google Chrome</a> Extension
								</span>
							</div>
						)
					) : (
						<div className="flex w-full h-full items-center justify-center">
							<StyleContentDiv>Empty collection</StyleContentDiv>
						</div>
					)
				) : (
					<>
						{item.topTrendAds?.map((item, index) => (
							<Box
								key={index}
								style={{
									backgroundImage: `url("${'https://cdn.afterLib.com/' + item.url}")`,
									backgroundSize: 'cover',
									width: `${imageWidth}%`,
									height: `${imageHeigth}%`,
									borderBottomLeftRadius: index === 2 ? '10px' : '0',
									borderBottomRightRadius: index === 3 ? '10px' : '0',
								}}
							/>
						))}
					</>
				)}
			</StyleContentBox>
		</StyleBox>
	);
};

export const CollectionSkelton = () => {
	return (
		<StyleSkeletonBox>
			<StyleHeaderBox>
				<StyleHeaderInfoBox>
					<Skeleton variant="rounded" className="h-24 w-60" />
					<Skeleton variant="rounded" className="h-16 w-60" />
				</StyleHeaderInfoBox>
				<StyleHeaderButtonBox>
					<Skeleton variant="rounded" className="h-20 w-20" />
					<Skeleton variant="rounded" className="h-20 w-20" />
					<Skeleton variant="rounded" className="h-20 w-20" />
				</StyleHeaderButtonBox>
			</StyleHeaderBox>
			<StyleInfoBox>
				<div className="w-full flex gap-4">
					<Skeleton variant="rounded" className="h-24 w-full" />
					<Skeleton variant="rounded" className="h-24 w-full" />
					<Skeleton variant="rounded" className="h-24 w-full" />
				</div>
			</StyleInfoBox>
			<StyleSkeletonContentBox>
				<Skeleton variant="rounded" className="h-full w-full" />
			</StyleSkeletonContentBox>
		</StyleSkeletonBox>
	);
};

export default CollectionCard;
