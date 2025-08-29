import React, {useEffect, useState, useRef} from 'react';
import {Box, Button, Divider, Typography, styled, Menu, MenuItem, Tooltip} from '@mui/material';
import {
	StarFilledIcon,
	StarIcon,
	MoreHorizentalIcon,
	RedirectIcon,
	ArrowDownIcon,
	UniqueIcon,
	DuplicationIcon,
	CurrentProgressionIcon,
	HiddenIcon,
	DrawAllIcons,
	DupIcon,
	ArrowForwardIcon,
	DownChewIcon,
	MoreVerticalIcon,
} from 'app/shared-components/svgs';
import websiteList from 'app/shared-components/static/websiteList';
import countriesList from 'app/shared-components/static/countriesList';
import {StyledMenu, StyledMenuItem} from 'app/shared-components/StyleMenuComponents';
import {useFavPageApiMutation, useHidePageApiMutation} from '../api';
import {useDispatch} from 'react-redux';
import {toggleHiddenPages, toggleSavePages} from '../store/pagesSlice';
import {IntegrationInstructions} from '@mui/icons-material';
import {formatNumber, isDarkMode, formatNumberWithSpaces} from 'app/utils/index';
import {useTheme} from '@mui/material/styles';
import ReactCountryFlag from 'react-country-flag';
import StyledLogoContainer from 'app/shared-components/StyledLogoContainer';
import StyledIcon from 'app/shared-components/StyledPrimary30Icon';
import StyledButton from 'app/shared-components/StyledStartIconButton';
import StyledChangeBox from 'app/shared-components/StyledChangeBox';
import {useSnackbar} from 'notistack';
import {PagesOptions} from '../components/PagesOptions';

const StyledBox = styled(Box)(({theme}) => ({
	'& span': {
		color: theme.palette.text.primary,
	},
}));

const StyledDetailButton = styled(Button)(({theme}) => ({
	'&:hover, &:active, &:focus': {
		background: theme.palette.background.bg_5,
	},
}));

const PageStatusBox = ({label, value, Icon = () => {}}) => {
	const theme = useTheme();
	return (
		<Box className="flex items-start mx-10 md:ml-4 mb-14 md:md:0">
			<Box className="flex items-center mr-4 space-x-6">
				<span className="hidden md:block">
					<Icon stroke={theme.palette.text.primary} />
				</span>
				<Typography variant="body1" className="text-10 whitespace-pre md:text-12 font-medium !ml-0 md:!ml-4">
					{label}
				</Typography>
			</Box>
			<Typography variant="body1" className="w-full font-medium text-left text-10 md:text-12" color="text.secondary">
				{formatNumber(value || 0)}
			</Typography>
		</Box>
	);
};

export const PageNameCell = ({pageData = {}, savedPages = [], hiddenPages = [], row, handleClickOnSavedAds, style}) => {
	const {enqueueSnackbar} = useSnackbar();
	const theme = useTheme();
	const {pageName, pageId, media} = row.original;
	const img = media?.find((item) => item.type === 'PA_PP');

	const [anchorEl, setAnchorEl] = useState(null);
	const open = Boolean(anchorEl);
	const [isSelected, setIsSelected] = useState(false);

	const dispatch = useDispatch();
	const isPageSaved = savedPages.includes(pageData.pageId);
	const isPageHidden = hiddenPages.includes(pageData.pageId);

	const [favPageApi, {isLoading: isLoadingFavPage, isSuccess: isSuccessFavPage, data: favPageApiRes, error: favPageApiError}] =
		useFavPageApiMutation();
	const [hidePageApi, {isLoading: isLoadingHidePage, isSuccess: isSuccessHidePage}] = useHidePageApiMutation();

	useEffect(() => {
		if (isSuccessFavPage) {
			dispatch(toggleSavePages(pageData.pageId));
		} else {
			if (favPageApiError && !favPageApiError.success) {
				enqueueSnackbar(favPageApiError.message, {
					variant: 'warning',
				});
			}
		}
	}, [isSuccessFavPage, isLoadingFavPage, favPageApiError, favPageApiRes]);
	useEffect(() => {
		if (isSuccessHidePage) {
			dispatch(toggleHiddenPages(pageData.pageId));
		}
	}, [isSuccessHidePage]);

	const toggleMoreOptionsOpen = (event) => {
		setAnchorEl(event.currentTarget);
		setIsSelected(true);
	};
	const toggleMoreOptionsClose = (event) => {
		event.stopPropagation();
		setAnchorEl(null);
		setIsSelected(false);
	};
	return (
		<Box className="flex items-center space-x-12 min-w-224 " sx={style}>
			<Box className="flex flex-col items-center">
				<Box
					className={`flex items-center justify-center w-32 h-32 mt-2 cursor-pointer ${isSelected && 'border-[1.5px] #BFBFBF'}`}
					style={{borderRadius: '20%'}}
					onClick={toggleMoreOptionsOpen}
				>
					<MoreVerticalIcon />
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
					>
						<PagesOptions pageData={pageData} savedPages={savedPages} hiddenPages={hiddenPages} />
					</StyledMenu>
				</Box>
			</Box>
			<StyledLogoContainer className="overflow-hidden border rounded-4">
				<img
					src={`${import.meta.env.REACT_APP_CDN_URL}/${img?.url}`}
					alt={img?.reference_ID}
					onError={(e) => (e.target.src = '/assets/afterlib/images/meta-images/page-default.png')}
					className="w-auto h-full"
				/>
			</StyledLogoContainer>
			<Box className="flex-1 w-144">
				<Typography
					variant="subtitle1"
					color="text.secondary"
					className="font-bold text-12"
					style={{
						whiteSpace: 'nowrap',
						overflow: 'hidden',
						textOverflow: 'ellipsis',
					}}
					title={pageName}
				>
					{pageName}
				</Typography>
				{row.original?.calcInSystemAds ? (
					<Box className="flex items-center space-x-8 cursor-pointer">
						<Typography
							variant="body1"
							color="text.primary"
							className="text-10 whitespace-pre md:text-12 font-medium !ml-0"
							onClick={(e) => {
								e.stopPropagation();
								handleClickOnSavedAds(row.original);
							}}
						>
							See
						</Typography>
						<ArrowForwardIcon />
					</Box>
				) : null}
			</Box>
		</Box>
	);
};

export const WebsitesCell = ({value: technologySlugs, style}) => {
	const theme = useTheme();
	const technologySlugsData = websiteList.filter((website) => technologySlugs && technologySlugs.includes(website.slug));
	const [initialButtonCount, setInitialButtonCount] = useState(5);

	const [anchorEl, setAnchorEl] = useState(null);
	const open = Boolean(anchorEl);

	const handleClick = (event) => {
		setAnchorEl(event.currentTarget);
		event.stopPropagation();
	};

	const handleClose = (event) => {
		setAnchorEl(null);
		event.stopPropagation();
	};

	const visibleTechs = technologySlugsData.slice(0, initialButtonCount);

	const remainingTechs = technologySlugsData.slice(initialButtonCount);

	return (
		<Box className="flex flex-wrap justify-start" sx={style}>
			{visibleTechs.map((tech, key) => (
				<Box
					key={key}
					className="flex items-center justify-between"
					sx={{
						marginBottom: '6px',
						marginRight: '6px',
						height: '24px',
						width: '76px',
						padding: '5px 4px',
						background: theme.palette.background.bg_5,
						borderRadius: '3px',
					}}
				>
					<img
						src={`/assets/afterlib/images/tech-icons/${tech.slug}.png`}
						alt={tech.slug}
						style={{
							width: '10px',
							height: '10px',
						}}
					/>
					<Typography
						sx={{
							overflow: 'hidden',
							textOverflow: 'ellipsis',
							whiteSpace: 'nowrap',
							width: '54px',
							textAlign: 'left',
						}}
						className="text-10 font-500"
						color="text.primary"
						title={tech.label}
					>
						{tech.label}
					</Typography>
				</Box>
			))}
			{remainingTechs.length > 0 && (
				<StyledButton onClick={handleClick} color="primary" variant="contained" className="flex items-center justify-between mb-6 text-10">
					{remainingTechs.length} More <ArrowDownIcon />
				</StyledButton>
			)}
			{remainingTechs.length > 0 && (
				<Menu
					anchorEl={anchorEl}
					open={open}
					onClose={handleClose}
					anchorOrigin={{
						vertical: 'bottom',
						horizontal: 'left',
					}}
				>
					{remainingTechs.map((tech, key) => (
						<MenuItem key={key} onClick={handleClose}>
							<img className="w-16 h-16 mr-2" src={`/assets/afterlib/images/tech-icons/${tech.slug}.png`} alt={tech.slug} title={tech.label} />
							<Typography className="ml-2 text-12">{tech.label}</Typography>
						</MenuItem>
					))}
				</Menu>
			)}
		</Box>
	);
};

export const CountryCell = ({value: countries, style}) => {
	const theme = useTheme();

	const countriesData = countriesList.filter((country) => countries && countries.includes(country.countryCode));
	const initialButtonCount = 5;

	const [anchorEl, setAnchorEl] = useState(null);
	const open = Boolean(anchorEl);

	const handleClick = (event) => {
		setAnchorEl(event.currentTarget);
		event.stopPropagation();
	};

	const handleClose = (event) => {
		setAnchorEl(null);
		event.stopPropagation();
	};

	const visibleCountries = countriesData.slice(0, initialButtonCount);

	const remainingCountries = countriesData.slice(initialButtonCount);

	return (
		<Box className="flex flex-wrap justify-start" sx={style}>
			{visibleCountries.map((country, index) => (
				<Box
					key={index}
					className="flex items-center justify-between"
					sx={{
						marginBottom: '6px',
						marginRight: '6px',
						height: '24px',
						width: '76px',
						padding: '5px 4px',
						background: theme.palette.background.bg_5,
						borderRadius: '3px',
					}}
				>
					<ReactCountryFlag
						countryCode={country.countryCode}
						aria-label={country.countryCode.toUpperCase()}
						title={country.countryCode.toUpperCase()}
						svg
						style={{
							width: '16px',
							height: '16px',
							marginRight: '5px',
						}}
					/>
					<Typography
						sx={{
							overflow: 'hidden',
							textOverflow: 'ellipsis',
							whiteSpace: 'nowrap',
							width: '54px',
							textAlign: 'left',
						}}
						className="text-10 font-500"
						color="text.primary"
						title={country.name}
					>
						{country.name}
					</Typography>
				</Box>
			))}
			{remainingCountries.length > 0 && (
				<StyledButton onClick={handleClick} color="primary" variant="contained" className="flex items-center justify-between mb-6 text-10">
					{remainingCountries.length} More <ArrowDownIcon />
				</StyledButton>
			)}
			{remainingCountries.length > 0 && (
				<Menu
					anchorEl={anchorEl}
					open={open}
					onClose={handleClose}
					anchorOrigin={{
						vertical: 'bottom',
						horizontal: 'left',
					}}
				>
					{remainingCountries.map((country, index) => (
						<MenuItem key={index} onClick={handleClose}>
							<ReactCountryFlag
								countryCode={country.countryCode}
								aria-label={country.countryCode.toUpperCase()}
								title={country.countryCode.toUpperCase()}
								svg
								style={{
									width: '16px',
									height: '16px',
									marginRight: '5px',
								}}
							/>
							<Typography className="ml-2 text-12">{country.name}</Typography>
						</MenuItem>
					))}
				</Menu>
			)}
		</Box>
	);
};

export const PageActionCell = ({pageData = {}, savedPages = [], hiddenPages = []}) => {
	const {enqueueSnackbar} = useSnackbar();
	const dispatch = useDispatch();
	const isPageSaved = savedPages.includes(pageData.pageId);
	const isPageHidden = hiddenPages.includes(pageData.pageId);
	// fav page api
	const [favPageApi, {isLoading: isLoadingFavPage, isSuccess: isSuccessFavPage, data: favPageApiRes, error: favPageApiError}] =
		useFavPageApiMutation();
	// fav page api
	const [hidePageApi, {isLoading: isLoadingHidePage, isSuccess: isSuccessHidePage}] = useHidePageApiMutation();

	useEffect(() => {
		if (isSuccessFavPage) {
			dispatch(toggleSavePages(pageData.pageId));
		} else {
			if (favPageApiError && !favPageApiError.success) {
				enqueueSnackbar(favPageApiError.message, {
					variant: 'warning',
				});
			}
		}
	}, [isSuccessFavPage, isLoadingFavPage, favPageApiError, favPageApiRes]);
	// hide page store states
	useEffect(() => {
		if (isSuccessHidePage) {
			dispatch(toggleHiddenPages(pageData.pageId));
		}
	}, [isSuccessHidePage]);
	return (
		<Box className="flex items-center justify-center w-full space-x-10">
			<Button
				fullWidth
				variant="outlined"
				color="secondary"
				startIcon={isPageSaved ? <StarFilledIcon /> : <StarIcon />}
				disabled={isLoadingFavPage}
				onClick={() =>
					favPageApi({
						pageId: pageData.pageId,
						savePage: !isPageSaved,
					})
				}
			>
				Save
			</Button>
			<Button
				fullWidth
				variant="outlined"
				color="secondary"
				startIcon={isPageHidden ? <HiddenIcon fill="#50CD89" /> : <HiddenIcon />}
				disabled={isLoadingHidePage}
				onClick={() =>
					hidePageApi({
						pageId: pageData.pageId,
						hidePage: !isPageHidden,
					})
				}
			>
				Hide
			</Button>
		</Box>
	);
};

export const ChangesCell = ({value, changeValue, checkDetailsEstimated = false, detailsEstimated = false}) => {
	return (
		<Box className="flex items-center justify-between">
			<Box className="md:ml-4 text-12">
				<nobr>
					{formatNumberWithSpaces(value)}
					{checkDetailsEstimated & detailsEstimated ? '+' : ''}
				</nobr>
			</Box>
			<StyledChangeBox className={`flex items-center space-x-4 grow-icon show-outer md:mr-4 ${changeValue >= 0 ? 'increase' : 'decrease'}`}>
				<Typography className="flex px-3 br-4">
					<span className="ml-5 text-12 font-400">
						{changeValue >= 0 ? `+${formatNumber(changeValue || 0)}%` : `${formatNumber(changeValue || 0)}%`}
					</span>
					<DownChewIcon className="down-chew" />
				</Typography>
			</StyledChangeBox>
		</Box>
	);
};
