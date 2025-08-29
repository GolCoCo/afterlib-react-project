import { Box, Grid, styled, Typography, useMediaQuery, Divider, Menu } from '@mui/material';
import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
	AudienceReachIconSmall,
	ArrowForwardIcon,
	ArrowBackIcon,
	CloseIconBig,
	InfiniteScrollSpinner,
	MoreHorizentalIcon,
	UniqueAdsIconClear,
	DuplicationIcon,
	FacebookIconAds,
	InstagramIcon,
	AverageIcon,
	PlusIcon,
	EuropeIconReach,
	DownloadIcon,
	CountryIcon,
	CurrentProgressionIcon,
	CreationdatePagesSmallIcon,
	TechnologiesIcon
} from 'app/shared-components/svgs';
import MediaBox, { MediaBoxSidebar } from './MediaBox';
import { Link } from 'react-router-dom';
import websiteList from 'app/shared-components/static/websiteList';
import { GrowDownIcon, GrowUpIcon } from 'app/shared-components/svgs';
import { useDispatch, useSelector } from 'react-redux';
import moment from 'moment';
import { ChartJSAreaChart, CompareChartJSAreaChart } from 'app/shared-components/ChartJSAreaChart';
import axios from 'axios';
import ReactCountryFlag from 'react-country-flag';
import countryCodeLookup from 'country-code-lookup';
import { isDarkMode, makeKiroText, saveActiveItem } from 'app/utils/index';
import { useTheme } from '@mui/material/styles';
import { selectUserProps } from 'app/store/userSlice';
import { startOfDay, subDays, endOfDay } from 'date-fns';
import {
	ActiveAdsMovePercent,
	AudienceAge,
	AudienceGender,
	AudienceReachMovePercent,
	TrendFactorCount,
	PerformanceAdsCount,
} from './CardComponents';
import { userTabState } from 'app/theme-layouts/store/internalTabSlice';
import {
	setTempTab,
	setIsIncrement,
	setTempTabId,
	setTempTabType,
	setTabNumber,
	setActiveMenu,
} from 'app/theme-layouts/store/internalTabSlice';
import { useAddUserTabMutation } from 'app/theme-layouts/layout1/api';
import AdOptions from './AdOptions';
import { StyledMenu, StyledMenuItem } from 'app/shared-components/StyleMenuComponents';
import AdPreviewBottom from './SubComponents/AdPreviewBottom';
import { Resizable } from "re-resizable";
import { middleware } from 'stylis';

export const ChartDetail = ({ type, cardData, showField }) => {
	const [chartData, setChartData] = useState([]);
	const [morePages, setMorePages] = useState(false);
	const [chartPage, setChartPage] = useState(1);
	const [loadingData, setLoadingData] = useState(false);
	const [totalCount, setTotalCount] = useState(0);
	const [audienceChartData, setAudienceChartData] = useState([]);
	const [datePeriod, setDatePeriod] = useState([new Date(2022, 0, 1), endOfDay(new Date(), { weekStartsOn: 1 })]);
	const theme = useTheme();
	const [activeChartData, setActiveChartData] = useState([]);


	const timeLabels = ["All time", "Last 7 days", "Last 14 days", "Last 30 days"];
	const [timeAnchorEl, setTimeAnchorEl] = useState(null)
	const [selectedTimeOption, setSelectedTimeOption] = useState(0)

	const dataLabels = ["All data", "EU reach", "Active ads"];
	const [dataAnchorEl, setDataAnchorEl] = useState(null)
	const [selectedDataOption, setSelectedDataOption] = useState(0)

	const StyledBox = styled(Box)(({ theme }) => ({
		'& .grow-up': {
			color: '#15B725',
			marginLeft: 10,
			padding: '0 4px',
			'& svg': {
				marginTop: 5,
			},
		},
		'& .grow-down': {
			color: '#D12626',
			marginLeft: 10,
			padding: '0 4px',
			'& svg': {
				marginTop: 5,
			},
		},
		color: theme.palette.background.bg_color,
		...(isDarkMode() && {
			color: '#FFFFFF',
		}),
	}));

	const StyledBodyBox = styled(Box)(({ theme }) => ({
		border: '1px solid ' + theme.palette.text.primary_5,
		height: 320,
		width: 587,
		borderRadius: 8,
		...(isDarkMode() && {
			borderColor: '#FFFFFF',
		}),
	}));

	React.useEffect(() => {
		let url = '/mov_ads';

		let frtDate, sndDate;
		if (selectedTimeOption == 0) {
			frtDate = new Date(2022, 0, 1).toISOString()
			sndDate = endOfDay(new Date(), { weekStartsOn: 1 }).toISOString()
		} else if (selectedTimeOption == 1) {
			frtDate = startOfDay(subDays(new Date(), 7))
			sndDate = endOfDay(new Date(), { weekStartsOn: 1 }).toISOString()
		} else if (selectedTimeOption == 2) {
			frtDate = startOfDay(subDays(new Date(), 14))
			sndDate = endOfDay(new Date(), { weekStartsOn: 1 }).toISOString()
		} else {
			frtDate = startOfDay(subDays(new Date(), 30))
			sndDate = endOfDay(new Date(), { weekStartsOn: 1 }).toISOString()
		}
		let param = {
			adId: cardData.id,
			page: chartPage,
			dt_start: frtDate,
			dt_end: sndDate,
		};

		setLoadingData(false);
		axios
			.post(import.meta.env.REACT_APP_API_URL + url, param)
			.then((response) => {
				let chartData = response.data.newRoot.data.map((item) => ({
					...item,
					value: item.duplicates,
				}));
				setChartData(response.data.newRoot);
				setActiveChartData({ data: chartData });
				setMorePages(response.data.newRoot.morePages);
				setTotalCount(response.data.newRoot.totalMovCount);
				setLoadingData(true);
			})
			.catch((error) => {
				console.log(error);
			});

		url = '/ad_audience_reach_history';
		param = {
			adId: cardData.id,
			dt_start: frtDate,
			dt_end: sndDate,
		};
		axios
			.post(import.meta.env.REACT_APP_API_URL + url, param)
			.then((response) => {
				let chartData = response.data.data.map((item) => ({
					...item,
					value: item.audienceReach,
				}));
				setAudienceChartData({ data: chartData });
			})
			.catch((error) => {
				console.log(error);
			});
	}, [selectedTimeOption]);

	const getPageNumber = () => {
		if (selectedDataOption != 1) {
			if (totalCount % 29 == 0) return totalCount / 29;
			return parseInt(totalCount / 29) + 1;
		} else {
			if (audienceChartData && audienceChartData.data) {
				if (audienceChartData.data.length % 20 == 0) return audienceChartData.data.length / 20;
				return parseInt(audienceChartData.data.length / 20) + 1;
			}
			return 0;
		}
	};

	const possiblePrev = () => {
		if (selectedDataOption != 1) {
			return chartPage >= getPageNumber();
		} else {
			let prevData = pagedData(audienceChartData, chartPage + 1);
			return !(prevData && prevData.data && prevData.data.length > 0);
		}
	};

	const filteredData = (data) => {
		if (activeChartData && activeChartData.data && activeChartData.data.length > 0 && data && data.data) {
			let frtDate = activeChartData.data[0].movedAt;
			let sndDate = activeChartData.data[activeChartData.data.length - 1].movedAt;
			return {
				data: data.data.filter((item) => item.movedAt >= frtDate && item.movedAt <= sndDate),
			};
		}
		return data;
	};

	const handlePageChangeClick = (pageNumber) => () => {
		setChartPage(pageNumber);
		if (selectedDataOption != 1) {
			let url = '/mov_ads';
			let param = {
				adId: cardData.id,
				page: pageNumber,
				dt_start: new Date(2022, 0, 1).toISOString(),
				dt_end: endOfDay(new Date(), { weekStartsOn: 1 }).toISOString(),
			};
			setLoadingData(false);
			axios
				.post(import.meta.env.REACT_APP_API_URL + url, param)
				.then((response) => {
					let chartData = response.data.newRoot.data.map((item) => ({
						...item,
						value: item.duplicates,
					}));
					setChartData({ data: chartData });
					setMorePages(response.data.newRoot.morePages);
					setTotalCount(response.data.newRoot.totalMovCount);
					setLoadingData(true);
				})
				.catch((error) => {
					console.log(error);
				});
		} else {
			setChartData(pagedData(audienceChartData, pageNumber));
		}
	};

	const pagedData = (data, pageNumber) => {
		const array = data.data;
		const pageSize = 20;
		const startIndex = (pageNumber - 1) * pageSize;
		const endIndex = pageNumber * pageSize;
		if (array && startIndex < array.length)
			return {
				data: array.slice(-endIndex, startIndex === 0 ? undefined : -startIndex),
			};
		return { data: [] };
	};

	const title = selectedDataOption != 1 ? 'Active ads history' : 'EU audience reach history';

	const value = cardData[showField];
	let showPercentage = makeKiroText(parseFloat(value), 1);

	if (value === 0) return <></>;

	const handleTimeClick = (event) => {
		setTimeAnchorEl(event.currentTarget);
	};

	const handleTimeClose = (option = null) => {
		setTimeAnchorEl(null);
		if (option != null) {
			setSelectedTimeOption(option);
		}
	};

	const handleDataClick = (event) => {
		setDataAnchorEl(event.currentTarget);
	};

	const handleDataClose = (option = null) => {
		setDataAnchorEl(null);
		if (option != null) {
			setSelectedDataOption(option);
		}
	};

	return (
		<>
			<StyledBox className="flex w-full mt-16 px-6">
				<Typography className="font-medium text-14">Percentage change</Typography>
				<Typography className={'flex px-3 rounded ' + (value >= 0 ? 'grow-up' : 'grow-down')}>
					{value > 0 && <GrowUpIcon />}
					{value < 0 && <GrowDownIcon />}
					<span className="ml-5 font-medium text-14">{value > 0 ? `+${showPercentage}` : showPercentage}%</span>
				</Typography>
			</StyledBox>
			<Box className="flex gap-4 px-6 mt-6">
				<Box
					className="flex justify-center items-center p-4 gap-4 bg-[#FFFFFF] rounded-4 cursor-pointer"
					sx={{
						border: '1px solid #D0D0D0',
					}}
					onClick={handleDataClick}
				>
					<CurrentProgressionIcon className="pb-1" />
					<p className="font-medium text-10 text-[#242424]">{dataLabels[selectedDataOption]}</p>
				</Box>

				<StyledMenu
					anchorEl={dataAnchorEl}
					open={Boolean(dataAnchorEl)}
					onClose={() => handleDataClose()}
				>
					{dataLabels.map((option, index) => (
						<StyledMenuItem key={index} onClick={() => handleDataClose(index)}>
							{option}
						</StyledMenuItem>
					))}
				</StyledMenu>

				<Box
					className="flex justify-center items-center p-4 gap-4 bg-[#FFFFFF] rounded-4 cursor-pointer"
					sx={{
						border: '1px solid #D0D0D0',
					}}
					onClick={handleTimeClick}
				>
					<CreationdatePagesSmallIcon size={12} className="pb-1" />
					<p className="font-medium text-10 text-[#242424]">{timeLabels[selectedTimeOption]}</p>
				</Box>

				<StyledMenu
					anchorEl={timeAnchorEl}
					open={Boolean(timeAnchorEl)}
					onClose={() => handleTimeClose()}
				>
					{timeLabels.map((option, index) => (
						<StyledMenuItem key={index} onClick={() => handleTimeClose(index)}>
							{option}
						</StyledMenuItem>
					))}
				</StyledMenu>

			</Box>

			<StyledBodyBox className="flex items-center justify-center p-10 m-8 w-full">
				{selectedDataOption != 1 && !loadingData ? (
					<InfiniteScrollSpinner />
				) : activeChartData &&
					activeChartData.data &&
					activeChartData.data.length > 0 &&
					audienceChartData &&
					audienceChartData.data &&
					audienceChartData.data.length > 0 && selectedDataOption == 0 ? (
					<CompareChartJSAreaChart
						dataActive={activeChartData.data}
						dataAudience={filteredData(audienceChartData).data}
						xField={'movedAt'}
						xFieldType={'date'}
						yAdField="duplicates"
						yAuField="audienceReach"
						width={350}
						height={270}
						datePeriod={datePeriod}
						showType={'sidebar'}
					/>
				) : ((selectedDataOption != 1 && chartData.data.length > 0) || (selectedDataOption == 1 && audienceChartData.data.length > 0) ?
					<ChartJSAreaChart
						data={selectedDataOption != 1 ? chartData.data : audienceChartData.data}
						xField="movedAt"
						xFieldType="date"
						yField={selectedDataOption != 1 ? 'duplicates' : 'audienceReach'}
						lineColor={selectedDataOption != 1 ? '#50CD89' : '#EE8F0A'}
						showType={'sidebar'}
						width={350}
						height={270}
					/>
					: <Typography className="text-center text-12">There is not enough data for current date range</Typography>)}
			</StyledBodyBox>

		</>
	);
};

const MediaBoxWrapper = ({ cardData, currentCard }) => {
	const [currentCardModal, setCurrentCardModal] = useState(currentCard);

	useEffect(() => {
		setCurrentCardModal(currentCard);
	}, [currentCard]);

	return <MediaBoxSidebar media={cardData.media} cardData={cardData} currentCard={currentCardModal} setCurrentCard={setCurrentCardModal} />;
};

export const DetailData = ({ cardData, currentCard }) => {
	const StyledDetailBox = styled(Box)(({ theme }) => ({
		minWidth: 0,
	}));

	let body = cardData.body,
		caption = cardData.displayUrl.toUpperCase(),
		title = cardData.headline,
		link_description = cardData.linkDescription,
		ctaType = cardData.CTAType;
	if (cardData.displayFormat.toLowerCase() === 'dco' || cardData.displayFormat.toLowerCase() === 'carousel') {
		const currentCardData = cardData.cards.find((val) => val.cardNr === currentCard);
		if (currentCardData) {
			body = currentCardData.body;
			title = currentCardData.title;
			link_description = currentCardData.linkDescription;
			ctaType = currentCardData.CTAType;
		}
	}
	if (ctaType && ctaType !== '' && ctaType.length > 0) {
		ctaType = ctaType.split('_').join(' ');
		ctaType = ctaType.substr(0, 1).toUpperCase() + ctaType.substr(1).toLowerCase();
	} else {
		ctaType = '';
	}

	const StyledBox = styled(Box)(({ theme }) => ({
		'& .detail-text a': {
			color: theme.palette.text.primary + '!important',
		},
	}));

	const StyledLink = styled(Link)(({ theme }) => ({
		color: theme.palette.background.bg_color,
		height: '25px',
		'&:hover': {
			textDecoration: 'none',
		},
	}));

	return (
		<StyledBox className="mt-10">
			<Typography variant="body2" className="text-12 font-500" color={isDarkMode() ? 'text.primary_30' : 'background.bg_color'}>
				Created {moment(cardData.date).format('MMM DD, YYYY')} • Seen {moment(cardData.lastUpdatedAt).format('MMM DD, YYYY')}
			</Typography>
			<Typography className="text-18 detail-text" dangerouslySetInnerHTML={{ __html: body }} />
			<Divider className="mt-8" />
			<StyledDetailBox className="flex mt-16">
				<Box className="flex-1">
					<Typography color="background.bg_color" className="text-8 font-400" style={{ lineHeight: '10px' }}>
						{caption}
					</Typography>
					<Typography color="#3D3D3D" className="my-2 text-10 font-500" style={{ lineHeight: '14px' }}>
						{title}
					</Typography>
					<Typography color="#999999" className="text-10 font-500" style={{ lineHeight: '14px' }}>
						{link_description}
					</Typography>
				</Box>
				{ctaType && (
					<StyledLink className="p-4 ml-16 font-medium text-10 rounded-4 border" target="_blank" href={cardData.offerLink}>
						{ctaType.split('_').join(' ')}
					</StyledLink>
				)}
			</StyledDetailBox>
		</StyledBox>
	);
};

export default function SummaryCardRightSidebar({ cardData, setSelectedCard, partnerLink, sidebarWidth, setSidebarWidth }) {
	const dispatch = useDispatch();
	const navigate = useNavigate();
	const { isTeamMember } = useSelector(selectUserProps);
	const isValidAdSpend = cardData?.adSpendMin && cardData?.adSpendMax && cardData?.adSpendMin > 0 && cardData?.adSpendMax > 0;
	const isValidRevenue = false;
	const [addUserTab, { data: addTabData, isSuccess: addTabIsSuccsess, isError: addTabIsError }] = useAddUserTabMutation();
	const { isExistingSingleTabArray } = useSelector(userTabState);
	const [anchorEl, setAnchorEl] = useState(null);
	const open = Boolean(anchorEl);
	const [size, setSize] = React.useState({
		left: 0,
		top: 100,
		width: sidebarWidth,
		height: 200
	});
	const [dragStartSize, setDragStartSize] = React.useState();

	const onResize = React.useCallback(
		({ delta, direction, size }) => {
			if (!dragStartSize) {
				return;
			}
			const directions = ["top", "left", "topLeft", "bottomLeft", "topRight"];

			if (directions.indexOf(direction) !== -1) {
				let newLeft = size.left;

				if (direction === "left") {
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
					setSidebarWidth(tWidth)
				} else if (tWidth < 600) {
					setSidebarWidth(tWidth)
				}
			}
		},
		[dragStartSize]
	);

	const theme = useTheme();
	const matchesXS = useMediaQuery(theme.breakpoints.down(640));
	let pageImage = cardData?.media?.find((img) => img.type === 'PA_PP');
	if (!pageImage || !Boolean(pageImage.url)) {
		pageImage = {
			url: '/assets/afterlib/images/ads_images/page-default.png',
		};
	} else {
		pageImage = {
			url: `${import.meta.env.REACT_APP_CDN_URL}/${pageImage.url}`,
		};
	}

	const handleClose = () => {
		setSelectedCard(null);
	};

	const toggleMoreOptionsOpen = (event) => {
		event.stopPropagation();
		setAnchorEl(event.currentTarget);
	};
	const toggleMoreOptionsClose = (event) => {
		event.stopPropagation();
		setAnchorEl(null);
	};

	const StyledBox = styled(Box)(({ theme }) => ({
		marginBottom: '90px',
		'&.width-fixed': {
			maxWidth: 1000,
			minWidth: 1000,
		},
		'& .dialog-container': {
			maxHeight: 'calc(100vh - 150px)',
			minHeight: 'calc(100vh - 150px)',
			overflow: 'auto',
			position: 'relative',
			display: 'flex',
		},
		'& .title': {
			borderBottom: 'solid 1px ' + theme.palette.text.primary_10,
			color: theme.palette.text.secondary,
			'& button': {
				background: theme.palette.background.bg_5,
				borderRadius: 8,
			},
		},
		'& .left-container': {
			padding: '24px 12px 24px 24px',
			'&.padding': {
				padding: 16,
			},
			width: 320,
			margin: 'auto',
			'& > div': {
				border: 'solid 1px ' + theme.palette.text.primary_10,
				borderRadius: 8,
				marginBottom: 32,
			},
			'& .media > div': {
				borderTopLeftRadius: 8,
				borderTopRightRadius: 8,
			},
			'& .ads-info': {
				borderTop: 'solid 1px ' + theme.palette.text.primary_10,
			},
			'& .color-disable': {
				fontSize: 10,
				color: theme.palette.text.primary_30,
			},
			'& .color-disable a': {
				fontSize: 10,
				color: theme.palette.text.primary_30,
			},
			'& .save-ad': {
				color: theme.palette.text.primary,
			},
			'& .link-cta': {
				color: theme.palette.cta.main,
				wordBreak: 'break-all',
			},
			'& .download p': {
				color: theme.palette.text.primary,
			},
			'& .border-radius': {
				borderBottomLeftRadius: 8,
				borderBottomRightRadius: 8,
			},
		},
		'& .right-container': {
			padding: '24px 24px 24px 12px',
			flex: 1,
			position: 'relative',
			'&.padding': {
				padding: 16,
			},
			'& .sub-title': {
				color: theme.palette.text.primary,
				fontSize: 18,
				fontWeight: 700,
			},
		},

		'& .clone-url': {
			height: 32,
			'& p': {
				fontSize: 14,
				overflow: 'hidden',
				textWrap: 'nowrap',
				textOverflow: 'ellipsis',
				color: theme.palette.text.secondary,
			},
		},
	}));

	const StyledPageDetailBox = React.useMemo(
		() =>
			styled(Box)(({ theme }) => ({
				border: `1px solid ${theme.palette.text.primary_0}`,
				borderRadius: 4,
				padding: '0 2px',
				width: 'fit-content',
				'&.highlight': {
					border: '1px solid ' + theme.palette.text.primary_10,
					borderRadius: 4,
					background: theme.palette.text.primary_5,
					boxShadow: '0px 4px 6px 0px rgba(10, 19, 53, 0.12)',
					'& p': {
						color: theme.palette.text.primary,
					},
					'& svg path': {
						stroke: theme.palette.text.primary,
					},
				},
				'& svg path': {
					stroke: isDarkMode() ? '#FFFFFF' : '#999999',
				},
				'& p': {
					color: isDarkMode() ? '#FFFFFF' : '#999999',
				},
			})),
		[],
	);

	const StyledDarkBox = styled(Box)(({ theme }) => ({
		...(isDarkMode() && {
			borderColor: '#FFFFFF',
		}),
	}));

	const TechnologySection = ({ cardData }) => {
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
			<Box
				className="border cursor-pointer p-6 mt-8 rounded-8"
				sx={{
					color: theme.palette.background.bg_color,
					...(isDarkMode() && {
						borderColor: '#FFFFFF',
						color: 'white',
						'& svg path': {
							stroke: 'white',
						},
					}),
				}}
			>
				<Box className="flex items-center space-x-4">
					<TechnologiesIcon />
					<Typography className="text-12 font-500">
						Technologies
					</Typography>
				</Box>
				<Box className="flex items-center flex-wrap space-x-4 font-medium country-count text-12">
					{technologyList.map((tech, index) => {
						return (
							<Box key={index} className="flex items-center py-8 space-x-4">
								<img className="w-16 h-16" src={`/assets/afterlib/images/tech-icons/${tech.slug}.png`} alt={tech.slug} />
								<Typography className="text-12 font-500">
									{tech.label} {index !== technologyList.length - 1 ? '/' : ''}{' '}
								</Typography>
							</Box>
						);
					})}
				</Box>
			</Box>
		);
	};

	const CountrySection = ({ cardData }) => {
		const countriesList =
			cardData.country == null
				? []
				: cardData.country
					.filter((countryCode) => countryCode && (countryCode.length == 2 || countryCode.length === 3))
					.map((countryCode) => countryCodeLookup.byIso(countryCode))
					.filter((countryCode) => countryCode != null);

		return (
			<Box
				className="border cursor-pointer p-6 mt-8 rounded-8"
				sx={{
					color: theme.palette.background.bg_color,
					...(isDarkMode() && {
						borderColor: '#FFFFFF',
						color: 'white',
						'& svg path': {
							stroke: 'white',
						},
					}),
				}}
			>
				<Box className="flex items-center">
					<CountryIcon stroke={theme.palette.background.bg_color} width={12} height={16} />
					<Typography className="text-12 font-500 pl-4">Active in</Typography>
				</Box>
				<Box className="flex items-center flex-wrap space-x-4 font-medium country-count text-12 mt-4">
					{countriesList[0] !== 'ALL' &&
						countriesList.map((country, index) => (
							<Box className="flex justify-center">
								<ReactCountryFlag
									countryCode={country?.iso2}
									aria-label={country?.iso2}
									title={country?.country}
									svg
									style={{
										width: '16px',
										height: '16px',
										marginRight: '6px',
									}}
								/>
								<Typography className="text-12 font-medium">
									{country?.country}
									{index == countriesList.length - 1 ? '' : ' / '}
								</Typography>
							</Box>
						))}
				</Box>
			</Box>
		);
	};

	const StyledFilterMenu = styled(({ overFlow, ...otherProps }) => <Menu {...otherProps} />)(({ overFlow }) => ({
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

	const handleOpenAd = () => {
		const url = '/fullviewAd?adId=' + cardData?.id + '&affiliate_link=' + partnerLink.substring(5);
		// window.open(url, '_blank');
		const currentTabName = 'Ad ' + cardData?.id;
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
			saveActiveItem({ tabData: newTab });
		} else {
			const activeMetaPageTab = isExistingSingleTabArray.find((tab) => {
				for (let key in tab) {
					if (key.includes(currentTabName)) {
						return true;
					}
				}
				return false;
			});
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
		handleClose();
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

	return (
		<>
			{cardData && (
				<Resizable
					enable={{
						top: false,
						right: false,
						bottom: false,
						left: true,
						topRight: false,
						bottomRight: false,
						bottomLeft: false,
						topLeft: false
					}}
					className='border rounded-16'
					style={{
						position: "relative",
						display: "flex",
						alignItems: "center",
						justifyContent: "center",
						left: `${size.left}px`,
						boxSizing: "border-box",
						background: isDarkMode() ? "unset" : "#FFFFFF"
					}}
					lockAspectRatio={true}
					onResizeStart={() => {
						setDragStartSize(size);
					}}
					onResize={(event, direction, elementRef, delta) => {
						onResize({ delta, direction, size });
					}}
					onResizeStop={() => {
						setDragStartSize(undefined);
					}}
					width={sidebarWidth}
					maxWidth={600}
					minWidth={450}
				>
					<StyledBox>
						<Box className="flex items-center justify-between p-16 title w-full">
							<div className="flex items-center">
								<Box className="w-32 h-32 overflow-hidden rounded-8 mr-6">
									<img
										src={pageImage.url}
										alt="ad-card"
										onError={(e, val) => {
											e.target.src = '/assets/afterlib/images/meta-images/page-default.png';
										}}
									/>
								</Box>
								<Box className="text-left">
									<Typography className="font-bold text-14">Ad overview</Typography>
									<Typography className="text-10 font-400" sx={{ color: '#999999' }}>
										ID {cardData.id}
									</Typography>
								</Box>
							</div>
							<div className="flex justify-center space-x-8">
								<Box
									className="text-12 font-500 cursor-pointer px-24 py-4 rounded-8 flex items-center"
									sx={{
										background: isDarkMode() ? 'unset' : theme.palette.background.bg_color,
										...(isDarkMode() && {
											border: '1px solid #FFFFFF',
										}),
										'&:hover': {
											background: '#3D3D3D',
										},
									}}
									color={isDarkMode() ? '#FFFFFF' : theme.palette.outlined.main}
									onClick={handleOpenAd}
								>
									Open
								</Box>
								<StyledDarkBox className="flex items-center font-bold border cursor-pointer px-12 py-14 rounded-8" onClick={toggleMoreOptionsOpen}>
									<MoreHorizentalIcon stroke={isDarkMode() ? '#FFFFFF' : theme.palette.background.bg_color} />
									<StyledMenu
										id="page-more-menu"
										anchorEl={anchorEl}
										open={open}
										onClose={toggleMoreOptionsClose}
										anchorOrigin={{
											vertical: 'bottom',
											horizontal: 'right',
										}}
										transformOrigin={{
											vertical: 'top',
											horizontal: 'left',
										}}
										MenuListProps={{
											'aria-labelledby': 'add-filter-button',
										}}
										sx={{
											'& .MuiPaper-root': {
												top: '100px !important',
												left: 'unset !important',
												right: '16px',
											},
										}}
									>
										<AdOptions cardData={cardData} partnerLink={partnerLink} />
									</StyledMenu>
								</StyledDarkBox>
								<StyledDarkBox className="flex items-center border cursor-pointer px-10 py-8 rounded-8" onClick={handleClose}>
									<CloseIconBig size={10} stroke={isDarkMode() ? '#FFFFFF' : theme.palette.background.bg_color} />
								</StyledDarkBox>
							</div>
						</Box>
						<Box className="p-16">
							<StyledDarkBox className="flex items-center flex-1 space-x-12 border rounded-8 p-6">
								<Box className="w-40 h-40 overflow-hidden rounded-4">
									<img
										src={pageImage.url}
										alt="ad-card"
										onError={(e, val) => {
											e.target.src = '/assets/afterlib/images/meta-images/page-default.png';
										}}
									/>
								</Box>
								<Box className="flex-1 cursor-pointer" style={{ width: 'calc(100% - 62px)' }}>
									<Typography
										variant="subtitle1"
										color="text.secondary"
										className={`text-14 font-bold text-left`}
										aria-haspopup="true"
										style={{
											display: 'flex',
											whiteSpace: 'nowrap',
											overflow: 'hidden',
											textOverflow: 'ellipsis',
											visibility: cardData?.pageName ? 'visible' : 'hidden',
											lineHeight: '20px',
										}}
									>
										{cardData.pageName ? cardData.pageName : 'Empty'}
									</Typography>
									<StyledPageDetailBox className={'flex gap-6 '} aria-haspopup="true" style={{ marginLeft: -2 }}>
										<Typography variant="caption" className={`text-10 font-medium text-left flex cursor-pointer items-center`}>
											<Box className="mr-3">
												<UniqueAdsIconClear />
											</Box>
											<Typography className="font-medium text-10">
												{makeKiroText(cardData.adsAmount, 1)}
												{cardData.detailsEstimated && '+'}
											</Typography>
										</Typography>
										<Typography variant="caption" color="text.secondary" className={`text-10 font-medium text-left flex cursor-pointer items-center`}>
											<Box className="mr-3">
												<DuplicationIcon size="10" />
											</Box>
											<Typography className="font-medium text-10">
												{makeKiroText(cardData.adsTotalDuplicates, 1)}
												{cardData.detailsEstimated && '+'}
											</Typography>
										</Typography>
										<Typography variant="caption" className={`text-10 font-medium text-left flex cursor-pointer items-center`}>
											<Box className="mr-3">
												<AverageIcon size="10" />
											</Box>
											<Typography className="font-medium text-10">{makeKiroText(cardData.averageDuplicates, 1)}</Typography>
										</Typography>
										{cardData.pageAudienceReach != null && (
											<Typography variant="caption" className={`text-10 font-medium text-left flex cursor-pointer items-center`}>
												<Box className="mr-3">
													<AudienceReachIconSmall />
												</Box>
												<Typography className="font-medium text-10">{makeKiroText(cardData.pageAudienceReach, 1)}</Typography>
											</Typography>
										)}
										<Typography variant="caption" className={`text-10 font-medium text-left flex cursor-pointer  items-center`}>
											<Box className="mr-3">
												<FacebookIconAds size="10" />
											</Box>
											<Typography className="font-medium text-10">{makeKiroText(cardData.pageLikes, 1)}</Typography>
										</Typography>
										<Typography variant="caption" className={`text-10 font-medium text-left flex cursor-pointer  items-center`}>
											<Box className="mr-3">
												<InstagramIcon size="10" />
											</Box>
											<Typography color="#999999" className="font-medium text-10">
												{makeKiroText(cardData.pageIgFollowers, 1)}
											</Typography>
										</Typography>
									</StyledPageDetailBox>
								</Box>
								<StyledDarkBox className="border cursor-pointer p-4 mb-14 rounded-4">
									<PlusIcon stroke={isDarkMode() ? 'white' : theme.palette.text.primary} size={12} />
								</StyledDarkBox>
							</StyledDarkBox>

							{cardData.audienceReach && (
								<StyledDarkBox
									className="flex justify-center items-center font-12 border cursor-pointer py-6 my-6"
									style={{ borderRadius: 4, fontWeight: 500 }}
								>
									<EuropeIconReach size={16} />
									<Typography className="pl-6">Some metrics displays only EU countries data</Typography>
								</StyledDarkBox>
							)}
							<Box sx={{ flexGrow: 1 }} className="mt-6">
								<Grid container spacing={1}>
									<Grid item xs={12} sm={6}>
										<ActiveAdsMovePercent index={0} cardData={cardData} fullView={false} />
									</Grid>
									<Grid item xs={12} sm={6}>
										{cardData.audienceReach != null && (
											<AudienceReachMovePercent
												index={0}
												cardData={cardData}
												fullView={false}
												className={isValidAdSpend || isValidRevenue ? 'v-top rounded-8 p-6' : 'v-full rounded-8 p-6'}
											/>
										)}
									</Grid>
									<Grid item xs={12} sm={6}>
										{(isValidAdSpend || isValidRevenue) && (
											<>
												{isValidAdSpend && (
													<AudienceReachMovePercent
														index={0}
														cardData={cardData}
														fullView={false}
														reachType="spend"
														className={isValidRevenue ? 'h-left rounded-8 p-6' : 'h-full rounded-8 p-6'}
													/>
												)}
												{isValidRevenue && (
													<AudienceReachMovePercent
														index={0}
														cardData={cardData}
														fullView={false}
														reachType="revenue"
														className={isValidAdSpend ? 'h-right rounded-8' : 'h-full rounded-8'}
													/>
												)}
											</>
										)}
									</Grid>
									<Grid item xs={12} sm={6}>
										<AudienceAge cardData={cardData} />
									</Grid>
									<Grid item xs={12} sm={6}>
										<PerformanceAdsCount cardData={cardData} />
									</Grid>
									<Grid item xs={12} sm={6}>
										<TrendFactorCount cardData={cardData} />
									</Grid>
									<Grid item xs={12} sm={6}>
										<AudienceGender cardData={cardData} />
									</Grid>
								</Grid>
							</Box>
							{Boolean(cardData.technologySlugs) && <TechnologySection cardData={cardData} />}
							{Boolean(cardData.country) && Array.isArray(cardData.country) && <CountrySection cardData={cardData} />}
							<ChartDetail type="activeAds" cardData={cardData} showField="calcMovedPercentageAll" />
							<Box className="media px-6">
								<Typography className="font-500 text-14">Content</Typography>
								<MediaBoxWrapper cardData={cardData} currentCard={0} />
							</Box>
							<Box>
								<DetailData cardData={cardData} currentCard={0} />
							</Box>
						</Box>
						<AdPreviewBottom cardData={cardData} />
					</StyledBox>
				</Resizable>
			)}
		</>
	);
}
