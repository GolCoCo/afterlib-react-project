import {Box, Button, Dialog, Grid, IconButton, styled, Typography, useMediaQuery} from '@mui/material';
import Tooltip, {tooltipClasses} from '@mui/material/Tooltip';
import React, {useEffect, useState} from 'react';
import {
	AudienceAgeIcon,
	AudienceGenderIcon,
	AudienceReachIcon,
	CloseIconBig,
	CopyClipboardIcon,
	PerformanceIcon,
	RocketIcon,
	StarFilledIcon,
	StarIcon,
	InfiniteScrollSpinner,
} from 'app/shared-components/svgs';
import MediaBox from './MediaBox';
import {Link} from 'react-router-dom';
import websiteList from 'app/shared-components/static/websiteList';
import {GrowDownIcon, GrowUpIcon} from 'app/shared-components/svgs';
import Truncate from 'react-truncate-html';
import {useDispatch, useSelector} from 'react-redux';
import {useFavAdsApiMutation, useFavPageApiMutation} from '../../api';
import {toggleSaveAds, toggleSaveAdsPage, selectAdsState} from '../../store/adsSlice';
import DownloadMediaButton from 'app/shared-components/DownloadMediaButton';
import moment from 'moment';
import {ChartJSAreaChart} from 'app/shared-components/ChartJSAreaChart';
import axios from 'axios';
import ReactCountryFlag from 'react-country-flag';
import countryCodeLookup from 'country-code-lookup';
import {
	dateFormat,
	formatNumberWithSpaces,
	generateSharableAdLink,
	isDarkMode,
	isSameDate,
	makeKiroText,
	reChartData,
} from 'app/utils/index';
import {ThemeColor} from '../Filters/util';
import {useTheme} from '@mui/material/styles';
import {selectUserProps} from 'app/store/userSlice';
import {StyledLink} from './CardComponents';
import {startOfDay, subDays, endOfDay} from 'date-fns';
import StyledTooltip from 'app/shared-components/StyledMuiTooltip';
import FirstPageIcon from '@mui/icons-material/FirstPage';
import LastPageIcon from '@mui/icons-material/LastPage';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { useSnackbar } from 'notistack'

const platFormList = [
	{
		id: 1,
		value: 'fa',
		label: 'Facebook',
	},
	{
		id: 2,
		value: 'in',
		label: 'Instagram',
	},
	{
		id: 3,
		value: 'au',
		label: 'Audience Network',
	},
	{
		id: 4,
		value: 'me',
		label: 'Messenger',
	},
];

export const OverList = ({data, displayField}) => {
	const StyledBox = styled(Box)(({theme}) => ({
		'& .value': {
			fontWeight: 500,
			fontSize: 14,
			color: theme.palette.text.secondary,
		},
		'& .etc': {
			fontWeight: 500,
			fontSize: 14,
			color: isDarkMode() ? theme.palette.text.primary : theme.palette.text.primary_30,
		},
	}));

	let drawData = '',
		etcCount = 0;
	for (let i = 0; i < data.length; i++) {
		if (!data[i]) continue;
		let displayValue = data[i][displayField];
		if (drawData.length + displayValue.length > 30) {
			drawData = drawData.substring(0, drawData.length - 2) + '...';
			etcCount = data.length - i;
			break;
		}
		drawData += displayValue + (i < data.length - 1 ? ', ' : '');
	}

	return (
		<StyledBox className="flex px-16 pb-12">
			<Typography className="font-medium value text-14" color="text.secondary">
				{drawData}
			</Typography>
			{etcCount > 0 && <Typography className="ml-5 etc">(+{etcCount})</Typography>}
		</StyledBox>
	);
};

export const MainData = ({cardData, type}) => {
	const StyledIconBox = styled(Box)(({theme}) => ({
		'& svg path': {
			stroke: theme.palette.text.primary,
		},
	}));

	const [openTooltip, setOpenTooltip] = useState('');

	let icons = [],
		titles = [],
		fields = [];
	if (type === 'main') {
		icons = [CopyClipboardIcon, RocketIcon, PerformanceIcon, AudienceReachIcon, AudienceGenderIcon, AudienceAgeIcon];
		titles = ['Active ads', 'Trend', 'Performance', 'Audience reach'];
		fields = ['duplicates', 'trendFactorPublic', 'performancePublic', 'audienceReach'];

		return (
			<Grid container spacing={1}>
				{icons.map((Icon, idx) => {
					if (cardData[fields[idx]] == null) return <Box key={idx}></Box>;
					return (
						<Grid item xs={12} md={6} key={idx}>
							<StyledIconBox
								key={idx}
								className="flex items-center justify-center py-8 space-x-10"
								sx={{
									backgroundColor: 'background.default',
									borderRadius: '8px',
								}}
							>
								<Icon />
								<Typography className="font-medium text-14">
									{titles[idx]} {cardData[fields[idx]] == null ? 'None' : formatNumberWithSpaces(cardData[fields[idx]])}
								</Typography>
							</StyledIconBox>
						</Grid>
					);
				})}
			</Grid>
		);
	} else if (type === 'details') {
		titles = ['Technology', 'Countries', 'Audience age', 'Audience gender', 'Published on', 'Ad launch date'];
		fields = ['technologySlugs', 'country', 'audienceAge', 'audienceGender', 'publisherPlatform', 'date'];
	}
	const StyledBox = styled(Box)(({theme}) => ({
		background: theme.palette.background.default,
		borderRadius: 8,
		'& .detail': {
			fontWeight: 500,
			color: theme.palette.text.secondary,
			textTransform: 'capitalize',
		},
		'& .detail.disabled': {
			fontWeight: 500,
			color: theme.palette.text.primary_30,
		},
	}));

	let technologyList =
		cardData.technologySlugs == null
			? []
			: cardData.technologySlugs
					.map((slug) => {
						let filteredList = websiteList.find((website) => website.slug.toLowerCase() === slug.toLowerCase());
						return filteredList;
					})
					.filter(Boolean);
	let publishOnList = cardData.publisherPlatform
		.map((platform) => {
			let filteredList = platFormList.find((item) => item.value.toLowerCase() === platform.toLowerCase());
			return filteredList;
		})
		.filter(Boolean);
	const countryShowList =
		cardData.country == null
			? []
			: cardData.country
					.filter((countryCode) => countryCode && (countryCode.length == 2 || countryCode.length === 3))
					.map((countryCode) => countryCodeLookup.byIso(countryCode))
					.filter((countryCode) => countryCode != null);

	const removeFieldIfEmpty = (list, field, titles, fields) => {
		if (list.length === 0) {
			let idx = fields.indexOf(field);
			titles.splice(idx, 1);
			fields.splice(idx, 1);
		}
	};
	removeFieldIfEmpty(technologyList, 'technologySlugs', titles, fields);
	removeFieldIfEmpty(publishOnList, 'publisherPlatform', titles, fields);
	removeFieldIfEmpty(countryShowList, 'country', titles, fields);

	const StyledTooltip = styled(({className, ...props}) => <Tooltip {...props} classes={{popper: className}} />)(({theme}) => ({
		[`& .${tooltipClasses.tooltip}`]: {
			backgroundColor: isDarkMode() ? 'white' : theme.palette.text.primary_0,
			color: isDarkMode() ? '#12121F' : theme.palette.text.secondary,
			boxShadow: theme.shadows[1],
			fontSize: 11,
			border: `solid 1px ${theme.palette.text.primary_5}`,
			marginTop: '10px !important',
		},
		[`& .${tooltipClasses.tooltip} .MuiTooltip-arrow`]: {
			color: theme.palette.text.primary_5,
		},
	}));

	const theme = useTheme();
	const matchesXS = useMediaQuery(theme.breakpoints.down(640));
	const styleToolTipPropTech = matchesXS ? {open: openTooltip === 'tech'} : {};
	const styleToolTipPropPlatform = matchesXS ? {open: openTooltip === 'platform'} : {};
	const styleToolTipPropCountry = matchesXS ? {open: openTooltip === 'country'} : {};

	return (
		<Grid container spacing={2}>
			{titles.map((title, idx) => {
				let value = cardData.hasOwnProperty(fields[idx]) ? cardData[fields[idx]] : ' ';
				if (value == null) value = 'None';
				if (fields[idx] === 'audienceAge') {
					if (cardData.audienceAgeFrom != null && cardData.audienceAgeFrom >= 0 && cardData.audienceAgeTo != null && cardData.audienceAgeTo >= 0)
						value = cardData.audienceAgeFrom + ' - ' + cardData.audienceAgeTo;
					if (cardData.audienceAgeTo >= 65) value += '+';
					else value = 'None';
				} else if (fields[idx] === 'audienceGender') {
					if (value === 'all') value = 'any';
				} else if (fields[idx] === 'date') {
					value = value === 'None' || value == null ? 'None' : dateFormat(value);
				}

				if (value === 'None') {
					return <></>;
				}
				return (
					<Grid item xs={12} md={6} key={idx}>
						<StyledBox>
							{fields[idx] === 'technologySlugs' && (
								<StyledTooltip
									arrow
									{...styleToolTipPropTech}
									onClose={() => setOpenTooltip('')}
									title={
										technologyList.length === 0
											? ''
											: technologyList.map((tech, index) => {
													return (
														<Box key={index} className="flex items-center py-8 space-x-10">
															<img className="w-16 h-16" src={`/assets/afterlib/images/tech-icons/${tech.slug}.png`} alt={tech.slug} />
															<Typography className="text-11">{tech.label}</Typography>
														</Box>
													);
											  })
									}
								>
									<div onTouchStart={() => setOpenTooltip('tech')}>
										<Typography className="px-16 pt-12 field text-14">{title}</Typography>
										<OverList data={technologyList} displayField="label" />
									</div>
								</StyledTooltip>
							)}
							{fields[idx] === 'publisherPlatform' && (
								<StyledTooltip
									arrow
									{...styleToolTipPropPlatform}
									onClose={() => setOpenTooltip('')}
									title={
										publishOnList.length === 0
											? ''
											: publishOnList.map((platform, idx) => {
													return (
														<Box key={idx} className="flex items-center py-8 space-x-10">
															<Typography className="text-11">{platform.label}</Typography>
														</Box>
													);
											  })
									}
								>
									<div onTouchStart={() => setOpenTooltip('platform')}>
										<Typography className="px-16 pt-12 field text-14">{title}</Typography>
										<OverList data={publishOnList} displayField="label" />
									</div>
								</StyledTooltip>
							)}
							{fields[idx] === 'country' && (
								<StyledTooltip
									arrow
									{...styleToolTipPropCountry}
									onClose={() => setOpenTooltip('')}
									title={
										cardData.country.length === 1 && cardData.country[0] === 'ALL'
											? ''
											: countryShowList.map((country, index) => {
													return (
														<Box key={index} className="flex items-center py-8 space-x-10">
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
															<Typography className="text-11">{country?.country}</Typography>
														</Box>
													);
											  })
									}
								>
									<div onTouchStart={() => setOpenTooltip('country')}>
										<Typography className="px-16 pt-12 field text-14">{title}</Typography>
										<OverList
											data={cardData.country.length === 1 && cardData.country[0] === 'ALL' ? [{country: 'ALL'}] : countryShowList}
											displayField="country"
										/>
									</div>
								</StyledTooltip>
							)}
							{fields[idx] !== 'technologySlugs' && fields[idx] !== 'country' && fields[idx] !== 'publisherPlatform' && (
								<>
									<Typography className="px-16 pt-12 field text-14">{title}</Typography>
									<Typography className="px-16 text-14 pb-14 detail">{value === 'None' ? '' : value}</Typography>
								</>
							)}
						</StyledBox>
					</Grid>
				);
			})}
		</Grid>
	);
};

export const DetailData = ({cardData, currentCard}) => {
	const StyledButton = styled(Button)(({theme}) => ({
		color: theme.palette.text.priamry,
		background: theme.palette.text.primary_5,
		'&:hover': {
			boxShadow: 'none',
		},
	}));

	const StyledDetailBox = styled(Box)(({theme}) => ({
		border: '1px solid ' + theme.palette.text.primary_10,
		borderRadius: 8,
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

	const StyledBox = styled(Box)(({theme}) => ({
		'& .detail-text a': {
			color: theme.palette.text.primary + '!important',
		},
	}));

	return (
		<StyledBox>
			<Typography variant="body2" className="text-14" color={isDarkMode() ? 'text.primary' : 'text.primary_30'}>
				Published {moment(cardData.date).format('MMM DD, YYYY')} • Seen {moment(cardData.lastUpdatedAt).format('MMM DD, YYYY')}
			</Typography>
			<Typography className="text-18 detail-text" dangerouslySetInnerHTML={{__html: body}} />
			<StyledDetailBox className="flex px-16 py-12 mt-16 rounded">
				<Box className="flex-1">
					<Typography color="text.primary" className="text-10" style={{minHeight: 14}}>
						{caption}
					</Typography>
					<Typography color="text.secondary" className="my-2 text-12" style={{minHeight: 16}}>
						{title}
					</Typography>
					<Typography color="text.primary_30" className="text-12" style={{minHeight: 16}}>
						{link_description}
					</Typography>
				</Box>
				{ctaType && (
					<StyledLink className="h-32 px-12 py-8 ml-16 font-medium text-12 rounded-4" target="_blank" href={cardData.offerLink}>
						{ctaType.split('_').join(' ')}
					</StyledLink>
				)}
			</StyledDetailBox>
		</StyledBox>
	);
};

export const ChartDetail = ({type, cardData, showField}) => {
	const [chartData, setChartData] = useState([]);
	const [morePages, setMorePages] = useState(false);
	const [chartPage, setChartPage] = useState(1);
	const [loadingData, setLoadingData] = useState(false);
	const [totalCount, setTotalCount] = useState(0);
	const [audienceChartData, setAudienceChartData] = useState([]);

	const StyledBox = styled(Box)(({theme}) => ({
		'& .grow-up': {
			background: theme.palette.background.bg_history_inc,
			color: '#15B725',
			marginLeft: 10,
			padding: '0 4px',
			'& svg': {
				marginTop: 5,
			},
		},
		'& .grow-down': {
			background: theme.palette.background.bg_history_dec,
			color: '#D12626',
			marginLeft: 10,
			padding: '0 4px',
			'& svg': {
				marginTop: 5,
			},
		},
	}));

	const StyledBodyBox = styled(Box)(({theme}) => ({
		border: '1px solid ' + theme.palette.text.primary_5,
		height: 292,
		width: 587,
		borderRadius: 8,
	}));

	React.useEffect(() => {
		let url = '',
			param = {};
		if (type === 'activeAds') {
			url = '/mov_ads';
			param = {
				adId: cardData.id,
				page: chartPage,
				dt_start: new Date(2022, 0, 1).toISOString(),
				dt_end: endOfDay(new Date(), {weekStartsOn: 1}).toISOString(),
			};
		} else if (type === 'audienceReach') {
			url = '/ad_audience_reach_history';
			param = {
				adId: cardData.id,
				dt_start: new Date(2022, 0, 1).toISOString(),
				dt_end: endOfDay(new Date(), {weekStartsOn: 1}).toISOString(),
			};
		}
		setLoadingData(false);
		axios
			.post(import.meta.env.REACT_APP_API_URL + url, param)
			.then((response) => {
				let data = type === 'activeAds' ? response.data.newRoot : pagedData(response.data, chartPage);
				let hasMorePages = type === 'activeAds' ? response.data.newRoot.morePages : response.data.data.length > 20 ? true : false;
				let totalMovCount = type === 'activeAds' ? response.data.newRoot.totalMovCount : response.data.data.length;
				if (type !== 'activeAds') {
					let audChartData = response.data.data.map((item) => ({
						...item,
						value: item.audienceReach,
					}));
					setAudienceChartData({data: audChartData});
				}
				setChartData(data);
				setMorePages(hasMorePages);
				setLoadingData(true);
				setTotalCount(totalMovCount);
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
			<StyledBox className="flex w-full mt-32">
				<Typography className="font-medium text-14">{title}</Typography>
				<Typography className={'flex px-3 rounded ' + (value >= 0 ? 'grow-up' : 'grow-down')}>
					{value > 0 && <GrowUpIcon />}
					{value < 0 && <GrowDownIcon />}
					<span className="ml-5 font-medium text-14">{value > 0 ? `+${showPercentage}` : showPercentage}%</span>
				</Typography>
			</StyledBox>
			{chartData && chartData.data && chartData.data.length >= 1 && (
				<StyledBodyBox className="flex items-center justify-center p-10 mt-8">
					{type == 'activeAds' && !loadingData ? (
						<InfiniteScrollSpinner />
					) : (
						<ChartJSAreaChart
							data={chartData.data}
							xField="movedAt"
							xFieldType="date"
							yField={type === 'activeAds' ? 'duplicates' : 'audienceReach'}
							width={570}
							height={270}
							type={type}
						/>
					)}
				</StyledBodyBox>
			)}
			{morePages && (
				<Box className="flex justify-center" style={{marginTop: 20}}>
					<Box className="pagination" style={{marginBottom: 20}}>
						<Button
							disabled={(type == 'activeAds' && !loadingData) || possiblePrev()}
							onClick={handlePageChangeClick(getPageNumber())}
							sx={{minWidth: 32, padding: '6px'}}
						>
							<FirstPageIcon />
						</Button>
						<Button
							onClick={handlePageChangeClick(chartPage + 1)}
							sx={{minWidth: 32, padding: '6px'}}
							disabled={(type == 'activeAds' && !loadingData) || possiblePrev()}
						>
							<ChevronLeftIcon />
						</Button>
						<Button
							disabled={(type == 'activeAds' && !loadingData) || chartPage <= 1}
							onClick={handlePageChangeClick(Math.max(1, chartPage - 1))}
							sx={{minWidth: 32, padding: '6px'}}
						>
							<ChevronRightIcon />
						</Button>
						<Button
							disabled={(type == 'activeAds' && !loadingData) || chartPage <= 1}
							onClick={handlePageChangeClick(1)}
							sx={{minWidth: 32, padding: '6px'}}
						>
							<LastPageIcon />
						</Button>
					</Box>
				</Box>
			)}
		</>
	);
};

export const SaveAdButton = ({cardData, type}) => {
	const dispatch = useDispatch();
	const theme = useTheme();
	const {enqueueSnackbar} = useSnackbar();

	// fav ads api
	const [favAdsApi, {isLoading: isLoadingFavAds, isSuccess: isSuccessFavAds, data: favAdsApiRes, error: favAdsApiError}] =
		useFavAdsApiMutation();
	// fav page api
	const [favPageApi, {isLoading: isLoadingFavPage, isSuccess: isSuccessPageAds, data: favPageApiRes, error: favPageApiError}] =
		useFavPageApiMutation();

	const {savedAds, savedAdsPage} = useSelector(selectAdsState);
	const isSaved = cardData.isFavoriteAd;
	const isSavedPage = cardData.isFavoritePage;

	useEffect(() => {
		if (isSuccessFavAds) {
			dispatch(toggleSaveAds(cardData.id));
		} else if(favAdsApiError){
			if (!favAdsApiError.success) {
				enqueueSnackbar(favAdsApiError.message, {
					variant: 'warning',
				});
			}
		}
	}, [isSuccessFavAds, isLoadingFavAds, favAdsApiRes, favAdsApiError]);

	useEffect(() => {
		if (isSuccessPageAds) {
			dispatch(toggleSaveAdsPage(cardData.id));
		} else if(favPageApiError){
			if (!favPageApiError.success) {
				enqueueSnackbar(favPageApiError.message, {
					variant: 'warning',
				});
			}
		}
	}, [isSuccessPageAds, isLoadingFavPage, favPageApiRes, favPageApiError]);

	const handleSaveAd = () => {
		if (type === 'ad') {
			favAdsApi({
				adId: cardData.id,
				saveAd: !isSaved,
			});
		} else if (type === 'page') {
			favPageApi({
				page_ID: cardData.pageId,
				savePage: true,
			});
		}
	};

	return (
		<Button
			fullWidth
			variant="outlined"
			color="secondary"
			startIcon={
				(type === 'page' && isSavedPage) || (type === 'ad' && isSaved) ? (
					<StarFilledIcon />
				) : (
					<StarIcon stroke={theme.palette.text.primary_30} />
				)
			}
			className={'flex-1 text-center mt-8 save-ad ' + (type === 'page' ? 'ml-10' : '')}
			onClick={handleSaveAd}
		>
			{type === 'ad' && (
				<Typography className="font-medium text-12">{isLoadingFavAds ? 'Saving...' : isSaved ? 'Remove ' + type : 'Save ' + type}</Typography>
			)}
			{(type === 'page' || type === 'advertiser') && (
				<Typography className="font-medium text-12">
					{isLoadingFavPage ? 'Saving...' : isSavedPage ? 'Remove ' + type : 'Save ' + type}
				</Typography>
			)}
		</Button>
	);
};

export const MyDialog = ({open, handleClose, children}) => {
	return (
		<Dialog onClose={handleClose} open={open} maxWidth="lg" sx={{height: '100%'}}>
			{children}
		</Dialog>
	);
};

const MyToolTip = ({cardData, sharableLink}) => {
	const theme = useTheme();
	const [linkTooltip, setLinkTooltip] = useState(null);

	return (
		<StyledTooltip
			title={linkTooltip}
			placement="top"
			arrow
			onClose={() => setLinkTooltip(null)}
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
			<IconButton
				onClick={() => {
					navigator.clipboard.writeText(sharableLink);
					setLinkTooltip('Link is copied');
				}}
				style={{marginRight: -8}}
			>
				<CopyClipboardIcon stroke={theme.palette.text.primary} />
			</IconButton>
		</StyledTooltip>
	);
};

const MediaBoxWrapper = ({cardData, currentCard}) => {
	const [currentCardModal, setCurrentCardModal] = useState(currentCard);

	useEffect(() => {
		setCurrentCardModal(currentCard);
	}, [currentCard]);

	return <MediaBox media={cardData.media} cardData={cardData} currentCard={currentCardModal} setCurrentCard={setCurrentCardModal} />;
};

export default function SummaryCardDialog({cardData, currentCard, partnerLink, showModal}) {
	const [sharableLink, setSharableLink] = useState('');
	const [affiliateLink, setAffiliateLink] = useState('');
	const {isTeamMember} = useSelector(selectUserProps);
	const [visible, setVisible] = useState(false);

	const theme = useTheme();
	const matchesXS = useMediaQuery(theme.breakpoints.down(640));

	React.useEffect(() => {
		if (partnerLink) {
			setSharableLink(generateSharableAdLink(cardData, partnerLink));
			setAffiliateLink(window.location.origin + partnerLink);
		}
	}, [partnerLink, cardData]);

	useEffect(() => {
		setVisible(showModal > 0);
	}, [showModal]);

	const handleClose = () => {
		setVisible(false);
	};

	const StyledBox = styled(Box)(({theme}) => ({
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
			'& .clone-url': {
				height: 32,
				'& p': {
					fontSize: 12,
					overflow: 'hidden',
					textWrap: 'nowrap',
					textOverflow: 'ellipsis',
					color: theme.palette.text.secondary,
				},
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
	}));

	const downloadMedia = cardData?.media?.filter((media) => media.type && media.type !== 'PA_PP');

	if (!visible) return <div></div>;

	return (
		<MyDialog handleClose={handleClose} open={visible}>
			{cardData && (
				<StyledBox className={matchesXS ? '' : 'width-fixed'}>
					<Box className="flex items-center justify-between px-12 pb-8 mt-12 title">
						<Typography className="ml-16 font-bold text-center text-24">Ad summary</Typography>
						<IconButton onClick={handleClose} style={{marginRight: 20}}>
							<CloseIconBig stroke={ThemeColor('primary_30')} />
						</IconButton>
					</Box>
					<Box className={'dialog-container ' + (matchesXS ? 'flex-col' : '')}>
						<Box className={'left-container ' + (matchesXS ? 'padding' : '')}>
							<Box>
								<Box className="media">
									<MediaBoxWrapper cardData={cardData} currentCard={currentCard} />
								</Box>
								<Box className="p-8 ads-info">
									<Typography className="color-disable">Ad's ID: {cardData.archiveId}</Typography>
									{!isTeamMember && (
										<>
											<Typography className="py-8 color-disable">
												Share this ad and participate in{' '}
												<Link to={affiliateLink} className="!leading-none">
													affiliate program
												</Link>
											</Typography>
											<Box className="flex items-center px-8 border clone-url rounded-4">
												<Typography className="flex-1 text-12">{sharableLink}</Typography>
												<MyToolTip cardData={cardData} sharableLink={sharableLink} />
											</Box>
										</>
									)}
									<Box className="flex w-full">
										<SaveAdButton cardData={cardData} type="ad" />
										<SaveAdButton cardData={cardData} type="page" />
									</Box>
								</Box>
								<Box className="p-8 ads-info">
									<Typography className="text-14">Ad's page name</Typography>
									<Link
										to={
											'https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=ALL&view_all_page_id=' +
											cardData.pageId +
											'&search_type=page&media_type=all'
										}
										className="font-medium link-cta text-14"
										target="_blank"
										rel="noreferrer nofollow noopener"
										style={{borderBottom: 'none'}}
									>
										{cardData.pageName}
									</Link>
									<Typography className="pt-8 text-14">Offer link</Typography>
									<Link to={cardData.offerLink} className="font-medium link-cta text-14" target="_blank" style={{borderBottom: 'none'}}>
										<Truncate
											lines={2}
											dangerouslySetInnerHTML={{
												__html: cardData.offerLink,
											}}
										/>
									</Link>
								</Box>
								<Box className="p-8 ads-info">
									{/* {downloadMedia.length > 1 &&
                    <DownloadMediaButton media={downloadMedia} index={-1} key={-1} />
                  } */}
									{downloadMedia.map((media, key) => (
										<DownloadMediaButton media={media} index={key} key={key} downloadLabel={downloadMedia.length < 2} />
									))}
								</Box>
							</Box>
						</Box>
						<Box className={'right-container ' + (matchesXS ? 'padding' : '')}>
							<Box>
								<DetailData cardData={cardData} currentCard={currentCard} />
							</Box>
							<Box>
								<Typography className="mt-32 mb-16 sub-title">Ad's main stats</Typography>
								<MainData cardData={cardData} type="main" />
							</Box>
							<ChartDetail type="activeAds" cardData={cardData} showField="calcMovedPercentageAll" />
							{cardData.audienceReach != null && <ChartDetail type="audienceReach" cardData={cardData} showField="audienceReachChangeAll" />}
							<Box className="pb-24">
								<Typography className="mt-32 mb-16 sub-title">Ad's details</Typography>
								<MainData cardData={cardData} type="details" />
							</Box>
						</Box>
					</Box>
				</StyledBox>
			)}
		</MyDialog>
	);
}
