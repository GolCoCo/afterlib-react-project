import React, {useEffect, useRef, useState} from 'react';
import {useSelector, useDispatch} from 'react-redux';
import {Box, styled, Divider, useTheme, Menu, Popover} from '@mui/material';
import Typography from '@mui/material/Typography';
import {changeIsSeeAllAds, saveCardData, selectPagesData} from '../store/pagesSlice';
import {
	DuplicationIcon,
	DupIcon,
	InstagramIcon,
	ReachIcon,
	UniqueIcon,
	InfiniteScrollSpinner,
	MoreHorizentalIcon,
	CloseIconSmall,
	RocketIcon,
	PerformanceIcon,
	FacebookIconPages,
	CreationdatePagesIcon,
	CategoryIcon,
	CurrentProgressionIcon,
	CreationdatePagesSmallIcon,
	ThreadsBigIcon,
	CollectionsBigIcon,
	ArrowBackIcon,
	ArrowForwardIcon,
} from 'app/shared-components/svgs';
import {useGetAdsByPageMutation, useGetPagesHistoryMutation, useSavePageCollectionMutation} from '../api';
import ReactCountryFlag from 'react-country-flag';
import jwtDecode from 'jwt-decode';
import {selectAdsFilters} from '../../ads/store/filterSlice';
import websiteList from 'app/shared-components/static/websiteList';
import countryCodeLookup from 'country-code-lookup';
import {CompareChartJSAreaChart} from 'app/shared-components/ChartJSAreaChart';
import {useNavigate} from 'react-router-dom';
import {useAddUserTabMutation} from 'app/theme-layouts/layout1/api';
import {setTempTab, setIsIncrement, setTempTabId, setTempTabType, setActiveMenu} from 'app/theme-layouts/store/internalTabSlice';
import {userTabState} from 'app/theme-layouts/store/internalTabSlice';
import {saveActiveItem, isDarkMode} from 'app/utils/index';
import {savePagesHistory} from '../store/pagesSlice';
import Carousel from 'react-multi-carousel';
import {endOfDay} from 'date-fns';
import {PagesOptions} from '../components/PagesOptions';
import {SaveToCollectionPopover} from 'app/shared-components/SaveToCollectionPopover';
import {PageRightBarBottom} from '../components/PageRightBarBottom';
import {Resizable} from 're-resizable';
import {CircularProgressbarWithChildren, buildStyles} from 'react-circular-progressbar';
import RadialSeparators from 'app/shared-components/RadialSeparators';

var adsData = [],
	fetching = false;

export default function PageRightBar({state = {}, handleClose, sidebarWidth, setSidebarWidth}) {
	const [isPageBlocked, setIsPageBlocked] = useState(false);
	const theme = useTheme();
	const navigate = useNavigate();
	const dispatch = useDispatch();

	const [tempPage, setTempPage] = useState(1);

	const adsFilters = useSelector(selectAdsFilters);
	const {sortBy, sortDirection} = adsFilters;

	const sortByList = ['ad_duplicates', 'ad_trendFactor', 'ad_performance', 'moved_percentage', 'audience_reach', 'ad_date'];
	const [sortByTemp, setSortByTemp] = useState(sortByList.includes(sortBy) ? sortBy : 'ad_performance');
	const [sortDirectionTemp, setSortDirectionTemp] = useState(sortDirection);

	const [getAdsByPageId, {data, isLoading, isSuccess, isError, error}] = useGetAdsByPageMutation();

	const pageRef = useRef(tempPage);

	const img = state && state.data && state.data.media?.find((item) => item.type === 'PA_PP');

	// open click show pageOption

	const anchorElRef = useRef(null);
	const [anchorEl, setAnchorEl] = useState(null);
	const open = Boolean(anchorEl);
	const {savedPages, hiddenPages} = useSelector(selectPagesData);

	const handleClickOption = () => {
		setAnchorEl(anchorElRef.current);
	};

	const handleCloseOption = () => {
		setAnchorEl(null);
	};

	// filter image (repeat image remove)

	const [imageList, setImageList] = useState([]);

	// click save collection

	const anchorElRefSaveCollection = useRef(null);
	const [anchorElSaveCollection, setAnchorElSaveCollection] = useState(null);
	const openSaveCollection = Boolean(anchorElSaveCollection);

	const handleClickSaveCollection = () => {
		setAnchorElSaveCollection(anchorElRefSaveCollection.current);
	};

	const handleCloseSaveCollection = () => {
		setAnchorElSaveCollection(null);
	};

	// MetaPage

	const [addUserTab, {data: addTabData, isSuccess: addTabIsSuccsess, isError: addTabIsError}] = useAddUserTabMutation();
	const {isExistingSingleTabArray} = useSelector(userTabState);

	// pages chartdata

	const [getPagesHistory, {data: getPagesData, isLoading: getPagesIsLoading, isSuccess: getPagesIsSuccess}] = useGetPagesHistoryMutation();
	const [datePeriod, setDatePeriod] = useState([new Date(2022, 0, 1), endOfDay(new Date(), {weekStartsOn: 1})]);

	const filteredData = (data) => {
		if (getPagesData.data.adMovHistory && getPagesData.data.adMovHistory.length > 0 && data && data.data) {
			let frtDate = getPagesData.data.adMovHistory[0].movedAt;
			let sndDate = getPagesData.data.adMovHistory[getPagesData.data.adMovHistory.length - 1].movedAt;
			return {
				data: data.filter((item) => item.movedAt >= frtDate && item.movedAt <= sndDate),
			};
		}
		return data;
	};

	useEffect(() => {
		if (state.open)
			getPagesHistory({
				pageId: state.data.pageId,
				dt_start: state.data.createdAt,
				dt_end: endOfDay(new Date(), {weekStartsOn: 1}).toISOString(),
			});
	}, [state]);

	useEffect(() => {
		if (getPagesIsSuccess) {
			dispatch(savePagesHistory(getPagesData.data));
		}
	}, [getPagesIsSuccess]);

	useEffect(() => {
		pageRef.current = tempPage;
	}, [tempPage]);

	useEffect(() => {
		if (state.data?.pageId) {
			adsData = [];
			const payload = {
				pageId: state.data?.pageId,
				pageNumber: tempPage,
				sortBy: sortByTemp,
				sortDirection: sortDirectionTemp,
				showRemoved: 1,
			};
			getAdsByPageId(payload);
		}
	}, [sortByTemp, sortDirectionTemp, state.data?.pageId]);

	useEffect(() => {
		if (data && !isLoading && isSuccess) {
			fetching = false;
			data.items.forEach((item) =>
				adsData.push({
					...item,
					isRemovedPage: isPageBlocked,
					isBlockedAd: item.sysStatus === 'REMOVED_LQ',
				}),
			);
		}
		const updateAdsData = adsData
			.flatMap((item) => item.media)
			.filter((mediaItem) => mediaItem.url.split('.').pop() === 'jpg')
			.reduce((unique, mediaItem) => {
				const exists = unique.some((item) => item.url === mediaItem.url);
				if (!exists) {
					unique.push(mediaItem);
				}
				return unique;
			}, []);
		setImageList(updateAdsData);
	}, [data, isLoading, isSuccess]);

	useEffect(() => {
		if (isError) {
			adsData = [];
			fetching = false;
		}
	}, [isError]);

	const goMetaPage = (state) => {
		const isExist =
			isExistingSingleTabArray.length !== 0 ? isExistingSingleTabArray?.some((obj) => obj.hasOwnProperty(state.data.pageName)) : false;
		dispatch(saveCardData(state));
		if (!isExist) {
			const newTab = {
				tabType: 'metaPage',
				lastFilter: {
					name: state.data.pageName,
					cardData: state,
				},
			};
			addUserTab(newTab);
			dispatch(setTempTab(newTab));
			saveActiveItem({tabData: newTab, etcData: {}});
		} else {
			const activeMetaPageTab = isExistingSingleTabArray.find((tab) => {
				for (let key in tab) {
					if (key.includes(state.data.pageName)) {
						return true;
					}
				}
				return false;
			});
			dispatch(setActiveMenu('metaPage' + state.data.pageName));
			saveActiveItem({
				tabData: {
					tabType: 'metaPage',
					lastFilter: {
						name: state.data.pageName,
						cardData: activeMetaPageTab.lastFilter.cardData,
					},
				},
				etcData: {},
			});
		}
		handleClose();
	};

	useEffect(() => {
		if (addTabIsSuccsess) {
			dispatch(setTempTabType(addTabData.data.result.tabType));
			dispatch(setTempTabId(addTabData.data.result.id));
			dispatch(setIsIncrement(true));
			navigate('/metaPage');
		}
	}, [addTabIsSuccsess]);

	// pages ads image carousel

	const responsive = {
		desktop: {
			breakpoint: {max: 3000, min: 1600},
			items: 3,
		},
		mobile: {
			breakpoint: {max: 768, min: 0},
			items: 2,
		},
	};

	// go all ads

	const seeAllAds = () => {
		dispatch(changeIsSeeAllAds(true));
		goMetaPage(state);
	};

	const [isResizing, setIsResizing] = useState(false);
	const [lastPosition, setLastPosition] = useState(0);

	// Start resizing
	const [size, setSize] = React.useState({
		left: 0,
		top: 100,
		width: sidebarWidth,
		height: 200,
	});
	const [dragStartSize, setDragStartSize] = React.useState();

	const onResize = React.useCallback(
		({delta, direction, size}) => {
			if (!dragStartSize) {
				return;
			}
			const directions = ['top', 'left', 'topLeft', 'bottomLeft', 'topRight'];

			if (directions.indexOf(direction) !== -1) {
				let newLeft = size.left;

				if (direction === 'left') {
					newLeft = dragStartSize.left - delta.width;
				} else {
					newLeft = dragStartSize.left - delta.width;
				}

				// setSize({
				// 	...size,
				// 	left: newLeft,
				// });
				const tWidth = sidebarWidth + delta.width;
				if (tWidth > 400) {
					setSidebarWidth(tWidth);
				} else if (tWidth < 600) {
					setSidebarWidth(tWidth);
				}
			}
		},
		[dragStartSize],
	);

	const CarouselButtonGroup = ({next, previous, goToSlide, ...rest}) => {
		const {
			carouselState: {currentSlide, totalItems, slidesToShow},
		} = rest;
		return (
			<div className="absolute w-full">
				<button
					className={`absolute top-[102px] left-[16px] w-[48px] h-[48px] flex justify-center items-center rounded-[12px] disabled:cursor-not-allowed ${
						currentSlide === 0 ? 'text-[#DCDCE5] cursor-not-allowed' : 'text-[#242424]'
					}`}
					onClick={() => previous()}
				>
					<ArrowBackIcon />
				</button>
				<button
					className={`absolute top-[102px] right-[16px] w-[48px] h-[48px] flex justify-center items-center rounded-[12px] disabled:cursor-not-allowed ${
						currentSlide === totalItems - slidesToShow ? 'text-[#DCDCE5] cursor-not-allowed' : 'text-[#242424]'
					}`}
					onClick={() => next()}
				>
					<ArrowForwardIcon />
				</button>
			</div>
		);
	};

	const BoxComponent = ({header, IconComponent, content, isBadge = false, percent}) => {
		const StyledBox = styled(Box)(({theme}) => ({
			'& .CircularProgressbar path': {
				stroke: 'unset !important',
			},
		}));

		return (
			<Box className="flex border-1 border-[#D0D0D0] cursor-pointer p-6 gap-4 rounded-8">
				<Box className="flex w-full flex-col ">
					<Box className="flex flex-col items-start gap-4">
						<Box className="flex gap-4">
							{IconComponent && <IconComponent stroke={theme.palette.text.primary} size={16} />}
							<p className="text-12 text-[#242424]">{header}</p>
						</Box>
						{(header === 'Performance' || header === 'Trend') &&
							(content > 60 && content < 100 ? (
								<p className="text-12 text-[#242424] font-medium">High</p>
							) : content > 30 && content <= 60 ? (
								<p className="text-12 text-[#242424] font-medium">Mid</p>
							) : content <= 30 ? (
								<p className="text-12 text-[#242424] font-medium">Low</p>
							) : null)}
					</Box>
					{header !== 'Performance' && header !== 'Trend' && (
						<Box className="flex items-start gap-4">
							<p className="text-12 text-[#242424] font-medium">{content}</p>
							{isBadge &&
								(header == 'Ads duplications rate' ? (
									<Box className="flex items-center h-full px-4 roudned-4">
										<p className="text-[#000] text-10 font-medium">%</p>
									</Box>
								) : (
									percent !== '0.00' && (
										<Box className="flex items-center h-full bg-[#E6FDF1] roudned-4">
											<p className="text-[#15B725] text-10 font-medium">{`(${percent}%)`}</p>
										</Box>
									)
								))}
						</Box>
					)}
				</Box>
				{(header == 'Performance' || header == 'Trend') && (
					<StyledBox sx={{width: '28%', maxWidth: '40px'}}>
						<CircularProgressbarWithChildren
							value={content}
							text={`${content}`}
							strokeWidth={6}
							styles={buildStyles({
								strokeLinecap: 'butt',
								textSize: '35px',
								textColor: theme.palette.text.primary,
							})}
						>
							<RadialSeparators count={10} value={content} />
						</CircularProgressbarWithChildren>
					</StyledBox>
				)}
			</Box>
		);
	};

	const TechnologySection = ({cardData}) => {
		let technologyList =
			cardData.technologySlugs == null
				? []
				: cardData.technologySlugs
						.map((slug) => {
							let filteredList = websiteList.find((website) => website.slug.toLowerCase() === slug.toLowerCase());
							return filteredList;
						})
						.filter(Boolean);
		return (
			<Box className="flex flex-col border-1 border-[#D0D0D0] cursor-pointer p-6 rounded-8">
				<p className="text-12 text-[#242424]">Technology</p>
				<Box className="flex items-center flex-wrap space-x-4 font-medium country-count text-12">
					{technologyList.map((tech, index) => {
						return (
							<Box key={index} className="flex items-center space-x-10">
								<img className="w-16 h-16" src={`/assets/afterlib/images/tech-icons/${tech.slug}.png`} alt={tech.slug} />
								<Typography className="text-12">{tech.label}</Typography>
							</Box>
						);
					})}
				</Box>
			</Box>
		);
	};

	const CountrySection = ({cardData}) => {
		const countriesList =
			cardData.countries == null
				? []
				: cardData.countries
						.filter((countryCode) => countryCode && (countryCode.length == 2 || countryCode.length === 3))
						.map((countryCode) => countryCodeLookup.byIso(countryCode))
						.filter((countryCode) => countryCode != null);

		return (
			<Box className="flex flex-col border-1 border-[#D0D0D0] cursor-pointer p-6 rounded-8">
				<p className="text-12 text-[#242424]">Countries</p>
				<Box className="flex items-center flex-wrap space-x-4 font-medium country-count text-12">
					{countriesList[0] !== 'ALL' &&
						countriesList.map((country, index) => (
							<Box className="flex justify-center" key={index}>
								<ReactCountryFlag
									countryCode={country?.iso2}
									aria-label={country?.iso2}
									title={country?.country}
									svg
									style={{
										width: '16px',
										height: '16px',
										marginRight: '5px',
									}}
								/>
								<Typography className="text-12">
									{country?.country}
									{index == countriesList.length - 1 ? '' : ' , '}
								</Typography>
							</Box>
						))}
				</Box>
			</Box>
		);
	};

	const CategorySection = ({cardData}) => {
		const CategoryList = cardData.category == null ? [] : cardData.category;

		return (
			<Box className="flex flex-col border-1 border-[#D0D0D0] cursor-pointer p-6 rounded-8">
				<Box className="flex gap-4">
					<CategoryIcon />
					<p className="text-12 text-[#242424]">Category</p>
				</Box>
				<Box className="flex items-center flex-wrap space-x-4 font-medium country-count text-12">
					{CategoryList[0] !== 'ALL' &&
						CategoryList.map((category, index) => (
							<Box className="flex justify-center" key={index}>
								<Typography className="text-12">
									{category?.category}
									{index == CategoryList.length - 1 ? '' : ' , '}
								</Typography>
							</Box>
						))}
				</Box>
			</Box>
		);
	};

	const StyledBodyBox = styled(Box)(({theme}) => ({
		border: '1px solid ' + theme.palette.text.primary_5,
		height: 320,
		width: 587,
		borderRadius: 8,
	}));

	const StyledFilterMenu = styled(({overFlow, ...otherProps}) => <Menu {...otherProps} />)(({overFlow}) => ({
		position: 'fixed',
		top: 0,
		left: 0,
		'& .MuiPaper-root': {
			boxShadow: '0px 4px 6px 8px rgba(53, 35, 10, 0.08)',
			borderRadius: 8,
			minWidth: 282,
			left: 312,
			overflow: overFlow,
		},
		'& .MuiList-root': {
			padding: '0px',
		},
	}));

	return (
		<>
			{state && state.data && (
				<Resizable
					enable={{
						top: false,
						right: false,
						bottom: false,
						left: true,
						topRight: false,
						bottomRight: false,
						bottomLeft: false,
						topLeft: false,
					}}
					className="border rounded-16"
					style={{
						position: 'relative',
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
						left: `${size.left}px`,
						boxSizing: 'border-box',
						background: isDarkMode() ? 'unset' : '#FFFFFF',
					}}
					lockAspectRatio={true}
					onResizeStart={() => {
						setDragStartSize(size);
					}}
					onResize={(event, direction, elementRef, delta) => {
						onResize({delta, direction, size});
					}}
					onResizeStop={() => {
						setDragStartSize(undefined);
					}}
					width={sidebarWidth}
					minWidth={400}
					maxWidth={650}
				>
					<Box className="flex flex-col w-full h-full">
						<Box className="flex flex-col">
							<Box className="flex items-center justify-between px-12 py-4 title w-full h-[6.4rem]">
								<div className="text-left flex gap-8">
									<img
										src={`${import.meta.env.REACT_APP_CDN_URL}/${img?.url}`}
										alt={img?.reference_ID}
										onError={(e) => (e.target.src = '/assets/afterlib/images/meta-images/page-default.png')}
										className=" w-[3.2rem] h-[3.2rem]"
									/>
									<Box>
										<p className="font-bold text-[#242424] text-14">{state.data.pageName}</p>
										<Typography className="text-10" sx={{color: '#3E3E66'}}>
											ID {state.data.pageId}
										</Typography>
									</Box>
								</div>
								<div className="flex justify-center">
									<Box
										className="flex justify-center p-8 gap-4 h-[3.2rem] w-[8rem] bg-[#242424] text-12 font-medium text-[#FFFFFF] cursor-pointer"
										style={{borderRadius: 8, marginRight: 4}}
										onClick={() => goMetaPage(state)}
									>
										Open
									</Box>
									<Box
										className="flex items-center justify-center font-bold border cursor-pointer w-[3.2rem] h-[3.2rem]"
										style={{borderRadius: 8, marginRight: 4}}
										ref={anchorElRef}
										onClick={handleClickOption}
									>
										<MoreHorizentalIcon stroke={theme.palette.text.primary} />
									</Box>
									<Box
										className="flex items-center justify-center border cursor-pointer w-[3.2rem] h-[3.2rem]"
										style={{borderRadius: 8}}
										onClick={handleClose}
									>
										<CloseIconSmall stroke={theme.palette.text.primary} />
									</Box>
								</div>
							</Box>
							<Divider />
							<Box className="flex flex-col items-start p-16 gap-32">
								<Box className={`grid ${sidebarWidth > 500 ? 'grid-cols-3' : 'grid-cols-2'} gap-8`} sx={{width: '-webkit-fill-available'}}>
									<BoxComponent
										header="Active Ads"
										IconComponent={DuplicationIcon}
										content={state.data.adsTotalDuplicates}
										isBadge={true}
										percent={state.data.totalAdsChange7}
									/>
									<BoxComponent
										header="Unique ads"
										IconComponent={UniqueIcon}
										content={state.data.adsAmount}
										isBadge={true}
										percent={state.data.uniqueAdsChange7}
									/>
									<BoxComponent header="Ads duplications rate" IconComponent={DupIcon} content={state.data.averageDuplicates} isBadge={true} />
									<BoxComponent
										header="Reach"
										IconComponent={ReachIcon}
										isBadge={true}
										content={state.data.audienceReach}
										percent={state.data.audienceReachChange7}
									/>
									<BoxComponent header="Performance" IconComponent={PerformanceIcon} content={state.data.performance} />
									<BoxComponent header="Trend" IconComponent={RocketIcon} content={state.data.trendFactor} />
									<BoxComponent header="Facebook" IconComponent={FacebookIconPages} content={state.data.pageLikes} />
									<BoxComponent header="Instagram" IconComponent={InstagramIcon} content={state.data.pageIgFollowers} />
									<BoxComponent
										header="Creation date"
										IconComponent={CreationdatePagesIcon}
										content={new Date(state.data.createdAt).toISOString().slice(2, 10).replace(/-/g, '.')}
									/>
								</Box>
								<Box className="flex flex-col gap-8" sx={{width: '-webkit-fill-available'}}>
									{Boolean(state.data) && (
										<>
											<CategorySection cardData={state.data} />
											<TechnologySection cardData={state.data} />
											<CountrySection cardData={state.data} />
										</>
									)}
								</Box>
								<Box className="flex flex-col justify-end gap-12 w-full">
									<Box className="flex items-center justify-between w-full gap-4 h-[2rem]">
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

									<StyledBodyBox className={`flex items-center justify-center p-10 w-full ${state.type !== 'card' && 'mb-[8.5rem]'}`}>
										{getPagesData && getPagesData.data && getPagesData.data.adMovHistory ? (
											<CompareChartJSAreaChart
												dataActive={getPagesData.data.adMovHistory}
												dataAudience={filteredData(getPagesData.data.audienceReachHistory)}
												xField={'movedAt'}
												xFieldType={'date'}
												yAdField="duplicates"
												yAuField="audienceReach"
												width={sidebarWidth - 100}
												height={270}
												datePeriod={datePeriod}
												showType={'sidebar'}
											/>
										) : (
											<InfiniteScrollSpinner />
										)}
									</StyledBodyBox>
								</Box>
								{state.type == 'card' && (
									<Box className="flex flex-col justify-center items-center gap-12 rounded-4 w-full pb-[8.5rem]">
										<p className="font-medium text-14 flex items-center text-[#242424] w-full">Page ads</p>
										<Box className="flex flex-col items-start gap-12 w-full">
											<Box className="flex items-center h-[18rem] w-full justify-center">
												{isLoading ? (
													<InfiniteScrollSpinner />
												) : (
													<Carousel
														className="w-full flex flex-row"
														responsive={responsive}
														arrows={false}
														customButtonGroup={false ? null : <CarouselButtonGroup />}
														renderButtonGroupOutside={true}
														partialVisible={false}
														removeArrowOnDeviceType={'tablet'}
														itemClass="p-2"
													>
														{imageList.map((mediaItem, index) => (
															<Box
																key={index}
																style={{
																	backgroundImage: `url(${import.meta.env.REACT_APP_CDN_URL}/${mediaItem.url})`,
																	backgroundSize: 'cover',
																	width: '100%',
																	height: 180,
																	border: '0.5px solid #FFFFFF',
																	borderRadius: 8,
																}}
															/>
														))}
													</Carousel>
												)}
											</Box>
											<Box className="flex justify-between items-center gap-12 w-full">
												<Box
													className="flex items-center justify-center p-16 bg-[#FFFFFF] rounded-12"
													sx={{
														border: '1px solid #D0D0D0',
														minHeight: 48,
														minWidth: 48,
													}}
												>
													<ArrowBackIcon />
												</Box>
												<Box
													className="flex justify-center w-full left-[4.8rem] h-[4.8rem] p-16 gap-8 font-bold text-14 text-[#242424] cursor-pointer"
													sx={{
														border: '1px solid #D0D0D0',
														borderRadius: 3,
													}}
													onClick={seeAllAds}
												>
													See all ads
												</Box>
												<Box
													className="flex items-center justify-center p-16 bg-[#FFFFFF] rounded-12"
													sx={{
														border: '1px solid #D0D0D0',
														minHeight: 48,
														minWidth: 48,
													}}
												>
													<ArrowForwardIcon />
												</Box>
											</Box>
										</Box>
									</Box>
								)}
							</Box>
						</Box>

						<PageRightBarBottom state={state} />
					</Box>
				</Resizable>
			)}

			<StyledFilterMenu id="menu" anchorEl={anchorEl} open={open} onClose={handleCloseOption}>
				<PagesOptions pageData={state.data} savedPages={savedPages} hiddenPages={hiddenPages} />
			</StyledFilterMenu>

			<Popover
				id="menu"
				anchorEl={anchorElSaveCollection}
				open={openSaveCollection}
				onClose={handleCloseSaveCollection}
				anchorOrigin={{
					vertical: 'top',
					horizontal: 'left',
				}}
				sx={{
					left: -300,
					bottom: 0,
				}}
			>
				<SaveToCollectionPopover type="page" activeId={state?.data?.pageId} handleClose={handleCloseSaveCollection} />
			</Popover>
		</>
	);
}
