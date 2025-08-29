import {useEffect, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {styled, Box, Typography, Button} from '@mui/material';
import FusePageSimple from '@fuse/core/FusePageSimple';
import {collectionState, saveCheckedList, saveCollectionDataTemp, changeCheckedAll, saveCollectionTitle} from './store/collectionSlice';
import PageHeader from '../Mylibrary/Collection/CollectionPagesHeader';
import AdsHeader from '../Mylibrary/Collection/CollectionAdsHeader';
import Collection from './Collection';
import PagesListing from '../pages-page/PagesListing';
import CardSection from '../ads/components/CardSection';
import PageRightBar from '../pages-page/PagesListing/PagesRightBar';
import SummaryCardRightSidebar from '../ads/components/AdCard/SummaryCardRightSidebar';
import {AdsStore} from './Collection/StoreComponent/AdsStore';
import {selectPagesData} from '../pages-page/store/pagesSlice';
import AdsFilterMenu from '../ads/components/Filters/FilterMenu';
import PagesFilterMenu from '../pages-page/components/Filters/FilterMenu';
import {PresetsSidebar} from 'app/shared-components/Presets/Sidebar';

const Root = styled(FusePageSimple)(({theme}) => ({
	'& .FusePageSimple-header': {
		backgroundColor: theme.palette.background.paper,
		borderBottomWidth: 0,
		borderStyle: 'solid',
		borderColor: theme.palette.divider,
	},
	'& .FusePageSimple-toolbar': {},
	'& .FusePageSimple-content': {
		maxWidth: 'none !important',
	},
	'& .FusePageSimple-sidebarHeader': {},
	'& .FusePageSimple-sidebarContent': {},
}));

const MylibraryPage = () => {
	const {isShowMylibrary, isShowAdsOrPage, isShowAdsStore, isEmptyCollection, checkedList, collectionDataTemp, collectionTitle} =
		useSelector(collectionState);
	const dispatch = useDispatch();

	const handleResetFilters = () => {
		const updatedCheckedList = checkedList.map((item) => ({
			...item,
			checked: true,
		}));
		dispatch(saveCheckedList(updatedCheckedList));
		dispatch(changeCheckedAll(true));
		const linkArray = [];
		checkedList.map((item) => {
			linkArray.push(item.link);
		});
		const updatedCollectionDataList = {
			...collectionDataTemp,
			links: linkArray,
		};
		dispatch(saveCollectionDataTemp(updatedCollectionDataList));
	};

	useEffect(() => {
		dispatch(saveCollectionTitle(collectionDataTemp?.title));
	}, [collectionDataTemp]);

	// cardsection

	const [selectedCard, setSelectedCard] = useState(null);
	const [affiliateLink, setAffiliateLink] = useState('');

	// pageListing

	const [dialogState, setDialogState] = useState({
		open: false,
		data: null,
		type: 'view',
	});

	const [sidebarWidth, setSidebarWidth] = useState(450);

	const handleCloseSidebar = () => {
		setDialogState({open: false, data: null, type: 'view'});
	};

	// filter menu

	const [isFilterMenuShow, setIsFilterMenuShow] = useState(false);
	const {isShowPresets} = useSelector(selectPagesData);

	return (
		<Root
			id="scrollableDiv"
			content={
				<Box className="w-full h-full">
					{isShowMylibrary ? (
						<Box className="flex w-full h-full">
							<Collection />
						</Box>
					) : (
						<>
							{isShowAdsOrPage ? (
								<Box className="flex flex-col gap-16 p-32">
									<AdsHeader title={collectionTitle} isFilterMenuShow={isFilterMenuShow} setIsFilterMenuShow={setIsFilterMenuShow} />
									<Box className="pt-4 flex flex-wrap gap-8">
										<Box className="flex flex-col w-full h-full pt-8">
											{false ? (
												<Box className="flex flex-col items-center justify-center pt-[30rem]">
													<Typography className="font-medium flex w-full h-[4rem] justify-center items-center">
														You don’t have ads in this collection
													</Typography>
												</Box>
											) : true ? (
												<CardSection
													selectedCard={selectedCard}
													setSelectedCard={setSelectedCard}
													affiliateLink={affiliateLink}
													setAffiliateLink={setAffiliateLink}
													type={'collection'}
													collectionDataTemp={collectionDataTemp}
												/>
											) : (
												<Box className="flex flex-col items-center justify-center pt-[30rem]">
													<Typography className="font-medium flex w-full h-[4rem] justify-center items-center">
														Oops, we couldn't find ads matching your filters
													</Typography>
													<Button variant="contained" color="primary" onClick={handleResetFilters} className="mt-16">
														Reset all filters
													</Button>
												</Box>
											)}
										</Box>
									</Box>
								</Box>
							) : (
								<Box className="flex flex-col gap-16 p-32">
									<PageHeader title={collectionTitle} isFilterMenuShow={isFilterMenuShow} setIsFilterMenuShow={setIsFilterMenuShow} />
									<Box className="pt-4 flex flex-wrap gap-8">
										<Box className="flex flex-col justify-start w-full h-full gap-16">
											{false ? (
												<Box className="flex flex-col items-center justify-center pt-[30rem]">
													<Typography className="font-medium flex w-full h-[4rem] justify-center items-center">
														You don’t have pages in this collection
													</Typography>
												</Box>
											) : true ? (
												<PagesListing
													dialogState={dialogState}
													setDialogState={setDialogState}
													type={'collection'}
													collectionDataTemp={collectionDataTemp}
												/>
											) : (
												<Box className="flex flex-col items-center justify-center pt-[30rem]">
													<Typography className="font-medium flex w-full h-[4rem] justify-center items-center">
														Oops, we couldn't find ads matching your filters
													</Typography>
													<Button variant="contained" color="primary" onClick={handleResetFilters} className="mt-16">
														Reset all filters
													</Button>
												</Box>
											)}
										</Box>
									</Box>
								</Box>
							)}
						</>
					)}
				</Box>
			}
			scroll="content"
			rightSidebarOpen={isShowAdsOrPage ? Boolean(selectedCard) : dialogState?.open}
			rightSidebarOnClose={!isShowAdsOrPage && handleCloseSidebar}
			rightSidebarContent={
				isShowAdsOrPage ? (
					<SummaryCardRightSidebar
						cardData={selectedCard}
						setSelectedCard={setSelectedCard}
						partnerLink={affiliateLink}
						sidebarWidth={sidebarWidth}
						setSidebarWidth={setSidebarWidth}
					/>
				) : (
					<PageRightBar state={dialogState} handleClose={setDialogState} sidebarWidth={sidebarWidth} setSidebarWidth={setSidebarWidth} />
				)
			}
			rightSidebarWidth={sidebarWidth}
			leftSidebarOpen={isFilterMenuShow || isShowPresets || isShowAdsStore}
			leftSidebarContent={(() => {
				if (isFilterMenuShow) {
					return isShowAdsOrPage ? (
						<AdsFilterMenu setIsFilterMenuShow={setIsFilterMenuShow} />
					) : (
						<PagesFilterMenu setIsFilterMenuShow={setIsFilterMenuShow} />
					);
				} else if (isShowAdsStore) {
					return <AdsStore />;
				} else if (isShowPresets) {
					return <PresetsSidebar type={isShowAdsOrPage ? 'ads' : 'page'} />;
				} else {
					return <></>; // Or simply return null
				}
			})()}
			leftSidebarWidth={260}
		/>
	);
};

export default MylibraryPage;
