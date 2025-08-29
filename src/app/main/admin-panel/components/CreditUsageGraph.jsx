import React, {useEffect, useRef, useState} from 'react';
import {useSelector} from 'react-redux';
import {Button, Box, CardActions, CardContent, Divider, styled, IconButton, Link, Tooltip} from '@mui/material';
import FacebookRoundedIcon from '@mui/icons-material/FacebookRounded';
import FirstPageIcon from '@mui/icons-material/FirstPage';
import LastPageIcon from '@mui/icons-material/LastPage';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import {TimePeriodIcon, InfiniteScrollSpinner} from 'app/shared-components/svgs';
import Typography from '@mui/material/Typography';
import Popover from '@mui/material/Popover';
import {makeKiroText, formatNumberFixed, reChartData} from 'app/utils/index';
import {ChartJSAreaChart} from 'app/shared-components/ChartJSAreaChart';
import axios from 'axios';
import {useTheme} from '@mui/material/styles';
import {CustomCheckbox} from 'app/shared-components/CustomCheckbox';
import StyledButton from 'app/shared-components/StyledButton';
import {format, endOfDay, startOfDay, subDays, parseISO, differenceInDays} from 'date-fns';
import moment from 'moment';
import {MenuCard as TimePeriodCard} from '../../ads/components/Filters/AllFilters/TimePeriod';
import StyledCheckBox from 'app/shared-components/StyledCheckbox';

const perPage = 29;
export const CreditUsageGraph = ({userData, type, fullView, children, ...rest}) => {
	const theme = useTheme();

	const [adId, setAdId] = useState(null);
	const [anchorEl, setAnchorEl] = useState(null);
	const [anchorElRangePicker, setAnchorElRangePicker] = useState(null);
	const [activeChartData, setActiveChartData] = useState([]);
	const [chartPage, setChartPage] = useState(1);
	const [morePages, setMorePages] = useState(false);
	const [totalPageCount, setTotalPageCount] = useState(0);
	const open = Boolean(anchorEl);
	const [datePeriod, setDatePeriod] = useState([new Date(2022, 0, 1), endOfDay(new Date(), {weekStartsOn: 1})]);
	const [dateLabelPeriod, setDateLabelPeriod] = useState([new Date(2022, 0, 1), endOfDay(new Date(), {weekStartsOn: 1})]);
	const [loadingData, setLoadingData] = useState(false);
	const [loadingReachData, setLoadingReachData] = useState(false);

	const [disableDateRangeAds, setDisableDateRangeAds] = useState({
		isCalc: false,
		days7: false,
		days14: false,
		days30: false,
	});

	const [isHourly, setIsHourly] = useState(true);
	const [isDaily, setIsDaily] = useState(true);
	const [isWeekly, setIsWeekly] = useState(false);

	const StyledBox = React.useMemo(
		() =>
			styled(Box)(({theme}) => ({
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
		let url = '/admin/get_credit_usage';
		let param = {
			userId: userData.id,
			page: pageNumber,
			dt_start: format(datePeriod[0], 'yyyy-MM-dd'),
			dt_end: format(datePeriod[1], 'yyyy-MM-dd'),
			perPage,
		};
		setLoadingData(false);
		axios
			.post(import.meta.env.REACT_APP_API_URL + url, param)
			.then((response) => {
				let chartData = response.data.data.data.map((item) => ({
					...item,
				}));
				setActiveChartData({data: chartData});
				setMorePages(response.data.data.morePages);
				setTotalPageCount(response.data.data.totalPage);
				setLoadingData(true);
			})
			.catch((error) => {
				console.log(error);
			});
	};

	const getPageNumber = () => {
		return totalPageCount;
	};

	const possiblePrev = () => {
		return chartPage >= getPageNumber();
	};

	useEffect(() => {
		if (adId != null && datePeriod[0] != null && datePeriod[1] != null) loadChartData();
	}, [datePeriod, adId]);

	useEffect(() => {
		const chartData = activeChartData;
		if (chartData.data && chartData.data.length > 0) {
			setDateLabelPeriod([new Date(chartData.data[0].usedAt), new Date(chartData.data[chartData.data.length - 1].usedAt)]);
		} else if (activeChartData.data && activeChartData.data.length > 0) {
			setDateLabelPeriod([new Date(activeChartData.data[0].usedAt), new Date(activeChartData.data[activeChartData.data.length - 1].usedAt)]);
		}
	}, [activeChartData]);

	const handleClick = (event, adId) => {
		event.stopPropagation();

		if (!open) {
			setAnchorEl(event.currentTarget);
			// setOpenValueTooltip(false);
			setAdId(adId);
		}
	};

	const loadChartData = () => {
		let url = '/admin/get_credit_usage';
		let param = {
			userId: adId,
			page: chartPage,
			dt_start: format(datePeriod[0], 'yyyy-MM-dd'),
			dt_end: format(datePeriod[1], 'yyyy-MM-dd'),
			perPage,
		};
		setLoadingData(false);
		setLoadingReachData(false);
		axios
			.post(import.meta.env.REACT_APP_API_URL + url, param)
			.then((response) => {
				let chartData = response.data.data.data.map((item) => ({
					...item,
				}));
				setActiveChartData({data: chartData});
				setMorePages(response.data.data.morePages);
				setTotalPageCount(response.data.data.totalPage);
				setLoadingData(true);
				if (!disableDateRangeAds.isCalc) checkDateExistInRange('ads', chartData);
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
			let lastValueDate = chartData[chartData.length - 1].usedAt;
			const dateDifference = differenceInDays(new Date(), parseISO(lastValueDate));
			if (dateDifference > 7) last7 = true;
			if (dateDifference > 14) last14 = true;
			if (dateDifference > 30) last30 = true;
		} else {
			last7 = true;
			last14 = true;
			last30 = true;
		}

		setDisableDateRangeAds({
			isCalc: true,
			days7: last7,
			days14: last14,
			days30: last30,
		});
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
			setDatePeriod([new Date(2022, 0, 1), endOfDay(new Date(), {weekStartsOn: 1})]);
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

	const filteredData = (data) => {
		if (activeChartData && activeChartData.data && activeChartData.data.length > 0 && data && data.data) {
			let frtDate = activeChartData.data[0].usedAt;
			let sndDate = activeChartData.data[activeChartData.data.length - 1].usedAt;
			return {
				data: data.data.filter((item) => item.usedAt >= frtDate && item.usedAt <= sndDate),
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
		return {data: []};
	};

	const chartData = activeChartData;
	const openRangePicker = Boolean(anchorElRangePicker);

	const StyledPopover = styled(Popover)(({theme}) => ({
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

	const StyledValue = styled(Box)(({theme}) => ({
		'&.normal': {
			'& svg path': {
				stroke: theme.palette.text.primary,
			},
			'& .active-count': {
				color: theme.palette.text.primary,
			},
		},
	}));

	const handleOpenTooltip = () => {
		setOpenValueTooltip(true);
	};

	const handleCloseTooltip = () => {
		setOpenValueTooltip(false);
	};

	let disable7, disable14, disable30, isCalc;
	disable7 = disableDateRangeAds.days7;
	disable14 = disableDateRangeAds.days14;
	disable30 = disableDateRangeAds.days30;
	isCalc = disableDateRangeAds.isCalc;
	return (
		<Box className="" onClick={(event) => handleClick(event, userData.id)} onMouseLeave={handlePopoverClose}>
			<Tooltip title={'Click here to see credit usage graph'} placement="top">
				<span className="cursor-pointer">{children}</span>
			</Tooltip>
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
				<Box className="flex items-center justify-center">
					<Box className="flex items-center justify-center px-4" style={{minHeight: 270}}>
						{chartData &&
							chartData.data &&
							chartData.data.length >= 1 &&
							(!loadingData ? (
								<InfiniteScrollSpinner />
							) : (
								<ChartJSAreaChart
									data={isWeekly ? reChartData(chartData.data) : chartData.data}
									xField={isWeekly ? 'week' : 'used_at'}
									xFieldType={isWeekly ? '' : 'date'}
									yField={isWeekly ? 'average' : 'value'}
									width={570}
									height={270}
									position={'right'}
									datePeriod={datePeriod}
									lineColor={'#50CD89'}
									type={'usedCredits'}
								/>
							))}
					</Box>
				</Box>
				<Divider className="mt-10" style={{marginLeft: -14, marginRight: -14}} />
				<Box className="flex justify-center" style={{marginTop: 20}}>
					<Box className="pagination" style={{marginBottom: 20}}>
						<Button
							disabled={!loadingData || possiblePrev()}
							onClick={handlePageChangeClick(getPageNumber())}
							sx={{minWidth: 32, padding: '6px'}}
						>
							<FirstPageIcon />
						</Button>
						<Button onClick={handlePageChangeClick(chartPage + 1)} sx={{minWidth: 32, padding: '6px'}} disabled={!loadingData || possiblePrev()}>
							<ChevronLeftIcon />
						</Button>
						<Button
							disabled={!loadingData || chartPage <= 1}
							onClick={handlePageChangeClick(Math.max(1, chartPage - 1))}
							sx={{minWidth: 32, padding: '6px'}}
						>
							<ChevronRightIcon />
						</Button>
						<Button disabled={!loadingData || chartPage <= 1} onClick={handlePageChangeClick(1)} sx={{minWidth: 32, padding: '6px'}}>
							<LastPageIcon />
						</Button>
					</Box>
				</Box>
			</Popover>
		</Box>
	);
};
