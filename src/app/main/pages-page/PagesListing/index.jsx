import React, {useState, useMemo, useEffect, useCallback} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {Box, Grid, Typography, Button, styled} from '@mui/material';
import ReactTable, {HeaderIconCell, ReactPageTableSkelton, ReactTableSkelton} from 'app/shared-components/ReactTable';
import {
	DupIcon,
	DuplicationIcon,
	FacebookIconAds,
	InstagramIcon,
	LinkIcon,
	PerformanceIcon,
	ReachIcon,
	RocketIcon,
	TimePeriodIcon,
	UniqueIcon,
	CountryIcon,
	AuthSpinner,
} from 'app/shared-components/svgs';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import {ChangesCell, PageNameCell, WebsitesCell, CountryCell} from './TableComponents';
import {
	pageInitialState,
	selectPagesFilter,
	setPage,
	resetFilters,
	setSortDirection,
	setSortBy,
	setInfiniteScroll,
} from '../store/filterSlice';
import {useGetPagesQuery} from '../api';
import moment from 'moment';
import {selectPagesData, setHiddenPages, setIsPageLoading, setPagesData, setSavedPages, setShowSortLabel} from '../store/pagesSlice';
import {filterUpdatedValues, filterMaxUpdatedValues, formatNumberWithSpaces} from 'app/utils/index';
import InfiniteScroll from 'react-infinite-scroll-component';
import {
	userTabState,
	setIsSuccessUpdatePagesFilter,
	setIsSuccessUpdateCollectionPagesFilter,
} from 'app/theme-layouts/store/internalTabSlice';
import PagesCardHorizontal, {PageCardSkelton} from '../components/PagesCardHorizontal';
import CollectionNew from 'app/shared-components/collectionPageComponents/CollectionNew';

const StyledGrid = styled(Grid)(({theme}) => ({
	display: 'grid',
	gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
	[theme.breakpoints.up('sm')]: {
		gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
	},
	[theme.breakpoints.up('md')]: {
		gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
	},
	[theme.breakpoints.up('lg')]: {
		gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
	},
	gridGap: 16,
	marginTop: 16,
}));

const StyledPageBtn = styled(Box)(() => ({
	display: 'flex',
	alignItems: 'center',
	justifyContent: 'center',
	width: 100,
	height: 48,
	backgroundColor: '#FFFFFF',
	borderRadius: 12,
	border: '0.5px solid #D0D0D0',
	cursor: 'pointer',
}));

export default function PagesListing({dialogState, setDialogState, type, collectionDataTemp}) {
	const dispatch = useDispatch();
	const pagesFilters = useSelector(selectPagesFilter);
	const {savedPages, hiddenPages, visibleCols, showEuropeFilter, isPageLoading, isShowGridList} = useSelector(selectPagesData);
	const {page, favoritesOnly, sortBy, sortDirection, infiniteScroll} = pagesFilters;
	const updatedValues = filterUpdatedValues(pageInitialState, pagesFilters);
	let filterdFilters = filterMaxUpdatedValues(pageInitialState, updatedValues, showEuropeFilter);

	const {tempTabId} = useSelector(userTabState);

	// change some fields name

	if (filterdFilters.hasOwnProperty('dateRange')) {
		filterdFilters = {
			...filterdFilters,
			creationDate: filterdFilters.dateRange,
		};
		delete filterdFilters.dateRange;
	}
	if (filterdFilters.hasOwnProperty('advancedTechnologies')) {
		if (filterdFilters.advancedTechnologies.technologies.length == 0) delete filterdFilters.advancedTechnologies;
	}
	if (filterdFilters.hasOwnProperty('advancedCountries')) {
		if (filterdFilters.advancedCountries.countries.length == 0) delete filterdFilters.advancedCountries;
	}
	if (filterdFilters.hasOwnProperty('advancedLanguages')) {
		if (filterdFilters.advancedLanguages.languages.length == 0) delete filterdFilters.advancedLanguages;
	}

	// states
	const [message, setMessage] = useState(undefined);
	const [showResetFilter, setShowResetFilter] = useState(false);

	// infinite scroll states
	const [isPageChanged, setIsPageChanged] = useState(true);
	const [isPLoading, setPLoading] = useState(false);
	const [firstLoad, setFirstLoad] = useState(true);
	const [itemsList, setItemsList] = useState([]);

	const handlePageChange = (event, value) => {
		dispatch(setPage(value));
	};

	// api
	const {
		data: apiData,
		error,
		isLoading,
		isFetching,
		isSuccess,
		isError,
		status,
	} = useGetPagesQuery({
		page,
		favoritesOnly,
		hiddenPagesOnly: type !== 'hiddenContent' ? false : true,
		sortBy,
		sortDirection,
		tabId: tempTabId,
		collectionId: collectionDataTemp && collectionDataTemp.id,
		// storeLinks: collectionDataTemp && collectionDataTemp.links,
		...filterdFilters,
	});

	useEffect(() => {
		if (isLoading || isFetching) {
			setPLoading(true);
			if (isPageLoading) return;
			dispatch(setIsPageLoading(true));
		} else {
			if (isPageLoading) {
				dispatch(setIsPageLoading(false));
			}
		}
	}, [isLoading, isFetching, apiData, isPageLoading]);

	// infinites scroll

	const handleClickInfiniteScroll = (value) => {
		// dispatch(setPage(value));
		// dispatch(setInfiniteScroll(true));
	};

	const handlePageNameCell = (e, cellInfo, rowData) => {
		const disabledDialogHeaders = ['Actions', 'pageName'];
		if (disabledDialogHeaders.includes(cellInfo.column.id)) return;
		setDialogState({...dialogState, open: true, data: rowData});
	};

	const handleClickOnSavedAds = (rowData) => {
		//TODO: click handler for "Saved ads" link
		setDialogState({...dialogState, open: true, data: rowData});
	};

	useEffect(() => {
		const newItems = apiData?.items || [];
		if (infiniteScroll && isPageChanged && page > 1 && page == apiData?.page) {
			setItemsList([...itemsList, ...newItems]);
			setFirstLoad(false);
		} else if (!infiniteScroll) {
			setItemsList(newItems);
			setPLoading(false);
		}
		if (infiniteScroll && apiData?.isContinue === true) {
			dispatch(setPage(page + 1));
		}
	}, [apiData, isPageChanged, infiniteScroll]);

	useEffect(() => {
		if (apiData !== undefined) {
			if (collectionDataTemp && collectionDataTemp.id) {
				dispatch(setIsSuccessUpdateCollectionPagesFilter(true));
			} else dispatch(setIsSuccessUpdatePagesFilter(true));
		}
	}, [apiData]);

	useEffect(() => {
		if (infiniteScroll) {
			setIsPageChanged(true);
		}
	}, [page]);

	useEffect(() => {
		if (status === 'fulfilled' && !firstLoad && infiniteScroll) {
			setIsPageChanged(false);
		}
	}, [status]);

	useEffect(() => {
		dispatch(setPagesData(apiData));
		if (Boolean(apiData) && apiData?.items.length > 0) {
			const favPagesIds = apiData?.items.filter((page) => page.isFavorite).map((page) => page.pageId);
			const hiddenPagesIds = apiData?.items.filter((page) => page.isHidden).map((page) => page.pageId);
			dispatch(setSavedPages(favPagesIds));
			dispatch(setHiddenPages(hiddenPagesIds));
		}
	}, [apiData]);

	useEffect(() => {
		if (isError && !isLoading) {
			setMessage('Please refresh the page');
			if (error.status == 406) {
				setMessage(error.data?.message);
			}
			setPLoading(false);
			return () => {};
		}
		if (!isLoading && Boolean(apiData) && apiData?.items.length === 0) {
			setMessage("Oops, we couldn't find pages matching your filters");
			setShowResetFilter(true);
			return () => {};
		}
		if (!isLoading && Boolean(apiData) && apiData?.items.length > 0) {
			setMessage(undefined);
			return () => {};
		}
	}, [apiData, isLoading, isError, isSuccess]);

	const handleDialogClose = () => {
		setDialogState({open: false, data: null, type: 'view'});
	};

	const handleResetFilters = () => {
		setShowResetFilter(false);
		dispatch(resetFilters());
	};

	const columns = useMemo(
		() => [
			{
				Header: <HeaderIconCell name="Page" />,
				className: '',
				accessor: 'pageName',
				Cell: ({row}) => (
					<PageNameCell
						pageData={row.original}
						savedPages={savedPages}
						hiddenPages={hiddenPages}
						row={row}
						handleClickOnSavedAds={handleClickOnSavedAds}
						style={{width: 229}}
					/>
				),
			},
			{
				Header: (header) => <HeaderIconCell Icon={LinkIcon} name="Technologies" />,
				className: '',
				accessor: 'technologySlugs',
				Cell: ({value}) => <WebsitesCell value={value} style={{width: 250}} />,
				disableSorting: true,
			},
			{
				Header: (header) => <HeaderIconCell Icon={CountryIcon} name="Countries" />,
				className: '',
				accessor: 'countries',
				Cell: ({value}) => <CountryCell value={value} style={{width: 250}} />,
				disableSorting: true,
			},
			{
				Header: (header) => <HeaderIconCell Icon={RocketIcon} name="Trend" />,
				className: '!text-right',
				accessor: 'trendFactor',
				Cell: ({value}) => <div className="text-12">{formatNumberWithSpaces(value)}</div>,
			},
			{
				Header: (header) => <HeaderIconCell Icon={PerformanceIcon} name="Performance" />,
				className: '!text-right',
				accessor: 'performance',
				Cell: ({value}) => <div className="text-12">{formatNumberWithSpaces(value)}</div>,
			},
			{
				Header: (header) => <HeaderIconCell Icon={ReachIcon} name="Reach" title="Total reach of each page" />,
				className: '!text-right',
				accessor: 'audienceReach',
				isChange: true,
				changeAccessor: 'audienceReachChange7',
				Cell: ({row, value}) => <ChangesCell value={value} changeValue={row.original.audienceReachChange7} />,
			},
			{
				Header: (header) => <HeaderIconCell Icon={DuplicationIcon} name="Ads" title="Active ads" />,
				className: '!text-right',
				accessor: 'adsTotalDuplicates',
				isChange: true,
				changeAccessor: 'totalAdsChange7',
				Cell: ({row, value}) => (
					<ChangesCell
						value={value}
						changeValue={row.original.totalAdsChange7}
						checkDetailsEstimated={true}
						detailsEstimated={row.original.detailsEstimated}
					/>
				),
			},
			{
				Header: (header) => <HeaderIconCell Icon={UniqueIcon} name="Unique" title="Unique ads" />,
				className: '!text-right',
				accessor: 'adsAmount',
				isChange: true,
				changeAccessor: 'uniqueAdsChange7',
				Cell: ({row, value}) => (
					<ChangesCell
						value={value}
						changeValue={row.original.uniqueAdsChange7}
						checkDetailsEstimated={true}
						detailsEstimated={row.original.detailsEstimated}
					/>
				),
			},

			{
				Header: (header) => <HeaderIconCell Icon={DupIcon} name="Dup" title="Average duplicates" />,
				className: '!text-right',
				accessor: 'averageDuplicates',
				Cell: ({value}) => <div className="text-12">{formatNumberWithSpaces(value)}</div>,
			},
			{
				Header: (header) => <HeaderIconCell Icon={FacebookIconAds} name="Likes" />,
				className: '!text-right',
				accessor: 'pageLikes',
				Cell: ({value}) =>
					isNaN(value) || value == 0 ? (
						<></>
					) : (
						<div className="text-12" style={{whiteSpace: 'nowrap'}}>
							{formatNumberWithSpaces(value)}
						</div>
					),
			},
			{
				Header: (header) => <HeaderIconCell Icon={InstagramIcon} name="Followers" />,
				className: '!text-right',
				accessor: 'pageIgFollowers',
				Cell: ({value}) =>
					isNaN(value) || value == 0 ? (
						<></>
					) : (
						<div className="text-12" style={{whiteSpace: 'nowrap'}}>
							{formatNumberWithSpaces(value)}
						</div>
					),
			},
			{
				Header: (header) => <HeaderIconCell Icon={TimePeriodIcon} name="Creation date" title={'Creation date'} />,
				className: '!text-center',
				accessor: 'pageCreatedAt',
				Cell: ({value}) => {
					return <div className="text-12">{value ? moment(value).format('MMM DD, YYYY') : ''}</div>;
				},
			},
		],
		[savedPages, hiddenPages, itemsList, infiniteScroll],
	);

	const handleChange = (value) => {
		dispatch(setPage(value));
	};

	const handleCardClick = useCallback((card) => {
		setDialogState({open: true, data: card, type: 'card'});
	}, []);

	if (isPLoading && !infiniteScroll) {
		return (
			<Box className="flex-1 pt-16">
				{!isShowGridList ? (
					<ReactPageTableSkelton />
				) : (
					<Grid container spacing={2} className="pl-8">
						<StyledGrid container>
							{[1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1].map((card, index) => (
								<Grid item key={index}>
									<PageCardSkelton />
								</Grid>
							))}
						</StyledGrid>
					</Grid>
				)}

				<Box className="flex justify-center items-center pt-32 gap-8">
					<StyledPageBtn disabled={page <= 1} onClick={() => handleChange(Math.max(1, page - 1))}>
						<ChevronLeftIcon />
						<p className="text-14 font-bold pt-2 pr-4">Previous</p>
					</StyledPageBtn>
					<Box
						className="flex justify-center items-center w-[50rem] h-[4.8rem] rounded-12 bg-[#FFFFFF]"
						sx={{
							border: '0.5px solid #D0D0D0',
						}}
					>
						<AuthSpinner />
					</Box>
					<StyledPageBtn onClick={() => handleChange(page + 1)} disabled={page >= itemsList.length}>
						<p className="text-14 font-bold pt-2 pl-4">Next</p>
						<ChevronRightIcon />
					</StyledPageBtn>
				</Box>
			</Box>
		);
	}
	if (message) {
		return (
			<Box style={{height: '70vh'}} className="flex items-center justify-center w-full">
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
	return (
		<>
			<Box>
				{!message && itemsList.length > 0 && (
					<>
						{!isShowGridList ? (
							<Box>
								<InfiniteScroll
									dataLength={itemsList.length}
									next={() => {
										dispatch(setPage(page + 1));
									}}
									// loader={<>Loading...</>}
									scrollableTarget="tableScrolling"
									hasMore={infiniteScroll && (itemsList.length > 0 || apiData?.isContinue)}
									className="!overflow-visible"
								>
									<ReactTable
										columns={visibleCols
											.filter((col) => col.visible && columns.find((column) => column.accessor == col.accessor))
											.map((col) => columns.find((column) => column.accessor == col.accessor))}
										data={itemsList}
										headerSticky
										handleRowClick={handlePageNameCell}
										dialogState={dialogState}
										setSortDirection={setSortDirection}
										setSortBy={setSortBy}
										sortDirection={sortDirection}
										sortBy={sortBy}
										setShowSortLabel={setShowSortLabel}
										type={'pagesLibrary'}
									/>
								</InfiniteScroll>
							</Box>
						) : (
							<StyledGrid container>
								{itemsList.map((card, index) => (
									<Grid item key={index}>
										<PagesCardHorizontal
											index={`index-${index}`}
											cardData={card}
											isSelected={dialogState ? dialogState.data?.pageId === card?.pageId : false}
											handleClick={() => handleCardClick(card)}
											type={type}
										/>
									</Grid>
								))}
							</StyledGrid>
						)}

						{/* <Grid container spacing={2} className="block sm:hidden">
							{itemsList.map((card, index) => (
								<Grid item sm={12} key={`${Math.random()}`}>
									<PagesCard
										index={`index-${index}`}
										cardData={card}
										handleClickOnSaveAds={handlePageNameCell}
										savedPages={savedPages}
										hiddenPages={hiddenPages}
									/>
								</Grid>
							))}
						</Grid> */}
					</>
				)}
			</Box>

			<Box className="flex justify-center items-center p-32 gap-8">
				<StyledPageBtn
					disabled={page <= 1}
					className={`${page <= 1 ? 'bg-[#EBEBEB]' : ' cursor-no-drop'}`}
					onClick={() => handleChange(Math.max(1, page - 1))}
				>
					<ChevronLeftIcon />
					<p className="text-14 font-bold pt-2 pr-4">Previous</p>
				</StyledPageBtn>
				<Box
					className="flex justify-center items-center w-[50rem] h-[4.8rem] p-16 gap-8 rounded-12 bg-[#FFFFFF] cursor-pointer"
					sx={{
						border: '0.5px solid #D0D0D0',
					}}
					onClick={() => handleClickInfiniteScroll(page + 1)}
				>
					<p className="font-bold text-14 text-[#242424]">Load more pages (Infinite scroll)</p>
				</Box>
				<StyledPageBtn
					onClick={() => handleChange(page + 1)}
					disabled={page >= itemsList.length}
					className={`${page >= itemsList.length ? 'bg-[#EBEBEB]' : ' cursor-no-drop'}`}
				>
					<p className="text-14 font-bold pt-2 pl-4">Next</p>
					<ChevronRightIcon />
				</StyledPageBtn>
			</Box>

			<CollectionNew />
		</>
	);
}
