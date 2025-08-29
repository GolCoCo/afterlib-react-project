import React, {useEffect, useRef, useState} from 'react';
import {useSelector, useDispatch} from 'react-redux';
import {Box, styled, Divider, useTheme, Grid, useMediaQuery, Popover} from '@mui/material';
import Typography from '@mui/material/Typography';
import {
	DuplicationIcon,
	DupIcon,
	InstagramIcon,
	ReachIcon,
	UniqueIcon,
	InfiniteScrollSpinner,
	RocketIcon,
	PerformanceIcon,
	FacebookIconPages,
	CategoryIcon,
	CurrentProgressionIcon,
	CreationdatePagesSmallIcon,
	PageEuropeanIcon,
	CollectionShareIcon,
	DownloadIcon,
	RedirectIcon,
	ArrowForwardIcon,
	CopyClipboardIcon,
	BellIcon,
	SquareBoxIcon,
	ThreadsBigIcon,
	FacebookIcon,
	HiddenIcon,
	BackToTopIcon,
} from 'app/shared-components/svgs';
import jwtDecode from 'jwt-decode';
import {selectAdsFilters} from '../../ads/store/filterSlice';
import {CompareChartJSAreaChart} from 'app/shared-components/ChartJSAreaChart';
import {
	useGetAdsByPageMutation,
	useGetPagesHistoryMutation,
	useHidePageApiMutation,
	useSavePageCollectionMutation,
} from '../../pages-page/api';
import AdCard from '../../ads/components/AdCard';
import {TechnologySection} from './technologySection';
import {CategorySection} from './categorySection';
import {CountrySection} from './countrySection';
import {BoxComponent} from './boxComponent';
import {changeIsSeeAllAds, savePagesCheckedList, selectPagesData} from '../../pages-page/store/pagesSlice';
import {changeIsOpenSuccessToast} from '../store/metaPageSlice';
import FiltersShortcuts from '../../ads/components/Filters/FiltersShortcuts';
import {endOfDay} from 'date-fns';
import Filters from '../../ads/components/Filters';
import {useGetCollectionQuery} from '../../Mylibrary/api';
import {SaveToCollectionPopover} from 'app/shared-components/SaveToCollectionPopover';
import {setContentRef, userTabState} from 'app/theme-layouts/store/internalTabSlice';
import {MetaPageOption} from './metaPageOption';
import {MetaPageAdsCard} from './metaPageAdsCard';

const StyledInfoBox = ({value, IconComponent, isBadge}) => {
	return (
		<Box className="flex items-center gap-2 h-[1.4rem]">
			{IconComponent && <IconComponent stroke="#999999" size={14} />}
			<p className="font-medium text-10 text-[#999999]">
				{value}
				{isBadge && 'K'}
			</p>
		</Box>
	);
};

export default function MetaPageContent({state, isFilterMenuShow, setIsFilterMenuShow}) {
	const StyledBodyBox = styled(Box)(({theme}) => ({
		border: '1px solid ' + theme.palette.text.primary_5,
		height: 320,
		borderRadius: 8,
	}));

	const theme = useTheme();
	const matchesXS = useMediaQuery(theme.breakpoints.down('sm'));
	const matchesSM = useMediaQuery(theme.breakpoints.between('sm', 'lg'));

	const dispatch = useDispatch();

	const img = state && state.data && state.data.media?.find((item) => item.type === 'PA_PP');

	const allAdsRef = useRef(null);

	// page chart

	const [pagesHistory, setPagesHistory] = useState([]);

	const [getPagesHistory, {data: getPagesData, isLoading: getPagesIsLoading, isSuccess: getPagesIsSuccess}] = useGetPagesHistoryMutation();
	useEffect(() => {
		if (state)
			getPagesHistory({
				pageId: state.data.pageId,
				dt_start: state.data.createdAt,
				dt_end: endOfDay(new Date(), {weekStartsOn: 1}).toISOString(),
			});
	}, [state]);

	useEffect(() => {
		if (getPagesIsSuccess) {
			setPagesHistory(getPagesData.data);
		}
	}, [getPagesIsSuccess]);

	const [datePeriod, setDatePeriod] = useState([new Date(2022, 0, 1), endOfDay(new Date(), {weekStartsOn: 1})]);

	const filteredData = (data) => {
		if (pagesHistory.adMovHistory && pagesHistory.adMovHistory.length > 0 && data && data.data) {
			let frtDate = pagesHistory.adMovHistory[0].movedAt;
			let sndDate = pagesHistory.adMovHistory[pagesHistory.adMovHistory.length - 1].movedAt;
			return {
				data: data.filter((item) => item.movedAt >= frtDate && item.movedAt <= sndDate),
			};
		}
		return data;
	};

	// chart width

	const [chartWidth, setChartWidth] = useState(600);
	const containerRef = useRef(null);

	useEffect(() => {
		const updateChartWidth = () => {
			if (containerRef.current) {
				setChartWidth(containerRef.current.offsetWidth);
			}
		};

		updateChartWidth();

		const resizeObserver = new ResizeObserver(updateChartWidth);
		if (containerRef.current) {
			resizeObserver.observe(containerRef.current);
		}

		window.addEventListener('resize', updateChartWidth);

		return () => {
			if (containerRef.current) {
				resizeObserver.unobserve(containerRef.current);
			}
			window.removeEventListener('resize', updateChartWidth);
		};
	}, []);

	const tempContentRef = useRef(null);
	const {contentRef} = useSelector(userTabState);

	tempContentRef.current = contentRef;
	// sticky

	const allAdsContentRef = useRef(null);
	const [hasMovedAway, setHasMovedAway] = useState(true);

	useEffect(() => {
		const handleScroll = () => {
			if (allAdsContentRef.current) {
				const rect = allAdsContentRef.current.getBoundingClientRect();
				if (rect.top <= 0 && hasMovedAway) {
					setHasMovedAway(false);
				} else if (rect.top > 0 && !hasMovedAway) {
					setHasMovedAway(true);
				}
			}
		};
		if (tempContentRef.current) {
			tempContentRef.current.addEventListener('scroll', handleScroll);
			return () => tempContentRef.current.removeEventListener('scroll', handleScroll);
		}
	}, [hasMovedAway]);

	// Back To Top

	const topDivRef = useRef(null);

	const scrollTopDiv = () => {
		// if (tempContentRef.current && topDivRef.current) {
		// 	tempContentRef.current = contentRef;
		// 	requestAnimationFrame(() => {
		// 		topDivRef.current.scrollIntoView({behavior: 'smooth'});
		// 	});
		// }
	};

	// download ads

	const scrollToAllAdsDiv = () => {
		// if (tempContentRef.current && allAdsRef.current) {
		// 	const childPosition = allAdsRef.current.offsetTop - tempContentRef.current.offsetTop;
		// 	tempContentRef.current.scrollTop = childPosition;
		// 	requestAnimationFrame(() => {
		// 		allAdsRef.current.scrollIntoView({behavior: 'smooth'});
		// 	});
		// }
	};

	return (
		<>
			{state && state.data && (
				<Box className="flex flex-col w-full h-full gap-32 p-32" ref={topDivRef}>
					<Box className={`flex flex-row-reverse gap-32 w-full ${matchesSM || matchesXS ? ' flex-col' : ''}`}>
						<MetaPageOption state={state} scrollToAllAdsDiv={scrollToAllAdsDiv} />

						<Box className={`flex flex-1 flex-col items-start gap-32 overflow-hidden ${matchesSM || matchesXS ? 'w-full' : 'w-full md:w-2/3'}`}>
							<Box className="flex flex-col items-start gap-8 w-full">
								<Box className="grid lg:grid-cols-3 md:grid-cols-2 sx:grid-cols-1 gap-8 w-full">
									<BoxComponent
										header="Unique ads"
										IconComponent={UniqueIcon}
										content={state.data.adsAmount}
										isBadge={true}
										percent={state.data.uniqueAdsChange7}
									/>
									<BoxComponent
										header="Total Ads"
										IconComponent={DuplicationIcon}
										content={state.data.adsTotalDuplicates}
										isBadge={true}
										percent={state.data.totalAdsChange7}
									/>
									<BoxComponent header="Ads duplications rate" IconComponent={DupIcon} content={state.data.averageDuplicates} isBadge={true} />
									<BoxComponent
										header="Page reach"
										IconComponent={ReachIcon}
										isBadge={true}
										content={state.data.audienceReach}
										percent={state.data.audienceReachChange7}
									/>
									<BoxComponent header="Performance" IconComponent={PerformanceIcon} content={state.data.performance} />
									<BoxComponent header="Trend" IconComponent={RocketIcon} content={state.data.trendFactor} />
								</Box>
								<Box className="flex flex-col gap-8 w-full">
									<CategorySection cardData={state.data} />
									<TechnologySection cardData={state.data} />
									<CountrySection cardData={state.data} />
								</Box>
							</Box>

							<Box className="flex flex-row-reverse gap-32 w-full">
								<Box className="flex flex-1 flex-col gap-12 overflow-hidden">
									<Box className="flex items-center justify-between gap-4">
										<p className="font-medium text-14">Percentage change</p>
										<Box className="flex gap-2">
											<Box
												className="flex justify-center items-center p-4 gap-4 bg-[#FFFFFF] rounded-4"
												sx={{
													border: '1px solid #D0D0D0',
												}}
											>
												<CurrentProgressionIcon className="pb-1" />
												<p className="font-medium text-10 text-[#242424]">All data</p>
											</Box>
											<Box
												className="flex justify-center items-center p-4 gap-4 bg-[#FFFFFF] rounded-4"
												sx={{
													border: '1px solid #D0D0D0',
												}}
											>
												<CreationdatePagesSmallIcon size={12} className="pb-1" />
												<p className="font-medium text-10 text-[#242424]">All time</p>
											</Box>
										</Box>
									</Box>
									<StyledBodyBox ref={containerRef} className="flex items-center justify-center p-10 m-8">
										{getPagesIsLoading ? (
											<InfiniteScrollSpinner />
										) : (
											pagesHistory &&
											pagesHistory.adMovHistory &&
											pagesHistory.audienceReachHistory && (
												<CompareChartJSAreaChart
													dataActive={pagesHistory.adMovHistory}
													dataAudience={filteredData(pagesHistory.audienceReachHistory)}
													xField={'movedAt'}
													xFieldType={'date'}
													yAdField="duplicates"
													yAuField="audienceReach"
													width={chartWidth}
													height={270}
													datePeriod={datePeriod}
													showType={'sidebar'}
												/>
											)
										)}
									</StyledBodyBox>
								</Box>
							</Box>
						</Box>
					</Box>
					<Divider
						orientation="horizontal"
						flexItem
						style={{
							backgroundColor: '#D0D0D0',
						}}
					/>

					<MetaPageAdsCard
						state={state}
						allAdsRef={allAdsRef}
						allAdsContentRef={allAdsContentRef}
						scrollToAllAdsDiv={scrollToAllAdsDiv}
						isFilterMenuShow={isFilterMenuShow}
						setIsFilterMenuShow={setIsFilterMenuShow}
					/>

					{!hasMovedAway && (
						<Box className="fixed top-44 flex gap-4">
							<Box
								className="flex items-center p-8 gap-4 h-[4.8rem] bg-[#FFFFFF] relative z-999 rounded-12"
								sx={{
									border: '0.5px solid #D0D0D0',
									boxShadow: '0px 3px 4px rgba(41, 44, 44, 0.16), 0px 0px 0.5px rgba(0, 0, 0, 0.5)',
								}}
							>
								<Box className="pb-7">
									<FiltersShortcuts isFilterMenuShow={isFilterMenuShow} setIsFilterMenuShow={setIsFilterMenuShow} />
								</Box>
								<Box
									className="flex h-[3.2rem] items-center justify-center p-8 gap-4 bg-[#FFFFFF] rounded-8 cursor-pointer"
									sx={{
										border: '0.5px solid #D0D0D0',
									}}
									onClick={scrollTopDiv}
								>
									<BackToTopIcon />
									<p className="font-medium text-12 text-[#242424]">Back To Top</p>
								</Box>
							</Box>

							<Box
								className="flex items-center p-8 gap-8 h-[4.8rem] bg-[#FFFFFF] relative z-999 rounded-12"
								sx={{
									border: '0.5px solid #D0D0D0',
									boxShadow: '0px 3px 4px rgba(41, 44, 44, 0.16), 0px 0px 0.5px rgba(0, 0, 0, 0.5)',
								}}
							>
								<img
									src={`${import.meta.env.REACT_APP_CDN_URL}/${img?.url}`}
									alt={img?.reference_ID}
									onError={(e) => (e.target.src = '/assets/afterlib/images/meta-images/page-default.png')}
									className="w-[3.2rem] h-[3.2rem]"
								/>
								<Box className="flex flex-col items-start gap-2">
									<p className="font-bold text-[#242424] text-14">{state.data.pageName}</p>
									<Box className="flex items-center gap-6">
										<StyledInfoBox value={state.data.adsAmount} IconComponent={UniqueIcon} isBadge={false} />
										<StyledInfoBox value={state.data.adsTotalDuplicates} IconComponent={DuplicationIcon} isBadge={true} />
										<StyledInfoBox value={state.data.averageDuplicates} IconComponent={DupIcon} isBadge={false} />
										<StyledInfoBox value={state.data.audienceReach} IconComponent={ReachIcon} isBadge={true} />
									</Box>
								</Box>
							</Box>
						</Box>
					)}
				</Box>
			)}
		</>
	);
}
