import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Button, Box, Divider, styled, IconButton, Link } from '@mui/material';
import FirstPageIcon from '@mui/icons-material/FirstPage';
import LastPageIcon from '@mui/icons-material/LastPage';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import {
	AudienceAgeIcon,
	AudienceGenderIcon,
	AudienceReachIcon,
	AudienceReachSpendIcon,
	AudienceReachRevenueIcon,
	CommentIcon,
	CountryIcon,
	DownChewIcon,
	EuropeIconReach,
	FlagIcon,
	GrowDownIcon,
	GrowUpIcon,
	PerformanceIcon,
	RocketIcon,
	TimePeriodIcon,
	InfiniteScrollSpinner,
	CurrentProgressionIcon,
	CreationdatePagesSmallIcon
} from 'app/shared-components/svgs';
import Typography from '@mui/material/Typography';
import Popover from '@mui/material/Popover';
import StyledTooltip from 'app/shared-components/StyledTooltip';
import { makeKiroText, formatNumberFixed, isDarkMode, reChartData } from 'app/utils/index';
import ReactCountryFlag from 'react-country-flag';
import { ChartJSAreaChart, CompareChartJSAreaChart } from 'app/shared-components/ChartJSAreaChart';
import axios from 'axios';
import { useTheme } from '@mui/material/styles';
import { selectMainTheme } from 'app/store/fuse/settingsSlice';
import { CustomCheckbox } from 'app/shared-components/CustomCheckbox';
import StyledButton from 'app/shared-components/StyledButton';
import { format, endOfDay, startOfDay, subDays, parseISO, differenceInDays } from 'date-fns';
import moment from 'moment';
import { MenuCard as TimePeriodCard } from '../ads/components/Filters/AllFilters/TimePeriod';
import StyledCheckBox from 'app/shared-components/StyledCheckbox';
import {
	CircularProgressbarWithChildren,
	buildStyles
} from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import RadialSeparators from 'app/shared-components/RadialSeparators';

export const TrendFactorCount = React.memo(({cardData}) => {
	const theme = useTheme();
	const formattedTrendFactor = cardData.trendFactorPublic >= 80 ? 'High' : 'Rising';
	const StyledBox = styled('Box')(({ theme }) => ({
		'& .CircularProgressbar path': {
			stroke: "unset !important"
		},
	}));

	return (
		<StyledTooltip
			title={
				<Box className="p-4">
					<Box className="flex items-center">
						<AudienceAgeIcon />
						<Typography className="font-medium text-12 pl-6 text-center" style={{ lineHeight: '16px' }}>
							Need info to design this.<br />
							plz give us more details about this features
						</Typography>
					</Box>
				</Box>
			}
			arrow
			placement="top"
			PopperProps={{
				modifiers: [
					{
						name: 'offset',
						options: {
							offset: [0, -5],
						},
					},
				],
			}}
		>
			<Box
				className="flex items-center justify-between border cursor-pointer p-11 rounded-12"
				sx={{
					'&:hover': {
						border: '1.5px solid #BFBFBF'
					},
					background: isDarkMode() ? "" : "white",
				}}
				borderColor={isDarkMode() && "#FFFFFF"}
			>
				<Box className='pr-4' style={{ width: '72%' }}>
					<Box
						className="flex"
					>
						<RocketIcon stroke={isDarkMode() ? "white" : "#242424"} size={14} />
						<Typography className="pl-6 text-12 font-500" color={isDarkMode() ? "white" : "#242424"}>
							Trend
						</Typography>
					</Box>
					<Typography className="flex text-12 font-500">
						{formattedTrendFactor}
					</Typography>
				</Box>
				<StyledBox style={{ width: '28%', maxWidth: "40px" }}>
					<CircularProgressbarWithChildren
						value={cardData.trendFactorPublic}
						text={`${cardData.trendFactorPublic}`}
						strokeWidth={6}
						styles={buildStyles({
							stroke: "unset",
							strokeLinecap: "butt",
							textSize: '35px',
							textColor: isDarkMode() ? "white" : theme.palette.background.bg_color,
						})}
					>
						<RadialSeparators
							count={8}
							value={cardData.trendFactorPublic}
						/>
					</CircularProgressbarWithChildren>
				</StyledBox>
			</Box>
		</StyledTooltip>
	);
});

export const PerformanceAdsCount = React.memo(({ cardData }) => {
	const theme = useTheme();
	const formattedPerformance = cardData.performancePublic >= 80 ? 'High' : 'Rising';
	const StyledBox = styled('Box')(({ theme }) => ({
		'& .CircularProgressbar path': {
			stroke: "unset !important"
		},
	}));

	return (
		<StyledTooltip
			title={
				<Box className="p-4">
					<Box className="flex items-center">
						<AudienceAgeIcon />
						<Typography className="font-medium text-12 pl-6 text-center" style={{ lineHeight: '16px' }}>
							Need info to design this.<br />
							plz give us more details about this features
						</Typography>
					</Box>
				</Box>
			}
			arrow
			placement="top"
			PopperProps={{
				modifiers: [
					{
						name: 'offset',
						options: {
							offset: [0, -5],
						},
					},
				],
			}}
		>
			<Box
				className="flex items-center justify-between border cursor-pointer p-11 rounded-12"
				sx={{
					'&:hover': {
						border: '1.5px solid #BFBFBF'
					},
					background: isDarkMode() ? "" : "white",
				}}
				borderColor={isDarkMode() && "#FFFFFF"}
			>
				<Box className='pr-4' sx={{ width: '72%' }}>
					<Box
						className="flex items-center space-x-6"
					>
						<PerformanceIcon size={14} stroke={isDarkMode() ? "white" : "#242424"} />
						<Typography
							className="text-12 font-500 truncate"
							sx={{ maxWidth: 'calc(100% - 20px)', color: isDarkMode() ? "white" : "#242424" }}
						>
							Performance
						</Typography>
					</Box>
					<Typography className="flex text-12 font-500">
						{formattedPerformance}
					</Typography>
				</Box>
				<StyledBox sx={{ width: '28%', maxWidth: "40px" }}>
					<CircularProgressbarWithChildren
						value={cardData.performancePublic}
						text={`${cardData.performancePublic}`}
						strokeWidth={6}
						styles={buildStyles({
							strokeLinecap: "butt",
							textSize: '35px',
							textColor: isDarkMode() ? "white" : theme.palette.background.bg_color,
						})}
					>
						<RadialSeparators
							count={8}
							value={cardData.performancePublic}
						/>
					</CircularProgressbarWithChildren>
				</StyledBox>
			</Box>
		</StyledTooltip>
	);
});

export const ProgressChartV2 = ({ cardData, index, showType, title, showField, type, tooltipTitle, fullView, reachType = '' }) => {
	const theme = useTheme();

	const [adId, setAdId] = useState(null);
	const [anchorEl, setAnchorEl] = useState(null);
	const [anchorElRangePicker, setAnchorElRangePicker] = useState(null);
	const [activeChartData, setActiveChartData] = useState([]);
	const [audienceChartData, setAudienceChartData] = useState([]);
	const [chartPage, setChartPage] = useState(1);
	const [morePages, setMorePages] = useState(false);
	const [totalCount, setTotalCount] = useState(0);
	const open = Boolean(anchorEl);
	const [openValueTooltip, setOpenValueTooltip] = useState(false);
	const [visibleCompare, setVisibleCompare] = useState(false);
	const [datePeriod, setDatePeriod] = useState([new Date(2022, 0, 1), endOfDay(new Date(), { weekStartsOn: 1 })]);
	const [dateLabelPeriod, setDateLabelPeriod] = useState([new Date(2022, 0, 1), endOfDay(new Date(), { weekStartsOn: 1 })]);
	const [loadingData, setLoadingData] = useState(false);
	const [loadingReachData, setLoadingReachData] = useState(false);

	const [disableDateRangeAds, setDisableDateRangeAds] = useState({
		isCalc: false,
		days7: false,
		days14: false,
		days30: false,
	});
	const [disableDateRangeAudience, setDisableDateRangeAudience] = useState({
		isCalc: false,
		days7: false,
		days14: false,
		days30: false,
	});

	const [isDaily, setIsDaily] = useState(true);
	const [isWeekly, setIsWeekly] = useState(false);

	const StyledBox = React.useMemo(
		() =>
			styled(Box)(({ theme }) => ({
				borderRadius: '4px',
				cursor: 'pointer',
				position: 'relative',
				height: 14,
				'&.grow-icon.show-inner': {
					background: `${theme.palette.text.primary_0} !important`,
					border: 'none !important',
					height: '16px',
					marginLeft: '4px',
					padding: '1px 2px 1px 4px',
				},
				'&.grow-icon.increase': {
					background: theme.palette.background.bg_history_inc,
					color: '#15B725',
					'& .down-chew': {
						marginTop: 3,
						marginLeft: 5,
						'& path': {
							stroke: '#15B725',
						},
					},
				},
				'&.grow-icon.decrease': {
					background: theme.palette.background.bg_history_dec,
					color: '#D12626',
					'& .down-chew': {
						marginTop: 3,
						marginLeft: 5,
						'& path': {
							stroke: '#D12626',
						},
					},
				},
			})),
		[],
	);
	const handlePageChangeClick = (pageNumber) => () => {
		setChartPage(pageNumber);
		let url = '/mov_ads';
		let param = {
			adId: cardData.id,
			page: pageNumber,
			dt_start: format(datePeriod[0], 'yyyy-MM-dd'),
			dt_end: format(datePeriod[1], 'yyyy-MM-dd'),
		};
		setLoadingData(false);
		axios
			.post(import.meta.env.REACT_APP_API_URL + url, param)
			.then((response) => {
				let chartData = response.data.newRoot.data.map((item) => ({
					...item,
					value: item.duplicates,
				}));
				setActiveChartData({ data: chartData });
				setMorePages(response.data.newRoot.morePages);
				setTotalCount(response.data.newRoot.totalMovCount);
				setLoadingData(true);
			})
			.catch((error) => {
				console.log(error);
			});
	};

	const getPageNumber = () => {
		if (type == 'activeAds' || visibleCompare) {
			if (totalCount % 29 == 0) return totalCount / 29;
			return parseInt(totalCount / 29) + 1;
		} else {
			if (audienceChartData && audienceChartData.data) {
				if (audienceChartData.data.length % 20 == 0) return audienceChartData.data.length / 20;
				return parseInt(audienceChartData.data.length / 20) + 1;
			}
			return 0;
		}
		return 0;
	};

	const possiblePrev = () => {
		if (type == 'activeAds' || visibleCompare) {
			return chartPage >= getPageNumber();
		} else {
			let prevData = pagedData(audienceChartData, chartPage + 1);
			return !(prevData && prevData.data && prevData.data.length > 0);
		}
		return true;
	};

	useEffect(() => {
		if (adId != null && datePeriod[0] != null && datePeriod[1] != null) loadChartData();
	}, [datePeriod, adId]);

	useEffect(() => {
		if (visibleCompare) {
			let fDate = new Date(),
				sDate = new Date();
			let aLen = activeChartData.data.length;
			if (aLen > 0) {
				fDate = activeChartData.data[0].movedAt;
				sDate = activeChartData.data[aLen - 1].movedAt;
				setDateLabelPeriod([new Date(fDate), new Date(sDate)]);
			}
		} else {
			const chartData = type === 'activeAds' ? activeChartData : pagedData(audienceChartData, chartPage);
			if (chartData.data && chartData.data.length > 0) {
				setDateLabelPeriod([new Date(chartData.data[0].movedAt), new Date(chartData.data[chartData.data.length - 1].movedAt)]);
			} else if (activeChartData.data && activeChartData.data.length > 0) {
				setDateLabelPeriod([
					new Date(activeChartData.data[0].movedAt),
					new Date(activeChartData.data[activeChartData.data.length - 1].movedAt),
				]);
			}
		}
	}, [activeChartData, audienceChartData, visibleCompare]);

	const handleClick = (event, adId) => {
		event.stopPropagation();

		if (!open) {
			if (cardData[showField] != 0 && reachType === '') {
				setAnchorEl(event.currentTarget);
				setOpenValueTooltip(false);
			}
			setAdId(adId);
			setVisibleCompare(false);
		}
	};

	const loadChartData = () => {
		let url = '/mov_ads';
		let param = {
			adId: adId,
			page: chartPage,
			dt_start: format(datePeriod[0], 'yyyy-MM-dd'),
			dt_end: format(datePeriod[1], 'yyyy-MM-dd'),
		};
		setLoadingData(false);
		setLoadingReachData(false);
		axios
			.post(import.meta.env.REACT_APP_API_URL + url, param)
			.then((response) => {
				let chartData = response.data.newRoot.data.map((item) => ({
					...item,
					value: item.duplicates,
				}));
				setActiveChartData({ data: chartData });
				setMorePages(response.data.newRoot.morePages);
				setTotalCount(response.data.newRoot.totalMovCount);
				setLoadingData(true);
				if (!disableDateRangeAds.isCalc) checkDateExistInRange('ads', chartData);
			})
			.catch((error) => {
				console.log(error);
			});

		url = '/ad_audience_reach_history';
		param = {
			adId: adId,
			dt_start: format(datePeriod[0], 'yyyy-MM-dd'),
			dt_end: format(datePeriod[1], 'yyyy-MM-dd'),
		};
		axios
			.post(import.meta.env.REACT_APP_API_URL + url, param)
			.then((response) => {
				let chartData = response.data.data.map((item) => ({
					...item,
					value: item.audienceReach,
				}));
				setAudienceChartData({ data: chartData });
				setLoadingReachData(true);
				if (!disableDateRangeAudience.isCalc) checkDateExistInRange('audience', chartData);
			})
			.catch((error) => {
				console.log(error);
			});
	};

	const checkDateExistInRange = (type, chartData) => {
		let last7 = false,
			last14 = false,
			last30 = false;
		if (chartData.length > 0) {
			let lastValueDate = chartData[chartData.length - 1].movedAt;
			const dateDifference = differenceInDays(new Date(), parseISO(lastValueDate));
			if (dateDifference > 7) last7 = true;
			if (dateDifference > 14) last14 = true;
			if (dateDifference > 30) last30 = true;
		} else {
			last7 = true;
			last14 = true;
			last30 = true;
		}

		if (type === 'ads') {
			setDisableDateRangeAds({
				isCalc: true,
				days7: last7,
				days14: last14,
				days30: last30,
			});
		} else {
			setDisableDateRangeAudience({
				isCalc: true,
				days7: last7,
				days14: last14,
				days30: last30,
			});
		}
	};

	const handlePopoverClose = () => {
		handleCloseRangePicker();
		setAnchorEl(null);

		if (disableDateRangeAds.isCalc) {
			setDisableDateRangeAds({
				isCalc: false,
				days7: false,
				days14: false,
				days30: false,
			});
		}
		if (disableDateRangeAudience.isCalc) {
			setDisableDateRangeAudience({
				isCalc: false,
				days7: false,
				days14: false,
				days30: false,
			});
		}
	};
	const handleVisibleCompare = () => {
		setVisibleCompare(!visibleCompare);
	};

	const handleChangePeriod = (type) => {
		if (type === 0) {
			// Last 7
			setDatePeriod([startOfDay(subDays(new Date(), 7)), endOfDay(new Date())]);
		} else if (type === 1) {
			// Last 14
			setDatePeriod([startOfDay(subDays(new Date(), 14)), endOfDay(new Date())]);
		} else if (type === 2) {
			// Last 30
			setDatePeriod([startOfDay(subDays(new Date(), 30)), endOfDay(new Date())]);
		} else if (type === 3) {
			// All time
			setDatePeriod([new Date(2022, 0, 1), endOfDay(new Date(), { weekStartsOn: 1 })]);
		}

		handleCloseRangePicker();
	};

	const handleCustomDateRange = (event) => {
		setAnchorElRangePicker(event.currentTarget);
	};

	const handleCloseRangePicker = () => {
		setAnchorElRangePicker(null);
	};

	const onChangePeriod = (val) => {
		if (val.length > 0) {
			setDatePeriod([val[0], val[1]]);
			setDateLabelPeriod([val[0], val[1]]);
		} else {
			handleChangePeriod(0);
		}

		handleCloseRangePicker();
	};

	const handleChangeWeekly = () => {
		setIsDaily((prev) => !prev);
		setIsWeekly((prev) => !prev);
	};

	const value = parseFloat(cardData[showField]);

	let showText = makeKiroText(value, 1);
	if (showText.indexOf('.0') >= 0) {
		showText = showText.split('.0').join('');
	}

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

	const chartData = type === 'activeAds' ? activeChartData : pagedData(audienceChartData, chartPage);
	const openRangePicker = Boolean(anchorElRangePicker);

	const StyledPopover = styled(Popover)(({ theme }) => ({
		zIndex: 1500,
		'& .MuiPopover-root': {
			width: 'fit-content',
		},
		'& .MuiPaper-root': {
			padding: '10px',
			minWidth: '570px',
			maxWidth: '570px',
		},
		'& .caption': {
			color: '#AAA',
		},
		'& .menu-item-hover': {
			marginLeft: -8,
			marginRight: -8,
			paddingLeft: 8,
			paddingRight: 8,
		},
		'& .menu-item-hover.hide-item': {
			marginLeft: 0,
			marginRight: 0,
			paddingLeft: 10,
			paddingRight: 10,
		},
		'& .menu-item-hover:hover': {
			background: theme.palette.text.primary_10,
		},
	}));

	const StyledValue = styled(Box)(({ theme }) => ({
		'&.normal': {
			'& svg path': {
				stroke: theme.palette.text.primary,
			},
			'& .active-count': {
				color: theme.palette.text.primary,
			},
		},
		'& p.fnormal': {
			color: isDarkMode() ? "#FFFFFF" : "#242424"
		}
	}));
	const tourClassNameFirst = index === 0 ? 'first-step' : '';
	const tourClassNameFourth = index === 0 ? 'fourth-step' : '';

	const handleOpenTooltip = () => {
		setOpenValueTooltip(true);
	};

	const handleCloseTooltip = () => {
		setOpenValueTooltip(false);
	};

	let disable7, disable14, disable30, isCalc;
	if (visibleCompare) {
		disable7 = disableDateRangeAds.days7 & disableDateRangeAudience.days7;
		disable14 = disableDateRangeAds.days14 & disableDateRangeAudience.days14;
		disable30 = disableDateRangeAds.days30 & disableDateRangeAudience.days30;
		isCalc = disableDateRangeAds.isCalc && disableDateRangeAudience.isCalc;
	} else if (type === 'activeAds') {
		disable7 = disableDateRangeAds.days7;
		disable14 = disableDateRangeAds.days14;
		disable30 = disableDateRangeAds.days30;
		isCalc = disableDateRangeAds.isCalc;
	} else {
		disable7 = disableDateRangeAudience.days7;
		disable14 = disableDateRangeAudience.days14;
		disable30 = disableDateRangeAudience.days30;
		isCalc = disableDateRangeAudience.isCalc;
	}
	return (
		<Box
			className={`w-full justify-center items-center space-x-4 inline-block`}
			onClick={(event) => handleClick(event, cardData.id)}
			onMouseLeave={handlePopoverClose}
		>
			<StyledTooltip
				title={
					<Box className="p-4">
						<Box className="flex items-center">
							{
								type === 'activeAds' &&
								<CommentIcon stroke={isDarkMode() && "#FFFFFF"} />
							}
							{
								type === 'audienceReach' && reachType === '' &&
								<AudienceReachIcon stroke={isDarkMode() && "#FFFFFF"} />
							}
							{
								type === 'audienceReach' && reachType === 'spend' &&
								<AudienceReachSpendIcon stroke={isDarkMode() && "#FFFFFF"} />
							}
							<Typography className="font-medium text-12 pl-6" style={{ lineHeight: '16px', height: 16 }}>
								{tooltipTitle}
							</Typography>
						</Box>
						{
							(type === 'activeAds' || (type === 'audienceReach' && reachType === '')) &&
							<Box className='rounded-4 text-10 font-medium p-4 mt-6 text-center' color='#052C17' sx={{ background: theme.palette.cta.main }}>
								Show scaling history
							</Box>
						}
					</Box>
				}
				// onOpen={handleOpenTooltip}
				// onClose={handleCloseTooltip}
				arrow
				placement="top"
				PopperProps={{

					modifiers: [
						{
							name: 'offset',
							options: {
								offset: [0, -5],
							},
						},
					],
				}}
			>
				{type === 'activeAds' ? (
					<StyledValue className={`cursor-pointer ${tourClassNameFirst} normal`}>
						<Box className="flex items-center active-icon pl-2">
							<CommentIcon stroke={theme.palette.background.bg_color} />
							<Typography className='pl-4 text-12 font-500 fnormal'>
								Active Ads
							</Typography>
						</Box>
						<Box className="flex items-center font-medium active-count text-12 pl-2 pt-2">
							<Typography className="font-medium text-12 fnormal">
								{makeKiroText(cardData.duplicates, 1)}
							</Typography>
							{value !== 0 && reachType === '' && (
								<StyledBox
									className={
										`grow-icon ml-4 show-${showType} ${type === 'activeAds' ? tourClassNameFourth : ''} ` +
										(value > 0 ? 'increase' : 'decrease')
									}
								>
									<Typography className="flex items-center px-3 br-4">
										<span className="font-medium text-10">{value > 0 ? `+${showText}` : showText}%</span>
									</Typography>
								</StyledBox>
							)}
						</Box>
					</StyledValue>
				) : reachType == '' ? (
					<StyledValue className={`rounded-12 cursor-pointer`}>
						<Box className="flex items-center w-full active-icon">
							<AudienceReachIcon width='16' height='16' stroke={isDarkMode() ? "#FFFFFF" : "#242424"} />
							<Typography className='pl-4 text-12 font-500 fnormal'>
								Reach
							</Typography>
							{!reachType && (
								<StyledTooltip
									title={
										<Box
											className="px-4"
											onClick={(evt) => {
												evt.stopPropagation();
											}}
											sx={{
												maxWidth: "264px"
											}}
										>
											<Box className="flex gap-4 py-8">
												<EuropeIconReach />
												<Typography className="font-medium text-12" color="theme.palette.backgroudn.bg_color">
													Display only European Union countries data
												</Typography>
											</Box>
											<Box
												className="text-center px-12 py-8 mb-8 rounded-4"
												sx={{
													backgroundColor: '#F2F2F2',
												}}
											>
												<Typography className="text-10 font-400" color="#999999">
													You can still use this metric to estimate the ad's potential impact in other countries
												</Typography>
											</Box>
										</Box>
									}
									arrow
									placement="bottom"
									PopperProps={{
										modifiers: [
											{
												name: 'offset',
											},
										],
									}}
								>
									<Box className="cursor-pointer pl-6">
										<EuropeIconReach />
									</Box>
								</StyledTooltip>
							)}
						</Box>
						<Box className="flex items-center active-count pt-4">
							<Typography className='font-medium text-12 fnormal'>
								{makeKiroText(cardData.audienceReach, 1)}
							</Typography>
							{value !== 0 && reachType === '' && (
								<StyledBox
									className={
										`flex items-center ml-6 space-x-4 grow-icon show-${showType} ${type === 'activeAds' ? tourClassNameFourth : ''} ` +
										(value > 0 ? 'increase' : 'decrease')
									}
								>
									<Typography className="flex items-center px-3 br-4">
										<span className="font-medium text-10">{value > 0 ? `+${showText}` : showText}%</span>
									</Typography>
								</StyledBox>
							)}
						</Box>
					</StyledValue>
				) : reachType == 'spend' ? (
					<StyledValue className={`rounded-8 cursor-pointer`}>
						<Box className="flex items-center active-icon">
							<AudienceReachSpendIcon stroke={isDarkMode() ? "#FFFFFF" : "#242424"} />
							<Typography className='pl-4 text-12 font-500 fnormal'>
								Est.Ad spent
							</Typography>
							{!reachType && (
								<StyledTooltip
									title={
										<Box
											className="px-4"
											onClick={(evt) => {
												evt.stopPropagation();
											}}
											sx={{
												maxWidth: "264px"
											}}
										>
											<Box className="flex gap-4 py-8">
												<EuropeIconReach />
												<Typography className="font-medium text-12" color="theme.palette.backgroudn.bg_color">
													Display only European Union countries data
												</Typography>
											</Box>
											<Box
												className="text-center px-12 py-8 mb-8 rounded-4"
												sx={{
													backgroundColor: '#F2F2F2',
												}}
											>
												<Typography className="text-10 font-400" color="#999999">
													You can still use this metric to estimate the ad's potential impact in other countries
												</Typography>
											</Box>
										</Box>
									}
									arrow
									placement="bottom"
									PopperProps={{
										modifiers: [
											{
												name: 'offset',
											},
										],
									}}
								>
									<Box className="cursor-pointer pl-6">
										<EuropeIconReach />
									</Box>
								</StyledTooltip>
							)}
						</Box>
						<Box className="flex items-center pt-4 active-count">
							<Typography className='font-medium text-12 fnormal'>
								${formatNumberFixed(cardData.adSpendMin, 2)} - ${formatNumberFixed(cardData.adSpendMax, 2)}
							</Typography>
							{value !== 0 && reachType === '' && (
								<StyledBox
									className={
										`flex items-center space-x-4 grow-icon show-${showType} ${type === 'activeAds' ? tourClassNameFourth : ''} ` +
										(value > 0 ? 'increase' : 'decrease')
									}
								>
									<Typography className="flex items-center px-3 br-4">
										<span className="font-medium text-10">{value > 0 ? `+${showText}` : showText}%</span>
									</Typography>
								</StyledBox>
							)}
						</Box>
					</StyledValue>
				) : reachType == 'revenue' ? (
					<StyledValue className={`flex items-center space-x-4 rounded-4 overflow-hidden cursor-pointer normal`}>
						<Box className="flex items-center justify-center w-16 h-16 active-icon">
							<AudienceReachRevenueIcon />
						</Box>
						<Box className="flex items-center justify-center font-medium active-count text-12">
							${formatNumberFixed(cardData.revenueMin, 1)} - {formatNumberFixed(cardData.revenueMax, 1)}
							{value !== 0 && reachType === '' && (
								<StyledBox
									className={
										`flex items-center space-x-4 grow-icon show-${showType} ${type === 'activeAds' ? tourClassNameFourth : ''} ` +
										(value > 0 ? 'increase' : 'decrease')
									}
								>
									<Typography className="flex items-center px-3 br-4">
										<span className="font-medium text-10">{value > 0 ? `+${showText}` : showText}%</span>
									</Typography>
								</StyledBox>
							)}
						</Box>
					</StyledValue>
				) : (
					<></>
				)}
			</StyledTooltip>
			<Popover
				id="mouse-over-popover"
				open={open}
				anchorEl={anchorEl}
				anchorOrigin={{
					vertical: 25,
					horizontal: 'center',
				}}
				transformOrigin={{
					vertical: 'top',
					horizontal: 'center',
				}}
				onClick={(evt) => {
					evt.stopPropagation();
				}}
				onClose={handlePopoverClose}
				className={'ads-summary-popover ' + (fullView ? 'over-modal' : '')}
				PaperProps={{
					style: {
						maxHeight: '100%',
						maxWidth: '650px',
						minWidth: '650px',
						overflow: 'auto',
						padding: '8px 16px 12px 16px',
					},
				}}
			>
				<Box className="flex items-center justify-between">
					<Typography className="font-bold text-14">{title}</Typography>
					{cardData.audienceReachChangeAll && cardData.audienceReachChangeAll != 0 && (
						<Box className="flex flex-1">
							<Typography className="flex-1 pt-10 font-medium text-right text-14">
								{type === 'activeAds' ? 'Compare to EU reach' : 'Compare to active ads'}
							</Typography>
							<Box style={{ marginTop: -3 }}>
								<CustomCheckbox checked={visibleCompare} value={visibleCompare} onClick={handleVisibleCompare} />
							</Box>
						</Box>
					)}
				</Box>
				<Box className="flex items-center justify-center">
					<Box className="flex items-center justify-center px-4" style={{ minHeight: 270 }}>
						{!visibleCompare && chartData && chartData.data && chartData.data.length >= 1 ? (
							(type == 'activeAds' && !loadingData) || (type != 'activeAds' && !loadingReachData) ? (
								<InfiniteScrollSpinner />
							) : (
								<ChartJSAreaChart
									data={isWeekly ? reChartData(chartData.data) : chartData.data}
									xField={isWeekly ? 'week' : 'movedAt'}
									xFieldType={isWeekly ? '' : 'date'}
									yField={isWeekly ? 'average' : 'value'}
									width={570}
									height={270}
									position={type === 'activeAds' ? 'right' : 'left'}
									datePeriod={datePeriod}
									lineColor={type === 'activeAds' ? '#50CD89' : '#EE8F0A'}
									type={type}
								/>
							)
						) : visibleCompare &&
							activeChartData &&
							activeChartData.data &&
							activeChartData.data.length > 0 &&
							audienceChartData &&
							audienceChartData.data &&
							audienceChartData.data.length > 0 ? (
							loadingData ? (
								<CompareChartJSAreaChart
									dataActive={isWeekly ? reChartData(activeChartData.data) : activeChartData.data}
									dataAudience={isWeekly ? reChartData(filteredData(audienceChartData).data) : filteredData(audienceChartData).data}
									xField={isWeekly ? 'week' : 'movedAt'}
									xFieldType={isWeekly ? 'week' : 'date'}
									yField={isWeekly ? 'average' : 'value'}
									width={570}
									height={270}
									datePeriod={datePeriod}
								/>
							) : (
								<InfiniteScrollSpinner />
							)
						) : (type == 'activeAds' && loadingData) || (type != 'activeAds' && loadingReachData) ? (
							<Typography className="text-center text-12">There is not enough data for current date range</Typography>
						) : (
							<InfiniteScrollSpinner />
						)}
					</Box>
				</Box>
				<Divider className="mt-10" style={{ marginLeft: -14, marginRight: -14 }} />
				<Box className="flex flex-wrap gap-8 pt-12 pb-0 p-x-16">
					<StyledButton
						className="btn-default"
						disabled={disable7 || !loadingData || !loadingReachData || !isCalc}
						onClick={() => handleChangePeriod(0)}
					>
						Last 7 days
					</StyledButton>
					<StyledButton
						className="btn-default"
						disabled={disable14 || !loadingData || !loadingReachData || !isCalc}
						onClick={() => handleChangePeriod(1)}
					>
						Last 14 days
					</StyledButton>
					<StyledButton
						className="btn-default"
						disabled={disable30 || !loadingData || !loadingReachData || !isCalc}
						onClick={() => handleChangePeriod(2)}
					>
						Last 30 days
					</StyledButton>
					<StyledButton className="btn-default" onClick={() => handleChangePeriod(3)} disabled={!loadingData || !loadingReachData}>
						All time
					</StyledButton>
					<StyledButton className="btn-default" disabled={!loadingData || !loadingReachData}>
						<Box className="flex" onClick={handleCustomDateRange}>
							<TimePeriodIcon className="mr-8" stroke={theme.palette.text.primary} />
							<Typography className="font-medium text-12">
								{dateLabelPeriod[0] == null || dateLabelPeriod[1] == null
									? 'Custom'
									: `${moment(dateLabelPeriod[0]).format('yyyy.MM.DD')} - ${moment(dateLabelPeriod[1]).format('yyyy.MM.DD')}`}
							</Typography>
						</Box>
						<StyledPopover
							id="mouse-over-popover"
							anchorEl={anchorElRangePicker}
							open={openRangePicker}
							onClose={handleCloseRangePicker}
							anchorOrigin={{
								vertical: 'bottom',
								horizontal: 'center',
							}}
							transformOrigin={{
								vertical: 'top',
								horizontal: 'center',
							}}
							PaperProps={{
								style: {
									width: 'fit-content',
									overflow: 'hidden',
									padding: '4px',
									maxHeight: '500px',
									overflowY: 'auto',
								},
							}}
						>
							<TimePeriodCard onChange={onChangePeriod} dateRange={datePeriod} visibleToolBar={false} />
						</StyledPopover>
					</StyledButton>
				</Box>
				{morePages && (
					<Box className="flex justify-center" style={{ marginTop: 20 }}>
						<Box className="pagination" style={{ marginBottom: 20 }}>
							<Button
								disabled={(type == 'activeAds' && !loadingData) || (type != 'activeAds' && !loadingReachData) || possiblePrev()}
								onClick={handlePageChangeClick(getPageNumber())}
								sx={{ minWidth: 32, padding: '6px' }}
							>
								<FirstPageIcon />
							</Button>
							<Button
								onClick={handlePageChangeClick(chartPage + 1)}
								sx={{ minWidth: 32, padding: '6px' }}
								disabled={(type == 'activeAds' && !loadingData) || (type != 'activeAds' && !loadingReachData) || possiblePrev()}
							>
								<ChevronLeftIcon />
							</Button>
							<Button
								disabled={(type == 'activeAds' && !loadingData) || (type != 'activeAds' && !loadingReachData) || chartPage <= 1}
								onClick={handlePageChangeClick(Math.max(1, chartPage - 1))}
								sx={{ minWidth: 32, padding: '6px' }}
							>
								<ChevronRightIcon />
							</Button>
							<Button
								disabled={(type == 'activeAds' && !loadingData) || (type != 'activeAds' && !loadingReachData) || chartPage <= 1}
								onClick={handlePageChangeClick(1)}
								sx={{ minWidth: 32, padding: '6px' }}
							>
								<LastPageIcon />
							</Button>
						</Box>
					</Box>
				)}
				<Box className="flex items-center justify-center space-x-24">
					<Box onClick={handleChangeWeekly} className="cursor-pointer">
						<span>Daily</span>
						<StyledCheckBox checked={isDaily}></StyledCheckBox>
					</Box>
					<Box onClick={handleChangeWeekly} className="cursor-pointer">
						<span>Weekly</span>
						<StyledCheckBox checked={isWeekly}></StyledCheckBox>
					</Box>
				</Box>
			</Popover>
		</Box>
	);
};

export const AudienceAge = React.memo(({ cardData }) => {
	const StyledBox = styled(Box)(({theme}) => ({
		padding: 12,
		background: isDarkMode() ? "white" : "white",
		border: '1px solid #E8E8E8',
		'& .count': {
			color: isDarkMode() ? "white" : theme.palette.background.bg_color,
		},
		'& svg path': {
			stroke: isDarkMode() ? "white" : theme.palette.background.bg_color,
		},
	}));

	return (
		<StyledTooltip
			title={
				<Typography className="font-medium text-10" style={{ lineHeight: '16px', height: 16 }}>
					Audience age
				</Typography>
			}
			arrow
			placement="top"
			PopperProps={{
				modifiers: [
					{
						name: 'offset',
						options: {
							offset: [0, -10],
						},
					},
				],
			}}
		>
			<StyledBox className={`rounded-12`}>
				<div className="flex items-center space-x-4 icon">
					<AudienceAgeIcon />
					<Typography className='text-12 font-500'>
						Age group
					</Typography>
				</div>
				<div className="flex items-center font-medium count text-12 pt-4">
					{cardData.audienceAgeFrom === 0 && cardData.audienceAgeTo === 0 && 'None'}
					{(cardData.audienceAgeFrom !== 0 || cardData.audienceAgeTo !== 0) &&
						cardData.audienceAgeFrom + '-' + cardData.audienceAgeTo + (cardData.audienceAgeTo == 65 ? '+' : '')}
				</div>
			</StyledBox>
		</StyledTooltip>
	);
});

export const AudienceGender = React.memo(({ cardData }) => {
	if (!cardData.audienceGender) return <></>;

	const [genderText, setGenderText] = useState('');

	const StyledBox = styled(Box)(({theme}) => ({
		background: isDarkMode() ? "" : "white",
		border: '1px solid #E8E8E8',
		'& .count': {
			textTransform: 'capitalize',
		},
		'&.male': {
			'& .count': {
				color: '#1c37c3',
			},
			'& svg path': {
				stroke: '#1c37c3',
			},
		},
		'&.female': {
			'& .count': {
				color: '#bf1cc3',
			},
			'& svg path': {
				stroke: '#bf1cc3',
			},
		},
		'&.non-binary': {
			'& .count': {
				color: '#6b2dbb',
			},
			'& svg path': {
				stroke: '#6b2dbb',
			},
		},
		'&.any': {
			'& .count': {
				color: isDarkMode() ? "white" : "#242424",
			},
			'& svg path': {
				stroke: isDarkMode() ? "white" : "#242424",
			},
		},
	}));

	useEffect(() => {
		let gender = '';
		if (cardData.audienceGender == null) {
			gender = 'non-binary';
		} else if (cardData.audienceGender.toLowerCase() === 'male' || cardData.audienceGender.toLowerCase() === 'female') {
			gender = cardData.audienceGender.toLowerCase();
		} else if (cardData.audienceGender.toLowerCase() === 'all') {
			gender = 'any';
		} else {
			gender = 'non-binary';
		}

		setGenderText(gender);
	}, []);

	return (
		<StyledTooltip
			title={
				<Typography className="font-medium text-10" style={{ lineHeight: '16px', height: 16 }}>
					Audience gender
				</Typography>
			}
			arrow
			placement="top"
			PopperProps={{
				modifiers: [
					{
						name: 'offset',
						options: {
							offset: [0, -10],
						},
					},
				],
			}}
		>
			<StyledBox className={`rounded-12 p-12 ${genderText}`}>
				<div className="flex items-center space-x-4 icon">
					<AudienceGenderIcon />
					<Typography className='text-12 font-500'>
						Gender
					</Typography>
				</div>
				<div className="flex items-center font-medium count text-12">{genderText}</div>
			</StyledBox>
		</StyledTooltip>
	);
});

export const ActiveAdsMovePercent = React.memo(({ cardData, index, fullView }) => {
	const StyledBoxContainer = styled(Box)(({ theme }) => ({
		borderRadius: 12,
		background: "white",
		border: '1px solid #E8E8E8',
		'&:hover': {
			border: '1.5px solid #BFBFBF'
		},
	}));

	return (
		<StyledBoxContainer className="p-12">
			<ProgressChartV2
				index={index}
				cardData={cardData}
				showType="outer"
				type="activeAds"
				title="Active ads history"
				showField="calcMovedPercentageAll"
				ActiveAdsMovePercent="Active ads"
				tooltipTitle="Active ads"
				fullView={fullView}
			/>
		</StyledBoxContainer>
	);
});

export const AudienceReachMovePercent = React.memo(({ cardData, index, fullView, reachType, className }) => {
	const StyledBoxContainer = styled(Box)(({ theme }) => ({
		background: "white",
		'&.no-reach': {
			color: '#B4B4CC',
			'& svg path': {
				stroke: '#B4B4CC',
			},
		},
		border: '1px solid ' + (isDarkMode() ? "#FFFFFF" : theme.palette.text.primary_5),
		'&.h-full.v-full': {
			borderRadius: 4,
			boxShadow: '0px 0.5px 1px 0px rgba(10, 19, 53, 0.08)',
		},
		'&.h-full.v-top': {
			borderTopLeftRadius: 4,
			borderTopRightRadius: 4,
			borderBottom: 'none',
		},
		'&.h-full.v-bottom': {
			borderBottomLeftRadius: 4,
			borderBottomRightRadius: 4,
			boxShadow: '0px 0.5px 1px 0px rgba(10, 19, 53, 0.08)',
		},
		'&.h-left.v-bottom': {
			borderBottomLeftRadius: 4,
			boxShadow: '0px 0.5px 1px 0px rgba(10, 19, 53, 0.08)',
		},
		'&.h-right.v-bottom': {
			borderBottomRightRadius: 4,
			borderLeft: 'none',
			boxShadow: '0px 0.5px 1px 0px rgba(10, 19, 53, 0.08)',
		},
		'&:hover': {
			border: '1.5px solid #BFBFBF'
		},
	}));

	if (cardData.audienceReach == null) {
		return (
			<StyledBoxContainer className={`flex flex-1 space-x-4 justify-center no-reach cursor-pointer ${className}`}>
				<Box className="flex items-center justify-center w-16 h-16 active-icon">
					<AudienceReachIcon />
				</Box>
				<Typography className="font-medium text-12">Not available</Typography>
			</StyledBoxContainer>
		);
	}

	let tooltipTitle = 'Audience reach';
	if (reachType === 'spend') {
		tooltipTitle = 'Estimated EU ad spend';
	} else if (reachType === 'revenue') {
		tooltipTitle = 'Estimated EU revenue';
	}

	return (
		<StyledBoxContainer className={`relative ${className}`}>
			<ProgressChartV2
				index={index}
				cardData={cardData}
				showType="outer"
				tourClassName=""
				type="audienceReach"
				title="EU audience reach history"
				showField="audienceReachChangeAll"
				tooltipTitle={tooltipTitle}
				fullView={fullView}
				reachType={reachType}
			/>
		</StyledBoxContainer>
	);
});

export const ChartDetail = ({type, cardData, showField}) => {
	const [chartData, setChartData] = useState([]);
	const [morePages, setMorePages] = useState(false);
	const [chartPage, setChartPage] = useState(1);
	const [loadingData, setLoadingData] = useState(false);
	const [totalCount, setTotalCount] = useState(0);
	const [audienceChartData, setAudienceChartData] = useState([]);
	const [datePeriod, setDatePeriod] = useState([new Date(2022, 0, 1), endOfDay(new Date(), {weekStartsOn: 1})]);
	const theme = useTheme();
	const [activeChartData, setActiveChartData] = useState([]);

	const StyledBox = styled(Box)(({theme}) => ({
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
			color: "#FFFFFF"
		}),
	}));

	const StyledBodyBox = styled(Box)(({theme}) => ({
		border: '1px solid ' + theme.palette.text.primary_5,
		height: 332,
		width: 587,
		borderRadius: 8,
		...(isDarkMode() && { 
			borderColor: "#FFFFFF"
		}),
		...(!isDarkMode() && { 
			background: "#FFFFFF"
		}),
	}));

	React.useEffect(() => {
		
		let url = '/mov_ads';
		let param = {
			adId: cardData.id,
			page: chartPage,
			dt_start: new Date(2022, 0, 1).toISOString(),
			dt_end: endOfDay(new Date(), {weekStartsOn: 1}).toISOString(),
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
				setActiveChartData({data: chartData});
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
			dt_start: new Date(2022, 0, 1).toISOString(),
			dt_end: endOfDay(new Date(), {weekStartsOn: 1}).toISOString(),
		};
		axios
			.post(import.meta.env.REACT_APP_API_URL + url, param)
			.then((response) => {
				let chartData = response.data.data.map((item) => ({
					...item,
					value: item.audienceReach,
				}));
				setAudienceChartData({data: chartData});
			})
			.catch((error) => {
				console.log(error);
			});
	}, []);

	const getPageNumber = () => {
		if (type == 'activeAds') {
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
		if (type == 'activeAds') {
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
		if (type === 'activeAds') {
			let url = '/mov_ads';
			let param = {
				adId: cardData.id,
				page: pageNumber,
				dt_start: new Date(2022, 0, 1).toISOString(),
				dt_end: endOfDay(new Date(), {weekStartsOn: 1}).toISOString(),
			};
			setLoadingData(false);
			axios
				.post(import.meta.env.REACT_APP_API_URL + url, param)
				.then((response) => {
					let chartData = response.data.newRoot.data.map((item) => ({
						...item,
						value: item.duplicates,
					}));
					setChartData({data: chartData});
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
		return {data: []};
	};

	const title = type === 'activeAds' ? 'Active ads history' : 'EU audience reach history';

	const value = cardData[showField];
	let showPercentage = makeKiroText(parseFloat(value), 1);

	if (value === 0) return <></>;

	return (
		<>
			<StyledBox className="flex items-center justify-between w-full mt-16 px-6">
				<Box className="flex">
					<Typography className="font-medium text-14">Percentage change</Typography>
					<Typography className={'flex px-3 rounded ' + (value >= 0 ? 'grow-up' : 'grow-down')}>
						{value > 0 && <GrowUpIcon />}
						{value < 0 && <GrowDownIcon />}
						<span className="ml-5 font-medium text-14">{value > 0 ? `+${showPercentage}` : showPercentage}%</span>
					</Typography>
				</Box>
				<Box className="flex gap-4 px-6 mt-6">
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
			</StyledBox>
			{chartData && chartData.data && chartData.data.length >= 1 && (
				<StyledBodyBox className="flex items-center justify-center p-10 m-8 w-full">
					{type == 'activeAds' && !loadingData ? (
						<InfiniteScrollSpinner />
					) : (
						activeChartData &&
						activeChartData.data &&
						activeChartData.data.length > 0 &&
						audienceChartData &&
						audienceChartData.data &&
						audienceChartData.data.length > 0 ?
						<CompareChartJSAreaChart
							dataActive={ activeChartData.data}
							dataAudience={filteredData(audienceChartData).data}
							xField={'movedAt'}
							xFieldType={'date'}
							yAdField="duplicates"
							yAuField="audienceReach"
							width={540}
							height={270}
							datePeriod={datePeriod}
							showType={'sidebar'}
						/>
						:
						<ChartJSAreaChart
							data={chartData.data}
							xField="movedAt"
							xFieldType="date"
							yField={type === 'activeAds' ? 'duplicates' : 'audienceReach'}
						/>
					)}
				</StyledBodyBox>
			)}
		</>
	);
};