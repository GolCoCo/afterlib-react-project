import React, { useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import { Button, Box, CardActions, CardContent, Divider, styled, IconButton, Link } from '@mui/material';
import FacebookRoundedIcon from '@mui/icons-material/FacebookRounded';
import FirstPageIcon from '@mui/icons-material/FirstPage';
import LastPageIcon from '@mui/icons-material/LastPage';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import {
	AdDetailIcon,
	AdMenuHiddenEyeIcon,
	AudienceAgeIcon,
	AudienceGenderIcon,
	AudienceReachIcon,
	AudienceReachSpendIcon,
	AudienceReachRevenueIcon,
	AudienceReachIconSmall,
	AverageIcon,
	ArrowForwardIcon,
	CommentIcon,
	CountryIcon,
	DownChewIcon,
	DuplicationIcon,
	EuropeIconReach,
	FacebookIconAds,
	FlagIcon,
	GrowDownIcon,
	GrowUpIcon,
	InstagramIconAds,
	OuterSiteLinkIcon,
	PageDetailIcon,
	PerformanceIcon,
	PlusIcon,
	RocketIcon,
	SocialLinkIcon,
	TimePeriodIcon,
	UniqueAdsIcon,
	UniqueAdsIconClear,
	InfoIcon,
	InfiniteScrollSpinner,
	LinkIcon,
	BellIcon,
	SquareBoxIcon,
	CollectionCardEmptyMessageIcon,
} from 'app/shared-components/svgs';
import Typography from '@mui/material/Typography';
import Popover from '@mui/material/Popover';
import StyledTooltip from 'app/shared-components/StyledTooltip';
import AdDetailMenu from './AdDetailMenu';
import { makeKiroText, getTimeAgo, isValidURL, formatNumberWithSpaces, formatNumberFixed, isDarkMode, reChartData } from 'app/utils/index';
import ReactCountryFlag from 'react-country-flag';
import MediaBox from './MediaBox';
import websiteList from 'app/shared-components/static/websiteList';
import PageAdsDialog from '../../../pages-page/PagesListing/PageAdsDialog';
import { ChartJSAreaChart, CompareChartJSAreaChart } from 'app/shared-components/ChartJSAreaChart';
import axios from 'axios';
import AdDetailText from './AdDetailText';
import { useTheme } from '@mui/material/styles';
import { selectAdsFilters } from '../../store/filterSlice';
import AdsViewLimitDialog from 'app/shared-components/adsViewLimitAlert';
import { selectUserProps } from 'app/store/userSlice';
import { selectMainTheme } from 'app/store/fuse/settingsSlice';
import { useHidePageApiMutation } from 'app/main/pages-page/api';
import { CustomCheckbox } from 'app/shared-components/CustomCheckbox';
import StyledButton from 'app/shared-components/StyledButton';
import { format, endOfDay, startOfDay, subDays, parseISO, differenceInDays } from 'date-fns';
import moment from 'moment';
import { MenuCard as TimePeriodCard } from '../Filters/AllFilters/TimePeriod';
import StyledCheckBox from 'app/shared-components/StyledCheckbox';
import {
	CircularProgressbar,
	CircularProgressbarWithChildren,
	buildStyles
} from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import RadialSeparators from 'app/shared-components/RadialSeparators';
import countryCodeLookup from 'country-code-lookup';

const numberFormatter = (value) => {
	const formattedValue = new Intl.NumberFormat('en-US').format(value);
	return formattedValue;
};

export const StyledIconButton = styled(IconButton)(({ theme }) => ({
	background: theme.palette.background.bg_5,
	color: theme.palette.text.primary,
	borderRadius: 1,
	'& svg path': {
		stroke: theme.palette.text.primary,
	},
}));

export const StyledLink = styled(Link)(({ theme }) => ({
	background: theme.palette.background.bg_5 + ' !important',
	color: theme.palette.text.primary,
	borderRadius: 1,
	'&:hover': {
		textDecoration: 'none',
	},
}));

export const TrendFactorCount = React.memo(({cardData}) => {
	const theme = useTheme();
	const formattedTrendFactor = cardData.trendFactorPublic >= 80 ? 'High' : 'Rising';
	const StyledBox = styled(Box)(({ theme }) => ({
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
				className="flex items-center justify-between border cursor-pointer py-4 px-4 mt-4 rounded-8"
				sx={{
					'&:hover': {
						border: '1.5px solid #BFBFBF'
					},
				}}
				borderColor={isDarkMode() && "#FFFFFF"}
			>
				<Box className='pr-4' style={{ width: '72%' }}>
					<Box
						className="flex"
					>
						<RocketIcon stroke={theme.palette.text.primary} size={14} />
						<Typography className="pl-6 text-12 font-500" color="text.primary">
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
							textColor: theme.palette.text.primary,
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
	const StyledBox = styled(Box)(({ theme }) => ({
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
				className="flex items-center justify-between border cursor-pointer py-4 px-4 mt-4 rounded-8"
				sx={{
					'&:hover': {
						border: '1.5px solid #BFBFBF'
					},
				}}
				borderColor={isDarkMode() && "#FFFFFF"}
			>
				<Box className='pr-4' sx={{ width: '72%' }}>
					<Box
						className="flex items-center space-x-6"
					>
						<PerformanceIcon stroke={theme.palette.text.primary} size={14} />
						<Typography
							className="text-12 font-500 truncate"
							color="text.primary"
							sx={{ maxWidth: 'calc(100% - 20px)' }}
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
							textColor: theme.palette.text.primary,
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

export const BestSellerAdBadge = React.memo(() => {
	const StyledBestsellerBadge = styled('div')(({ theme }) => ({
		backgroundColor: '#F0FFE2',
		height: 24,
		padding: 4,
		marginLeft: '5px',
		border: '1px solid #E8E8E8',
		'& .performance-ads-count': {
			color: theme.palette.text.primary,
		},
		'& svg path': {
			stroke: theme.palette.text.primary,
		},
	}));

	return (
		<StyledTooltip
			title={
				<Typography className="font-medium text-10" style={{ lineHeight: '16px', height: 16, width: 400 }}>
					This product is, or has been, the best-selling product in this particular Shopify store.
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
			<StyledBestsellerBadge className={`flex items-center space-x-4 rounded-4 overflow-hidden`}>
				<img className="w-16 h-16 mr-4" src="./assets/afterlib/images/tech-icons/shopify.png" />
				<Typography className="font-medium text-12">Bestseller</Typography>
			</StyledBestsellerBadge>
		</StyledTooltip>
	);
});

const CountryButton = ({ countriesList }) => {
	const StyledCountryCount = styled('div')(({ theme }) => ({
		padding: 4,
		border: '1px solid #E8E8E8',
		'& .country-count': {
			color: theme.palette.text.primary,
		},
		'& svg.down-chew': {
			marginTop: 5,
		},
		'& svg path': {
			stroke: theme.palette.text.primary,
		},
		'& .MuiTypography-root': {
			whiteSpace: 'nowrap',
			overflow: 'hidden',
		},
		'&.no-country': {
			color: theme.palette.text.disabled,
			'& svg path': {
				stroke: theme.palette.text.disabled,
			},
		},
		'&:not(.no-country):hover': {
			border: '1.5px solid #BFBFBF'
		},
		'& > div': {
			margin: '0 auto',
		},
	}));

	return (
		<StyledCountryCount
			className={'w-full space-x-4 cursor-pointer rounded-8 ' + (countriesList.length === 0 ? 'no-country' : '')}
		>
			<Box className="flex items-center active-icon pl-2">
				<CountryIcon width="12" height="14" stroke={isDarkMode() ? "#FFFFFF" : "#3E3E66"} />
				<Typography className='pl-4 text-12 font-500'>
					Active in
				</Typography>
			</Box>
			{countriesList.length === 0 && (
				<Box className="flex space-x-4">
					<Box className="flex items-center justify-center w-16 h-16 country-icon">
						<FlagIcon />
					</Box>
					<Box>
						<Typography className="font-medium text-12">
							<nobr>No countries</nobr>
						</Typography>
					</Box>
				</Box>
			)}
			{countriesList.length === 1 && (
				<Box className="flex space-x-4 pt-5">
					<ReactCountryFlag
						countryCode={countriesList[0]}
						aria-label={countriesList[0].toUpperCase()}
						title={countriesList[0].toUpperCase()}
						svg
						style={{
							width: '16px',
							height: '16px',
							marginRight: '5px',
						}}
					/>
					<Typography className="font-medium text-12">{countryCodeLookup.byIso(countriesList[0]).country}</Typography>
				</Box>
			)}
			{countriesList.length > 1 && (
				<Box className="flex items-center h-24 space-x-4 font-medium text-white country-count text-12">
					{countriesList[0] !== 'ALL' &&
						countriesList.slice(0, 3).map((country, index) => (
							<ReactCountryFlag
								key={index}
								countryCode={country}
								aria-label={country.toUpperCase()}
								title={country.toUpperCase()}
								svg
								style={{
									width: '16px',
									height: '16px',
									marginRight: '5px',
								}}
							/>
						))}
					{countriesList.length > 3 && (
						<Typography className="flex font-medium text-12">
							+{countriesList.length - 3}
							<DownChewIcon style={{ marginTop: 7, marginLeft: 3 }} />
						</Typography>
					)}
				</Box>
			)}
		</StyledCountryCount>
	);
};

const useThemeMode = () => {
	const currentTheme = useSelector(selectMainTheme);
	const [currentThemeMode, setCurrentThemeMode] = useState(currentTheme.palette.mode);
	const isDarkMode = currentThemeMode === 'dark' ? true : false;

	useEffect(() => {
		setCurrentThemeMode(currentTheme.palette.mode);
	}, [currentTheme]);

	return { currentThemeMode, isDarkMode };
};

export const CountryCount = React.memo(({ cardData, countries = [] }) => {
	const [countriesList, setCountriesList] = useState([]);
	const [countryNameList, setCountryNameList] = useState([]);

	useEffect(() => {
		if (countries && countries.length) {
			setCountriesList(countries);
		} else if (cardData) {
			setCountriesList(
				Boolean(cardData.country) && Array.isArray(cardData.country)
					? cardData.country.filter(
						(country) =>
							country && (country.length === 2 || country.length === 3) && import.meta.env.REACT_APP_AVAILABLE_COUNTRIES.indexOf(country) >= 0,
					)
					: [],
			);
			setCountryNameList(
				Boolean(cardData.country) && Array.isArray(cardData.country)
					? cardData.country.filter(
						(country) =>
							country && (country.length === 2 || country.length === 3) && import.meta.env.REACT_APP_AVAILABLE_COUNTRIES.indexOf(country) >= 0,
					).map((country) => countryCodeLookup.byIso(country).country)
					: [],
			);
		}
	}, []);

	const { isDarkMode } = useThemeMode();

	const preventClick = (event) => {
		event.stopPropagation();
	};

	if (countriesList.length === 0) {
		return <></>;
	}

	if (countriesList.length < 4) {
		// to avoid re-rendering
		return (
			<Box className={'flex'} onClick={preventClick}>
				<CountryButton countriesList={countriesList} />
			</Box>
		);
	}

	return (
		<StyledTooltip
			arrow
			title={
				<Box onClick={preventClick}>
					<Box className={`flex items-center py-8 space-x-5 cursor-pointer px-14 ${isDarkMode ? 'hover:bg-grey-800' : 'hover:bg-grey-100'}`}>
						<CountryIcon width="16" height="18" stroke={isDarkMode ? "#FFFFFF" : "#3E3E66"} />
						<Typography className='text-12 font-500'>
							Active in
						</Typography>
					</Box>
					{countriesList.map((country, index) => (
						<Box
							key={`${country}`}
							className={`flex items-center py-8 space-x-3 cursor-pointer px-14 ${isDarkMode ? 'hover:bg-grey-800' : 'hover:bg-grey-100'}`}
						>
							<ReactCountryFlag
								countryCode={country}
								aria-label={country.toUpperCase()}
								title={country.toUpperCase()}
								svg
								style={{
									width: '16px',
									height: '16px',
									marginRight: '5px',
								}}
							/>
							<Typography variant="caption" color="text.text_dark" className="font-medium text-12">
								{countryNameList[index]}
							</Typography>
						</Box>
					))}
				</Box>
			}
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
			<Box className={'flex'} onClick={preventClick}>
				<CountryButton countriesList={countriesList} />
			</Box>
		</StyledTooltip>
	);
});

export const SocialButton = ({ technologies = [] }) => {
	const StyledSocialLinks = styled('div')(({ theme }) => ({
		height: 24,
		padding: 4,
		border: '1px solid #E8E8E8',
		'& .links-count': {
			color: theme.palette.text.primary,
		},
		'& svg.down-chew': {
			marginTop: 5,
		},
		'& svg path': {
			stroke: theme.palette.text.primary,
		},
		'& span': {
			whiteSpace: 'nowrap',
			overflow: 'hidden',
			textOverflow: 'ellipsis',
		},
		'&.no-tech': {
			color: theme.palette.text.disabled,
			'& svg path': {
				stroke: theme.palette.text.disabled,
			},
		},
		'&:not(.no-tech):hover': {
			borderColor: '#DDD !important',
			boxShadow: '0px 4px 5px 0px rgba(10, 19, 53, 0.08)',
		},
		'& > div': {
			margin: '0 auto',
		},
	}));

	const technologiesLength = technologies.length;
	const technologyCls = technologiesLength === 0 ? 'no-tech' : '';
	const drawTechnologies = technologies.slice(0, 3);

	return (
		<StyledSocialLinks className={`flex items-center space-x-4 overflow-hidden cursor-pointer rounded-4 mr-3 ${technologyCls}`}>
			{technologiesLength === 0 && (
				<Box className="flex space-x-4">
					<Box className="flex items-center justify-center w-16 h-16 mt-2 country-icon">
						<SocialLinkIcon />
					</Box>
					<Box>
						<Typography className="font-medium text-12">
							<nobr>No technologies</nobr>
						</Typography>
					</Box>
				</Box>
			)}
			{technologiesLength === 1 && (
				<Box className="flex items-center justify-center flex-1 h-24 min-w-0 space-x-4 font-medium text-white links-count text-12">
					<img className="w-16 h-16" src={`/assets/afterlib/images/tech-icons/${technologies[0]?.slug}.png`} alt={technologies[0].slug} />
					<span className="font-medium text-12">{technologies[0].label}</span>
				</Box>
			)}
			{technologiesLength > 1 && (
				<Box className="flex items-center justify-center h-24 space-x-4 font-medium country-count text-12">
					{drawTechnologies.map((website, index) => (
						<img
							key={index}
							className="w-16 h-16"
							src={`/assets/afterlib/images/tech-icons/${website.slug}.png`}
							alt={website.slug}
							title={website.label}
						/>
					))}
					{technologiesLength > 3 && (
						<Typography className="flex font-medium text-12">
							+{technologiesLength - 3}
							<DownChewIcon style={{ marginTop: 7, marginLeft: 3 }} />
						</Typography>
					)}
				</Box>
			)}
		</StyledSocialLinks>
	);
};

export const SocialLinksCount = React.memo(({ cardData }) => {
	const [technologies, setTechnologies] = useState([]);

	useEffect(() => {
		if (cardData.technologySlugs != null) {
			setTechnologies(websiteList.filter((tech) => cardData.technologySlugs.includes(tech.slug)));
		}
	}, []);

	const { isDarkMode } = useThemeMode();

	const preventClick = (event) => {
		event.stopPropagation();
	};

	if (technologies.length < 4) {
		return (
			<Box className="flex min-w-0" onClick={preventClick}>
				<SocialButton technologies={technologies} />
			</Box>
		);
	}

	return (
		<StyledTooltip
			arrow
			title={
				<Box onClick={preventClick}>
					{technologies.map((website) => (
						<Box
							key={`${website.slug}`}
							className={`flex items-center py-8 space-x-10 cursor-pointer px-14 ${isDarkMode ? 'hover:bg-grey-800' : 'hover:bg-grey-100'}`}
						>
							<img className="w-16 h-16" src={`/assets/afterlib/images/tech-icons/${website.slug}.png`} alt={website.slug} />
							<Typography className="font-medium text-12">{website.label}</Typography>
						</Box>
					))}
				</Box>
			}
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
			<Box className="flex min-w-0" onClick={preventClick}>
				<SocialButton technologies={technologies} />
			</Box>
		</StyledTooltip>
	);
});

export const ProgressChart = React.memo(({ cardData, index, tourClassName, showType, title, showField, type, fullView }) => {
	const [anchorEl, setAnchorEl] = useState(null);
	const [chartData, setChartData] = useState([]);
	const { page } = useSelector(selectAdsFilters);
	const open = Boolean(anchorEl);

	const StyledBox = React.useMemo(
		() =>
			styled(Box)(({ theme }) => ({
				borderRadius: '4px',
				marginLeft: 10,
				padding: 4,
				cursor: 'pointer',
				'&.grow-icon.show-outer:hover': {
					borderColor: '#DDD !important',
					boxShadow: '0px 4px 5px 0px rgba(10, 19, 53, 0.08)',
				},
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
					height: '16px',
					'& svg': {
						marginTop: 3,
					},
					'& .down-chew': {
						marginTop: 5,
						marginLeft: 5,
						'& path': {
							stroke: '#15B725',
						},
					},
				},
				'&.grow-icon.decrease': {
					background: theme.palette.background.bg_history_dec,
					color: '#D12626',
					'& svg': {
						marginTop: 3,
					},
					'& .down-chew': {
						marginTop: 5,
						marginLeft: 5,
						'& path': {
							stroke: '#D12626',
						},
					},
				},
			})),
		[],
	);

	const handlePopoverClose = () => {
		setAnchorEl(null);
	};

	const value = parseInt(cardData[showField]);
	if (isNaN(value) || (value === 0 && !(page === 1 && index === 0))) {
		return <></>;
	}
	let showPercentage = makeKiroText(cardData[showField], 1);
	const formattedShowPercentage = numberFormatter(showPercentage);

	return (
		<Box className={`flex items-center space-x-4 ${tourClassName} inline-block`}>
			{value === 0 && <Box sx={{ width: 45, height: 23 }}></Box>}
			{value !== 0 && (
				<StyledBox className={`flex items-center space-x-4 grow-icon show-${showType} ` + (value > 0 ? 'increase' : 'decrease')}>
					<Typography className="flex px-3 br-4">
						{showType === 'outer' && value > 0 && <GrowUpIcon />}
						{showType === 'outer' && value < 0 && <GrowDownIcon />}
						<span className="ml-5 font-medium text-10">{value > 0 ? `+${formattedShowPercentage}` : formattedShowPercentage}%</span>
						<DownChewIcon className="down-chew" />
					</Typography>
				</StyledBox>
			)}
			<Popover
				id="mouse-over-popover"
				open={open}
				anchorEl={anchorEl}
				anchorOrigin={{
					vertical: 'bottom',
					horizontal: 'center',
				}}
				transformOrigin={{
					vertical: 'top',
					horizontal: 'center',
				}}
				onClose={handlePopoverClose}
				className={'ads-summary-popover ' + (fullView ? 'over-modal' : '')}
				PaperProps={{
					style: {
						maxHeight: '100%',
						maxWidth: '500px',
						minWidth: '500px',
						overflow: 'auto',
						padding: '12px',
					},
				}}
			>
				<Box className="flex items-center justify-between mx-12 mt-12 mb-4">
					<Typography className="mb-10 font-bold text-14">{title}</Typography>
				</Box>
				<Box className="flex items-center justify-center">
					<div className="px-4" style={{ width: 460, height: 250 }}>
						{chartData && chartData.data && chartData.data.length >= 1 && (
							<ChartJSAreaChart
								data={chartData.data}
								xField="movedAt"
								xFieldType="date"
								yField="duplicates"
								width={440}
								height={230}
								type={type}
							/>
						)}
					</div>
				</Box>
			</Popover>
		</Box>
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
							<CommentIcon />
							<Typography className='pl-4 text-12 font-500'>
								Active Ads
							</Typography>
						</Box>
						<Box className="flex font-medium active-count text-12 pl-2 pt-2">
							{makeKiroText(cardData.duplicates, 1)}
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
					<StyledValue className={`rounded-8 cursor-pointer`}>
						<Box className="flex items-center w-full active-icon">
							<AudienceReachIcon width='16' height='16' stroke={isDarkMode() && "#FFFFFF"} />
							<Typography className='pl-4 text-12 font-500'>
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
						<Box className="flex items-center font-medium active-count text-12 pt-4">
							{makeKiroText(cardData.audienceReach, 1)}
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
							<AudienceReachSpendIcon stroke={isDarkMode() && "#FFFFFF"} />
							<Typography className='pl-4 text-12 font-500'>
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
						<Box className="flex items-center pt-4 font-medium active-count text-12">
							${formatNumberFixed(cardData.adSpendMin, 2)} - ${formatNumberFixed(cardData.adSpendMax, 2)}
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

export const AdCardContentFooter = React.memo(
	({ 
		index, 
		cardData, 
		fullView, 
		popoverView, 
		isSharable, 
		partnerLink, 
		updateCardData, 
		onOpenPageModal, 
		showPageDetails = true, 
		showMedia = true, 
		showCreationDate = true, 
		showCopywrite = true
	}) => {
		const [currentCard, setCurrentCard] = useState(0);
		const [body, setBody] = useState(cardData?.body);

		useEffect(() => {
			if (cardData.cards && cardData.cards.length > 0 && cardData.cards.length > currentCard && cardData.cards[currentCard].body.trim() !== '')
				setBody(cardData.cards[currentCard].body);
			else setBody(cardData.body);
		}, [currentCard, cardData.id]);

		return (
			<>
				<CardContent className="p-0">
					<AdCardContent
						index={index}
						body={body}
						cardData={cardData}
						currentCard={currentCard}
						setCurrentCard={setCurrentCard}
						fullView={fullView}
						popoverView={popoverView}
						isSharable={isSharable}
						partnerLink={partnerLink}
						updateCardData={updateCardData}
						onOpenPageModal={onOpenPageModal}
						showPageDetails={showPageDetails}
						showMedia={showMedia}
						showCreationDate={showCreationDate}
						showCopywrite={showCopywrite}
					/>
				</CardContent>
				{/* <CardActions className="p-8">
					<AdCardFooter cardData={cardData} currentCard={currentCard} fullView={fullView} />
				</CardActions> */}
			</>
		);
	},
);

const DateComponent = ({ cardData }) => {
	const [showDate, setShowDate] = useState(false);

	return (
		<Box className="flex items-center mt-8 mb-4 space-x-6">
			{!showDate ? (
				<Typography variant="body2" className="font-medium text-12" color="text.primary">
					{getTimeAgo(cardData.date)} • Seen {getTimeAgo(cardData.lastUpdatedAt)}
				</Typography>
			) : (
				<Typography variant="body2" className="font-medium text-12" color="text.primary">
					Created {moment(cardData.date).format('MMM DD, YYYY')} • Seen {moment(cardData.lastUpdatedAt).format('MMM DD, YYYY')}
				</Typography>
			)}

			<Typography
				variant="body1"
				className="font-medium underline cursor-pointer text-10"
				color="text.primary"
				onClick={(event) => {
					event.stopPropagation();
					setShowDate(!showDate);
				}}
			>
				{showDate ? 'Hide dates' : 'Show dates'}
			</Typography>
		</Box>
	);
};

export const AdCardContent = React.memo(
	({ 
		index, 
		cardData, 
		currentCard, 
		setCurrentCard, 
		body, 
		isSharable, 
		fullView, 
		partnerLink, 
		updateCardData, 
		onOpenPageModal,
		showPageDetails, 
		showMedia, 
		showCreationDate, 
		showCopywrite
	}) => {
		const [anchorEl, setAnchorEl] = useState(null);
		const [openLimitDialog, setOpenLimitDialog] = useState(false);
		const adCardRef = useRef(null);
		const theme = useTheme();
		const [linkTooltip, setLinkTooltip] = useState(null);
		const [hidePageApi, { isLoading: isLoadingHidePage, isSuccess: isSuccessHidePage }] = useHidePageApiMutation();

		let isTeamMember = false;
		const userProps = useSelector(selectUserProps);
		if (userProps) {
			isTeamMember = userProps.isTeamMember;
		}

		const handlePopoverOpen = (event) => {
			event.stopPropagation();
			setAnchorEl(event.currentTarget);
		};

		const handlePopoverClose = () => {
			setAnchorEl(null);
		};

		const preventDefaultClick = (event) => {
			event.stopPropagation();
			return true;
		};

		const handleCloseDialog = () => {
			setOpenLimitDialog(false);
		};

		const handlePagesPage = async (e) => {
			onOpenPageModal && onOpenPageModal();
			setAnchorEl(null);
		};

		const open = Boolean(anchorEl);

		let pageImage = cardData.media.find((img) => img.type === 'PA_PP');

		if (!pageImage || !Boolean(pageImage.url)) {
			pageImage = {
				url: '/assets/afterlib/images/ads_images/page-default.png',
			};
		} else {
			pageImage = {
				url: `${import.meta.env.REACT_APP_CDN_URL}/${pageImage.url}`,
			};
		}

		useEffect(() => {
			if (isSuccessHidePage) {
				updateCardData({ ...cardData, isHiddenPage: !cardData.isHiddenPage });
			}
		}, [isSuccessHidePage]);

		const StyledPopover = React.useMemo(
			() =>
				styled(Popover)(({ theme }) => ({
					zIndex: 1500,
					'& .MuiPopover-root': {
						width: 'fit-content',
					},
					'& .MuiPaper-root': {
						padding: '10px',
						minWidth: '250px',
						maxWidth: '250px',
					},
					'& .caption': {
						color: '#AAA',
					},
					'& .menu-item-hover': {
						marginLeft: -8,
						marginRight: -8,
						paddingLeft: 8,
						paddingRight: 8,
						textDecoration: 'none !important',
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
				})),
			[],
		);

		const StyledPageDetailBox = React.useMemo(
			() =>
				styled(Box)(({ theme }) => ({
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
				})),
			[],
		);

		const StyledBox = React.useMemo(
			() =>
				styled(Box)(({ theme }) => ({
					border: `1px solid ${theme.palette.text.primary_5}`,
				})),
			[],
		);

		const StyledMediaBox = React.useMemo(
			() =>
				styled(Box)(({ theme }) => ({
					borderTop: `1px solid ${theme.palette.text.primary_5}`,
					borderBottom: `1px solid ${theme.palette.text.primary_5}`,
				})),
			[],
		);

		const StyledButton = React.useMemo(
			() =>
				styled(Button)(({ theme }) => ({
					color: theme.palette.text.priamry,
					background: theme.palette.text.primary_5,
					'&:hover': {
						boxShadow: 'none',
					},
				})),
			[],
		);

		const StlyedFacebookIcon = React.useMemo(
			() =>
				styled(FacebookRoundedIcon)(({ theme }) => ({
					color: '#1877F2 !important',
					fontSize: '14px',
					marginTop: '-3px',
					marginLeft: '3px',
				})),
			[],
		);

		const tourClassName = index === 0 ? 'fifth-step' : '';
		const tourClassNameSixth = index === 0 ? 'sixth-step' : '';

		return (
			<Box ref={adCardRef} onContextMenu={(event) => {
				event.stopPropagation(); // Prevent the event from reaching the StyledCard
			}}>
				{/* Ad's about area */}
				{
					showPageDetails &&
					<>
						<Box className="flex items-center justify-between px-8 pt-8">
							<Box
								className="flex items-center flex-1 space-x-12 rounded-8"
								style={{
									minWidth: 0,
								}}
								sx={{
									'&:hover': {
										backgroundColor: isDarkMode() ? '#232335' : '#F2F2F2'
									},
								}}
								// onMouseEnter={handlePopoverOpen}
								onClick={(e) => handlePopoverOpen(e)}
								onMouseLeave={handlePopoverClose}
							>
								<StyledBox className="w-40 h-40 overflow-hidden rounded-4">
									<img
										src={pageImage.url}
										alt="ad-card"
										onError={(e, val) => {
											e.target.src = '/assets/afterlib/images/meta-images/page-default.png';
										}}
									/>
								</StyledBox>
								<Box className="flex-1 cursor-pointer" style={{ width: 'calc(100% - 62px)' }}>
									<Typography
										variant="subtitle1"
										color="text.secondary"
										className={`text-14 font-medium ${tourClassName} text-left`}
										aria-owns={open ? 'mouse-over-popover' : undefined}
										aria-haspopup="true"
										style={{
											display: 'flex',
											whiteSpace: 'nowrap',
											overflow: 'hidden',
											textOverflow: 'ellipsis',
											visibility: cardData.pageName ? 'visible' : 'hidden',
											lineHeight: '20px',
										}}
									>
										{cardData.pageName ? cardData.pageName : 'Empty'}
										<Link
											href={
												'https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=ALL&view_all_page_id=' +
												cardData.pageId +
												'&search_type=page&media_type=all'
											}
											target="_blank"
											style={{ borderBottom: 0 }}
										>
											<StlyedFacebookIcon></StlyedFacebookIcon>
										</Link>
									</Typography>
									<StyledPageDetailBox
										className={'flex gap-6 ' + tourClassName + (open ? ' highlight' : '')}
										aria-owns={open ? 'mouse-over-popover' : undefined}
										aria-haspopup="true"
										style={{ marginLeft: -2 }}
									>
										<Typography variant="caption" color="text.secondary" className={`text-10 font-medium text-left flex cursor-pointer  items-center`}>
											<Box className="mr-3">
												<UniqueAdsIconClear stroke={theme.palette.text.primary_30} />
											</Box>
											<Typography color="text.primary_30" className="font-medium text-10">
												{makeKiroText(cardData.adsAmount, 1)}{cardData.detailsEstimated && '+'}
											</Typography>
										</Typography>
										<Typography variant="caption" color="text.secondary" className={`text-10 font-medium text-left flex cursor-pointer  items-center`}>
											<Box className="mr-3">
												<DuplicationIcon size="10" stroke={theme.palette.text.primary_30} />
											</Box>
											<Typography color="text.primary_30" className="font-medium text-10">
												{makeKiroText(cardData.adsTotalDuplicates, 1)}{cardData.detailsEstimated && '+'}
											</Typography>
										</Typography>
										<Typography variant="caption" color="text.secondary" className={`text-10 font-medium text-left flex cursor-pointer items-center`}>
											<Box className="mr-3">
												<AverageIcon size="10" stroke={theme.palette.text.primary_30} />
											</Box>
											<Typography color="text.primary_30" className="font-medium text-10">
												{makeKiroText(cardData.averageDuplicates, 1)}
											</Typography>
										</Typography>
										{cardData.pageAudienceReach != null && (
											<Typography variant="caption" color="text.secondary" className={`text-10 font-medium text-left flex cursor-pointer items-center`}>
												<Box className="mr-3">
													<AudienceReachIconSmall stroke={theme.palette.text.primary_30} />
												</Box>
												<Typography color="text.primary_30" className="font-medium text-10">
													{makeKiroText(cardData.pageAudienceReach, 1)}
												</Typography>
											</Typography>
										)}
									</StyledPageDetailBox>
									<StyledPopover
										id="mouse-over-popover"
										open={open}
										anchorEl={anchorEl}
										anchorOrigin={{
											vertical: 'bottom',
											horizontal: 'center',
										}}
										transformOrigin={{
											horizontal: 'center',
											vertical: -5,
										}}
										onClick={preventDefaultClick}
										onClose={handlePopoverClose}
										className={'ads-summary-popover ' + (fullView ? 'over-modal' : '')}
										PaperProps={{
											style: {
												maxHeight: '100%',
												width: 'fit-content',
												overflow: 'hidden',
												padding: '0px',
											},
										}}
									>
										<Box
											className="flex items-center px-12 py-8"
											sx={{
												background: '#F5F5F5', justifyContent: 'space-between',
												borderTopRightRadius: '8px',
												borderTopLeftRadius: '8px',
											}}
										>
											<Typography color="#999999" className="text-12 font-400">
												Page ID {cardData.pageId}
											</Typography>
											<StyledTooltip title={linkTooltip} placement="top" arrow onClose={() => setLinkTooltip(null)}>
												<Box className='flex items-center cursor-pointer'>
													<LinkIcon size={10} stroke={theme.palette.background.bg_color} />
													<Typography
														className="text-10 font-500 pl-4"
														sx={{ color: theme.palette.background.bg_color }}
													>
														Copy link
													</Typography>
												</Box>
											</StyledTooltip>
										</Box>
										<Divider />
										<Box color={isDarkMode() ? "#FFFFFF" : theme.palette.background.bg_color}>
											<Box className="flex items-center justify-between w-full p-8 cursor-pointer menu-item-hover hide-item">
												<Box className="flex items-center justify-start">
													<SquareBoxIcon stroke={isDarkMode() ? "#FFFFFF" : "#3E3E66"} />
													<Typography className="text-14 font-medium pl-6">
														Save to collection
													</Typography>
												</Box>
												<ArrowForwardIcon width={6} height={9} stroke={isDarkMode() ? "#FFFFFF" : "#3E3E66"} />
											</Box>
											<Box className="flex items-center justify-between w-full p-8 cursor-pointer menu-item-hover hide-item">
												<Box className="flex items-center justify-start">
													<BellIcon stroke={isDarkMode() ? "#FFFFFF" : "#3E3E66"} />
													<Typography className="text-14 font-medium pl-6">
														Receive updates
													</Typography>
												</Box>
											</Box>
											<Box className="flex items-center justify-between w-full p-8 cursor-pointer menu-item-hover hide-item">
												<Box className="flex items-center justify-start">
													<CollectionCardEmptyMessageIcon width='15' height='15' stroke={isDarkMode() ? "#FFFFFF" : "#3E3E66"} />
													<Typography className="text-14 font-medium pl-6">
														Leave a comment
													</Typography>
												</Box>
											</Box>
										</Box>
										<Divider />
										<Box color={isDarkMode() ? "#FFFFFF" : theme.palette.background.bg_color}>
											<Box className="flex items-center justify-between w-full p-8 cursor-pointer menu-item-hover hide-item">
												<Box className="flex items-center justify-start">
													<AdDetailIcon stroke={isDarkMode() ? "#FFFFFF" : "#3E3E66"} />
													<Typography className="text-14 font-medium pl-6">
														Page details
													</Typography>
												</Box>
												<PlusIcon stroke={isDarkMode() ? "#FFFFFF" : '#999999'} />
											</Box>
										</Box>
										<Divider />
										<Box color={isDarkMode() ? "#FFFFFF" : theme.palette.background.bg_color}>
											<Box className="flex items-center justify-between w-full p-8 cursor-pointer menu-item-hover hide-item">
												<Box className="flex items-center justify-start">
													<FacebookRoundedIcon sx={{
														color: '#1877F2 !important',
														fontSize: '18px',
													}} />
													<Typography className="text-14 font-medium pl-6">
														Check Facebook Ads Library
													</Typography>
												</Box>
												<OuterSiteLinkIcon stroke={isDarkMode() ? "#FFFFFF" : '#999999'} />
											</Box>
										</Box>
										<Divider />
										<Box className="p-8" color={isDarkMode() ? "#FFFFFF" : theme.palette.background.bg_color}>
											<Box className="flex items-center pb-4">
												<img
													src={pageImage.url}
													alt="ad-card"
													onError={(e, val) => {
														e.target.src = '/assets/afterlib/images/meta-images/page-default.png';
													}}
													style={{
														maxWidth: '20px',
														maxHeight: '20px'
													}}
												/>
												<Typography className='pl-6 font-500 text-14'>
													{cardData.pageName ? cardData.pageName : 'Empty'}
												</Typography>
											</Box>
											<Box className="flex items-center pl-2 py-4">
												<Box className="flex items-center justify-center w-16 h-16">
													<UniqueAdsIcon stroke={isDarkMode() ? "#FFFFFF" : theme.palette.background.bg_color} fill={isDarkMode() ? "#FFFFFF" : theme.palette.background.bg_color} />
												</Box>
												<Typography className="ml-8 mr-4 font-medium text-14" style={{ lineHeight: '20px' }}>
													Unqiue ads
												</Typography>
												<Typography className="font-medium text-14 mr-6" style={{ lineHeight: '20px' }}>
													{formatNumberWithSpaces(cardData.adsAmount)}{cardData.detailsEstimated && '+'}
												</Typography>
												<PageDetailIcon stroke={isDarkMode() ? "#FFFFFF" : "#999999"} size={12} />
											</Box>
											<Box className="flex pl-2 py-4">
												<Box className="flex items-center justify-center w-16 h-16">
													<DuplicationIcon stroke={isDarkMode() ? "#FFFFFF" : theme.palette.background.bg_color} />
												</Box>
												<Typography className="ml-8 mr-4 font-medium text-14" style={{ lineHeight: '20px' }}>
													Total ads
												</Typography>
												<Typography className="font-medium text-14" style={{ lineHeight: '20px' }}>
													{formatNumberWithSpaces(cardData.adsTotalDuplicates)}{cardData.detailsEstimated && '+'}
												</Typography>
											</Box>
											<Box className="flex pl-2 py-4">
												<Box className="flex items-center justify-center w-16 h-16">
													<AverageIcon stroke={isDarkMode() ? "#FFFFFF" : theme.palette.background.bg_color} />
												</Box>
												<Typography className="ml-8 mr-4 font-medium text-14" style={{ lineHeight: '20px' }}>
													Average duplicated
												</Typography>
												<Typography className="font-medium text-14" style={{ lineHeight: '20px' }}>
													{formatNumberWithSpaces(cardData.averageDuplicates)}
												</Typography>
											</Box>
											{cardData.pageAudienceReach != null && (
												<Box className="flex items-center pl-2 py-4">
													<Box className="flex items-center justify-center w-16 h-16">
														<AudienceReachIcon stroke={isDarkMode() ? "#FFFFFF" : theme.palette.background.bg_color} />
													</Box>
													<Typography className="ml-8 mr-4 font-medium text-14" style={{ lineHeight: '20px' }}>
														Audience reach
													</Typography>
													<Typography className="font-medium text-14" style={{ lineHeight: '20px' }}>
														{formatNumberWithSpaces(cardData.pageAudienceReach)}
													</Typography>
													<Box className="ml-4">
														<EuropeIconReach />
													</Box>
												</Box>
											)}
											<Box className="flex pl-2 py-4">
												<Box className="flex items-center justify-center w-16 h-16">
													<FacebookIconAds stroke={isDarkMode() ? "#FFFFFF" : theme.palette.background.bg_color} />
												</Box>
												<Typography className="ml-8 mr-4 font-medium text-14" style={{ lineHeight: '20px' }}>
													Facebook followers
												</Typography>
												<Typography className="font-medium text-14" style={{ lineHeight: '20px' }}>
													{formatNumberWithSpaces(cardData.pageLikes)}
												</Typography>
											</Box>
											<Box className="flex pl-2 py-4">
												<Box className="flex items-center justify-center w-16 h-16">
													<InstagramIconAds stroke={isDarkMode() ? "#FFFFFF" : theme.palette.background.bg_color} />
												</Box>
												<Typography className="ml-8 mr-4 font-medium text-14" style={{ lineHeight: '20px' }}>
													Instagram followers
												</Typography>
												<Typography className="font-medium text-14" style={{ lineHeight: '20px' }}>
													{formatNumberWithSpaces(cardData.pageIgFollowers)}
												</Typography>
											</Box>
											<Box className="flex pl-2 py-4">
												<Box className="flex items-center justify-center w-16 h-16">
													<TimePeriodIcon stroke={isDarkMode() ? "#FFFFFF" : theme.palette.background.bg_color} />
												</Box>
												<Typography className="ml-8 mr-4 font-medium text-14" style={{ lineHeight: '20px' }}>
													Page creation date
												</Typography>
												<Typography className="font-medium text-14" style={{ lineHeight: '20px' }}>
													{moment(cardData.date).format('DD.MM.YYYY')}
												</Typography>
											</Box>
										</Box>
										{!isSharable && <Divider style={{ margin: -4 }} />}
										{!isSharable && (
											<Box
												className="flex gap-8 px-12 pt-12 pb-4 cursor-pointer"
												onClick={() => {
													hidePageApi({
														pageId: cardData.pageId,
														hidePage: !cardData.isHiddenPage,
													});
												}}
											>
												<Box className="flex items-center justify-center w-16 h-16 mt-2">
													{cardData.isHiddenPage ? (
														<AdMenuHiddenEyeIcon fill='#999999' />
													) : (
														<AdMenuHiddenEyeIcon fill='#999999' />
													)}
												</Box>
												<Typography className="flex-1 font-medium text-14" color='#999999' >
													{isLoadingHidePage ? 'Hiding...' : cardData.isHiddenPage ? 'Hidden' : 'Hide this meta page'}
												</Typography>
											</Box>
										)}
									</StyledPopover>
								</Box>
							</Box>
							{/* <Box className={`flex items-center ml-12 space-x-8 ${tourClassNameSixth}`}>
								<AdDetailMenu
									index={index}
									cardData={cardData}
									isSharable={isSharable}
									fullView={fullView}
									partnerLink={partnerLink}
									updateCardData={updateCardData}
								/>
							</Box> */}
						</Box>
						<Box
							className="flex items-center justify-center border cursor-pointer py-8 m-8 rounded-8"
							borderColor={isDarkMode() && theme.palette.text.primary}
						>
							<Typography variant="caption" color="text.secondary" className={`text-12 font-500 text-left flex cursor-pointer items-center`}>
								<Box className="mr-6">
									<PageDetailIcon stroke={theme.palette.text.primary} size={12} />
								</Box>
								<Typography color="text.primary" className="text-12 font-500">
									Page details
								</Typography>
							</Typography>
						</Box>
					</>
				}
				{/* Created at */}
				<Box className="px-8">
					{
						showCreationDate &&
						<DateComponent cardData={cardData} />
					}
					{
						showCopywrite &&
						<Box
							className="mb-12 text-left"
							sx={{
								'& .MuiTypography-root': {
									whiteSpace: 'nowrap',
									overflow: 'hidden',
									textOverflow: 'ellipsis',
								},
							}}
						>
							<AdDetailText text={body} adCardRef={adCardRef} />
						</Box>
					}
				</Box>
				{/* Image/Video Section */}
				{
					showMedia &&
					<StyledMediaBox onClick={(event) => event.stopPropagation()}>
						<MediaBox media={cardData.media} cardData={cardData} currentCard={currentCard} setCurrentCard={setCurrentCard} />
					</StyledMediaBox>
				}
				<AdsViewLimitDialog open={openLimitDialog} handleCloseDialog={handleCloseDialog} />
			</Box>
		);
	},
);
export function AdCardFooter({ cardData: props, currentCard }) {
	const transformData = (card) => {
		return {
			body: card.body,
			caption: card.caption,
			title: card.title,
			link_description: card.linkDescription,
			link_url: card.linkUrl,
			card_CTA: card.CTAType,
			card_nr: card.cardNr,

			card_type: card.cardType,
			id: card.id,
			collection_id: card.collectionId,
		};
	};
	const [cardProps, setCardProps] = useState({
		body: '',
		caption: '',
		title: '',
		linkDescription: '',
		linkUrl: '',
		cardCTA: '',
		cardNr: 0,
		cardType: '',
		id: '',
		collectionId: '',
	});

	const preventDefaultClick = (event) => {
		event.stopPropagation();
	};

	useEffect(() => {
		if (props.display_format === 'dco' || props.display_format === 'carousel') {
			const currentCardData = props.cards.find((val) => val.cardNr === currentCard);
			if (currentCardData) {
				const t_currentCardData = transformData(currentCardData);
				setCardProps((prevData) => {
					let mergedData = { ...prevData, ...t_currentCardData };
					if (!Boolean(mergedData.body.trim())) {
						mergedData.body = props.body;
					}
					if (!mergedData.collationId) {
						mergedData.collationId = props.collationId;
					}
					if (!Boolean(mergedData.caption.trim())) {
						mergedData.caption = props.displayUrl;
					}
					return mergedData;
				});
			} else {
				setCardProps((prevData) => ({
					...prevData,
					...{
						body: props.body,
						caption: props.displayUrl,
						title: props.headline,
						linkDescription: props.linkDescription,
						linkUrl: props.offerLink,
						cardCTA: props.CTAType,
						cardNr: 0,
					},
				}));
			}
		} else {
			setCardProps((prevData) => ({
				...prevData,
				...{
					body: props.body,
					caption: props.displayUrl,
					title: props.headline,
					linkDescription: props.linkDescription,
					linkUrl: props.offerLink,
					cardCTA: props.CTAType,
					cardNr: 0,
				},
			}));
		}
	}, [props, currentCard]);

	let ctaType = props.CTAType;
	if (ctaType && ctaType !== '' && ctaType.length > 0) {
		ctaType = ctaType.split('_').join(' ');
		ctaType = ctaType.substr(0, 1).toUpperCase() + ctaType.substr(1).toLowerCase();
	} else {
		ctaType = '';
	}

	return (
		<Box className="flex justify-between w-full overflow-hidden">
			{/* left side */}
			<Box className="flex-1 text-left" style={{ minWidth: 0 }}>
				<Typography
					variant="body2"
					color="text.primary"
					className="text-8"
					style={{
						fontSize: 8,
						whiteSpace: 'nowrap',
						overflow: 'hidden',
						textOverflow: 'ellipsis',
						height: 12,
					}}
				>
					{cardProps.caption?.toUpperCase()}
				</Typography>
				<Typography
					color="text.secondary"
					className="my-2 text-10"
					style={{
						whiteSpace: 'nowrap',
						overflow: 'hidden',
						textOverflow: 'ellipsis',
						height: 15,
					}}
				>
					{cardProps.title}
				</Typography>
				<Typography
					color="text.primary_30"
					className="text-10"
					style={{
						whiteSpace: 'nowrap',
						overflow: 'hidden',
						textOverflow: 'ellipsis',
						height: 15,
					}}
				>
					{cardProps.linkDescription}
				</Typography>
			</Box>
			{isValidURL(cardProps.linkUrl) && ctaType !== '' && (
				<StyledLink
					className="h-20 p-4 ml-10 font-medium text-10 rounded-4"
					target="_blank"
					href={cardProps.linkUrl}
					onClick={preventDefaultClick}
				>
					{ctaType}
				</StyledLink>
			)}
		</Box>
	);
}

export function AudienceReach({ cardData, index, fullView }) {
	const StyledBox = styled(Box)(({ theme }) => ({
		height: 24,
		'& .icon, .count': {
			background: theme.palette.background.bg_5,
		},
		'& .count': {
			color: theme.palette.text.primary,
		},
		'& svg path': {
			stroke: theme.palette.text.primary,
		},
		'& .reach-history': {
			background: 'white',
			height: 16,
			marginLeft: 4,
			borderRadius: 4,
			'& .increase': {
				color: theme.palette.success.main,
				'& svg': {
					margin: '5px 3px',
					'& path': {
						stroke: theme.palette.success.main,
					},
				},
			},
			'& .decrease': {
				color: theme.palette.error.main,
				'& svg': {
					margin: '5px 3px',
					'& path': {
						stroke: theme.palette.error.main,
					},
				},
			},
		},
	}));

	return (
		<StyledTooltip
			title={
				<Typography className="font-medium text-10" style={{ lineHeight: '16px', height: 16 }}>
					Audience reach
				</Typography>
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
			<StyledBox className={`flex items-center space-x-1 rounded-4 overflow-hidden`}>
				<div className="flex items-center justify-center w-24 h-24 icon rounded-s-4">
					<AudienceReachIcon />
				</div>
				<div className="flex items-center justify-center h-24 px-6 font-medium count text-10 rounded-e-4" style={{ minWidth: 24 }}>
					{cardData.audienceReach == null ? 'None' : cardData.audienceReach}
					{cardData.audienceReach != null && (
						<ProgressChart
							cardData={cardData}
							tourClassName=""
							showType="inner"
							type="audienceReach"
							title="Audience reach history"
							showField="movedPercentageAudienceReach"
							fullView={fullView}
						/>
					)}
				</div>
			</StyledBox>
		</StyledTooltip>
	);
}

export const AudienceAge = React.memo(({ cardData }) => {
	if (cardData.audienceAgeFrom == null || cardData.audienceAgeTo == null) return <></>;

	const StyledBox = styled(Box)(({theme}) => ({
		padding: 6,
		border: '1px solid #E8E8E8',
		'& .count': {
			color: theme.palette.text.primary,
		},
		'& svg path': {
			stroke: theme.palette.text.primary,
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
			<StyledBox className={`rounded-8`}>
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
		padding: 6,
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
				color: theme.palette.text.primary,
			},
			'& svg path': {
				stroke: theme.palette.text.primary,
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
			<StyledBox className={`rounded-8 ${genderText}`}>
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
		borderRadius: 8,
		boxShadow: '0px 0.5px 1px 0px rgba(10, 19, 53, 0.08)',
		border: '1px solid #E8E8E8',
		padding: 4,
		'&:hover': {
			border: '1.5px solid #BFBFBF'
		},
	}));

	return (
		<StyledBoxContainer className="p-6">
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
	const theme = useTheme();
	const StyledBoxContainer = styled(Box)(({ theme }) => ({
		padding: 4,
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
