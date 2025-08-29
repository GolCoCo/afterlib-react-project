import React, {useEffect, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {useNavigate} from 'react-router-dom';
import {useTheme} from '@mui/material/styles';
import {Box, Button, Divider, Typography, MenuItem, Popover, styled, Switch, useMediaQuery} from '@mui/material';
import {StyledMenu, StyledMenuItem} from 'app/shared-components/StyleMenuComponents';
import {
	ArrowDownIcon,
	ArrowUpIcon,
	BoldTickIcon,
	DownArrowIcon,
	EuropeIcon,
	StarIcon,
	StarFilledIcon,
	UpArrowIcon,
	HiddenEyeIcon,
	HelpIcon,
	ArrowForwardIcon,
	EuropeIconReach,
} from 'app/shared-components/svgs';
import {
	selectAdsFilters,
	setPage,
	setRowsPerPage,
	setSortBy,
	setSortDirection,
	toggleFavouritesOnly,
	toggleHiddenAdsOnly,
	setInfiniteScroll,
	setPageVariety,
} from './store/filterSlice';
import {selectAdsState} from './store/adsSlice';
import {selectIsAdmin} from 'app/store/userSlice';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import {ThemeColor} from './components/Filters/util';
import StyledTooltip from 'app/shared-components/StyledTooltip';
import {css} from 'styled-components';

const pageList = [
	{
		label: '20',
		value: 20,
	},
	{
		label: '40',
		value: 40,
	},
	{
		label: '60',
		value: 60,
	},
];

const sortByList = [
	{
		label: 'Active ads',
		value: 'ad_duplicates',
	},
	{
		label: 'Active ads percentage change',
		value: 'moved_percentage',
	},
	{
		label: 'Reach',
		value: 'audience_reach',
	},
	{
		label: 'Reach percentage change',
		value: 'reach_change_all',
	},
	{
		label: 'Trending',
		value: 'ad_trendFactor',
	},
	{
		label: 'Performance',
		value: 'ad_performance',
	},
	{
		label: 'Creation date',
		value: 'ad_date',
	},
];

const StyledCheckbox = styled(Switch)`
	width: 61px;
	height: 20px;
	padding-top: 0px;
	padding-bottom: 0px;
	&.narrow: {
		margin-left: -4px !important;
	}
	,
	& .MuiButtonBase-root:hover {
		background-color: transparent;
	}
	,
	& .MuiButtonBase-root {
		padding: 0px;
		padding-left: 10px;
		top: -2px;
	}
	& .MuiSwitch-thumb {
		width: 14px;
		height: 14px;
		transform: translate(5px, 5px);
		border: none;
		background-repeat: no-repeat;
		background-position: center;
		background-size: contain;
		background-image: none;
		box-shadow: none;
	}
	& .MuiSwitch-track {
		border-radius: 30px;
		opacity: 0.2;
	}
	& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track {
		opacity: 1;
		background-color: #50cd89;
	}
	& .MuiSwitch-switchBase.Mui-checked {
		transform: translateX(16px);
	}
	& .MuiSwitch-switchBase.Mui-checked .MuiSwitch-thumb {
		background-color: #fff;
		box-shadow: 0px 3px 8px rgba(0, 0, 0, 0.15), 0px 3px 1px rgba(0, 0, 0, 0.06) !important;
		${(props) =>
			props.is_success === 'true'
				? css`
						background-image: url('/assets/icons/tick-success.svg');
				  `
				: css`
						background-image: url('/assets/icons/tick.svg');
				  `};
	}
`;

const StyledPopover = styled(Popover)(({theme}) => ({
	zIndex: 1500,
	'& .MuiPopover-root': {
		width: 'fit-content',
	},
	'& .MuiPaper-root': {
		padding: '4px',
		minWidth: '290px',
		maxWidth: '290px',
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

export default function AdStatusBar() {
	const dispatch = useDispatch();
	// const navigate = useNavigate();
	const theme = useTheme();
	const {adsData, showEuropeFilter} = useSelector(selectAdsState);
	const isAdmin = useSelector(selectIsAdmin);
	const {sortDirection, sortBy, infiniteScroll, favoritesOnly, hiddenAdsOnly, rowsPerPage, pageVariety} = useSelector(selectAdsFilters);

	// page size states and handlers
	const [anchorEl, setAnchorEl] = useState(null);
	const [pageSize, setPageSize] = useState(pageList[0]);
	// favorite only (recently added sort field)
	const recentlyAddedSortField = 'recent_favorite';
	const [oldSort, setOldSort] = useState([]);
	// page variety
	const [switchPageVariety, setSwitchPageVariety] = useState(pageVariety);
	const [openPageVarietyTooltip, setOpenPageVarietyTooltip] = useState(false);

	const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

	const handleClick = (event) => {
		setAnchorEl(event.currentTarget);
	};

	const handleClose = () => {
		setAnchorEl(null);
	};
	useEffect(() => {
		const selectedPageObject = pageList.filter((pageObj) => pageObj.value === rowsPerPage)[0];
		setPageSize(selectedPageObject || pageList[0]);
	}, [rowsPerPage]);

	// sort by states
	const [sortByanchorEl, setSortByAnchorEl] = useState(null);

	const handleSortByClick = (event) => {
		setSortByAnchorEl(event.currentTarget);
	};
	const handleSortByClose = () => {
		setSortByAnchorEl(null);
	};

	const handlePageVarietyChange = (evt) => {
		setSwitchPageVariety(evt.target.checked);
		dispatch(setPageVariety(evt.target.checked));
	};

	// page size open flag
	const open = Boolean(anchorEl);
	const id = open ? 'simple-popover' : undefined;
	// sort by open flag
	const sortByOpen = Boolean(sortByanchorEl);
	const sortById = sortByOpen ? 'simple-popover' : undefined;

	const StyledButton = styled(Button)(({theme}) => ({
		'&.primary-30': {
			color: theme.palette.text.primary_30,
		},
		'&.primary': {
			color: theme.palette.text.primary,
		},
		height: 20,
		minHeight: 20,
		maxHeight: 20,
		'& path': {
			stroke: theme.palette.text.primary_30,
		},
		'&.primary path': {
			stroke: theme.palette.text.primary,
		},
		'&:focus': {
			boxShadow: 'none',
		},
		'&:hover': {
			boxShadow: 'none',
			background: 'none',
		},
		'&.hoverable:hover': {
			color: theme.palette.text.primary,
			textDecoration: 'underline',
			'& path': {
				stroke: theme.palette.text.primary,
			},
		},
	}));

	const StyledOrderButton = styled(Button)(({theme}) => ({
		fontSize: 12,
		fontWeight: 500,
		height: 28,
		color: theme.palette.text.primary,
		background: theme.palette.background.bg_5,
		'&.selected': {
			color: theme.palette.text.primary_0,
			background: theme.palette.text.primary,
		},
	}));

	const onClickFavorite = () => {
		setOldSort({sortBy: sortBy, sortDirection: sortDirection});
		dispatch(toggleFavouritesOnly());
		dispatch(setSortBy(recentlyAddedSortField));
		dispatch(setSortDirection('desc'));
	};

	const backToLibrary = () => {
		if (favoritesOnly) {
			dispatch(toggleFavouritesOnly());
			dispatch(setSortBy(oldSort.sortBy));
			dispatch(setSortDirection(oldSort.sortDirection));
		} else if (hiddenAdsOnly) {
			dispatch(toggleHiddenAdsOnly());
		}
	};

	const onClickOrder = (direction) => {
		dispatch(setSortDirection(direction));
		handleSortByClose();
	};

	let showSortByList = sortByList;
	if (favoritesOnly) {
		showSortByList = [
			{
				label: 'Recently Added',
				value: recentlyAddedSortField,
			},
		].concat(sortByList);
	}

	const breadCrumbsFav = [
		{
			id: 1,
			name: 'Ads Library',
			path: '/ads',
			type: 'redirect',
			onClick: () => {
				console.log('redirect hello');
			},
			isCurrentPage: false,
		},
		{
			id: 2,
			name: 'Favorites',
			path: '/ads',
			type: 'onClick',
			onClick: () => {
				console.log('current hello');
			},
			isCurrentPage: true,
			favorites: true,
		},
	];
	const breadCrumbsHid = [
		{
			id: 1,
			name: 'Ads Library',
			path: '/ads',
			type: 'redirect',
			onClick: () => {},
			isCurrentPage: false,
		},
		{
			id: 2,
			name: 'Hidden ads',
			path: '/ads',
			type: 'onClick',
			onClick: () => {
				console.log('current hello');
			},
			isCurrentPage: true,
			hidden: true,
		},
	];

	const handleBreadCrumbClick = ({type, path, onClick, isCurrentPage}) => {
		if (isCurrentPage) {
			return;
		}
		if (type === 'redirect') {
			backToLibrary();
			// navigate(path);
			return;
		}
		if (type === 'onClick') {
			onClick();
			return;
		}
	};

	return (
		<Box>
			{favoritesOnly && (
				<Box className="flex items-center pb-16">
					{breadCrumbsFav.map((bc, i) => (
						<Box className="flex items-center space-x-8" key={i}>
							<Typography
								className={`${i !== 0 && 'ml-12'} font-500 text-12 ${breadCrumbsFav.length === i + 1 && 'opacity-80'} ${
									!bc.isCurrentPage && 'cursor-pointer'
								}`}
								color="text.primary"
								onClick={() => handleBreadCrumbClick(bc)}
							>
								{bc.name}
							</Typography>
							{i + 2 <= breadCrumbsFav.length && <ArrowForwardIcon />}
						</Box>
					))}
				</Box>
			)}
			{hiddenAdsOnly && (
				<Box className="flex items-center pb-16">
					{breadCrumbsHid.map((bc, i) => (
						<Box className="flex items-center space-x-8" key={i}>
							<Typography
								className={`ml-12 font-500 text-12 ${breadCrumbsHid.length === i + 1 && 'opacity-80'} ${!bc.isCurrentPage && 'cursor-pointer'}`}
								color="text.primary"
								onClick={() => handleBreadCrumbClick(bc)}
							>
								{bc.name}
							</Typography>
							{i + 2 <= breadCrumbsHid.length && <ArrowForwardIcon />}
						</Box>
					))}
				</Box>
			)}
			<Box className="flex items-center justify-between pb-16">
				{/* Left side of bar */}

				<Box className="flex" sx={{width: '100%'}}>
					<Box className="flex items-center flex-1 space-x-10 md:flex-row md:space-y-0 md:items-center md:space-x-16">
						{/* <Typography
            color="text.primary_30"
            variant="body2"
            className="text-12"
          >
            {isAdmin && favoritesOnly &&
              <span>
                You have {numberToCommaSeparated(adsData?.filteredAdsCount, " ")} favorite ads
              </span>
            }
            {isAdmin && hiddenAdsOnly &&
              <span>
                You have {numberToCommaSeparated(adsData?.filteredAdsCount, " ")} hidden ads
              </span>
            }
            {isAdmin && !favoritesOnly && !hiddenAdsOnly &&
              <span>
                {numberToCommaSeparated(adsData?.filteredAdsCount, " ")} ads found
              </span>
            }
          </Typography> */}
						{/* page size menu */}
						{!hiddenAdsOnly && (
							<>
								<Typography
									color="text.primary"
									variant="body2"
									className="flex items-center space-x-4 font-medium cursor-pointer text-12 hover:underline underline-offset-2"
									onClick={handleClick}
								>
									{infiniteScroll ? <span>Infinite Scrolling</span> : <span>{pageSize?.label} per page</span>}
									{open ? <ArrowUpIcon stroke={ThemeColor('primary')} /> : <ArrowDownIcon stroke={ThemeColor('primary')} />}
								</Typography>
								<StyledMenu
									id={id}
									open={open}
									anchorEl={anchorEl}
									onClose={handleClose}
									anchorOrigin={{
										vertical: 'bottom',
										horizontal: 'left',
									}}
								>
									<StyledMenuItem
										key="infinite-scrolling"
										className="flex items-center justify-between"
										onClick={() => {
											dispatch(setInfiniteScroll(true));
											dispatch(setRowsPerPage(-1));
											dispatch(setPage(1));
											handleClose();
										}}
									>
										<span>Infinite Scrolling</span>
										{infiniteScroll && (
											<span>
												<BoldTickIcon />
											</span>
										)}
									</StyledMenuItem>
									{pageList.map((page, key) => (
										<StyledMenuItem
											key={key}
											className="flex items-center justify-between"
											onClick={() => {
												setPageSize(page);
												dispatch(setInfiniteScroll(false));
												dispatch(setRowsPerPage(page.value));
												// saveRowsPerPage("ads", page.value);
												handleClose();
											}}
										>
											<span>{page.label} ads per page</span>
											{pageSize.value === page.value && !infiniteScroll && (
												<span>
													<BoldTickIcon />
												</span>
											)}
										</StyledMenuItem>
									))}
								</StyledMenu>
							</>
						)}
						{!hiddenAdsOnly && (
							<>
								{/* Sort by filter */}
								<Typography
									color="text.primary"
									variant="body2"
									className="text-12 flex items-center font-medium space-x-4 cursor-pointer !mt-0 hover:underline underline-offset-2"
									onClick={handleSortByClick}
								>
									<span>Sort by {showSortByList.find((val) => val.value === sortBy)?.label}</span>
									{sortByOpen ? <ArrowUpIcon stroke={ThemeColor('primary')} /> : <ArrowDownIcon stroke={ThemeColor('primary')} />}
								</Typography>
								<StyledPopover
									id="mouse-over-popover"
									open={sortByOpen}
									anchorEl={sortByanchorEl}
									onClose={handleSortByClose}
									// classes={{ paper: "!min-w-160" }}
									style={{width: 100}}
									anchorOrigin={{
										vertical: 'bottom',
										horizontal: 'center',
									}}
									transformOrigin={{
										vertical: 'top',
										horizontal: 'center',
									}}
								>
									<Box className="p-8">
										<Typography className="mb-4 text-10" color="text.primary">
											Sort results from
										</Typography>
										<Box className="flex gap-4">
											<StyledOrderButton className={`flex-1 ${sortDirection === 'desc' ? 'selected' : ''}`} onClick={() => onClickOrder('desc')}>
												High to low
											</StyledOrderButton>
											<StyledOrderButton className={`flex-1 ${sortDirection === 'asc' ? 'selected' : ''}`} onClick={() => onClickOrder('asc')}>
												Low to high
											</StyledOrderButton>
										</Box>
									</Box>
									<Divider className="mb-4 -mx-4" />
									{showSortByList.map((sortProps, key) => {
										if (!showEuropeFilter && sortProps.value.toLowerCase().indexOf('reach') >= 0)
											return <MenuItem key={key} sx={{padding: 0}}></MenuItem>;
										return (
											<StyledMenuItem
												key={key}
												className="flex items-center px-8 py-6"
												onClick={() => {
													dispatch(setSortBy(sortProps.value));
													handleSortByClose();
												}}
											>
												<Box className="flex items-center justify-between w-full">
													<Box className="flex items-center">
														{sortProps.value.toLowerCase().indexOf('reach') >= 0 && (
															<Box className="mr-6">
																<EuropeIconReach />
															</Box>
														)}
														<Typography className="flex font-medium text-14">{sortProps.label}</Typography>
													</Box>
													<Box>{sortBy === sortProps.value && <BoldTickIcon />}</Box>
												</Box>
											</StyledMenuItem>
										);
									})}
								</StyledPopover>
								{/* <Box className="flex space-x-4 md:flex-row md:space-y-0 md:items-center md:space-x-0">
                <StyledTooltip
                  title={
                    <Typography className="font-normal text-center text-10">
                      This filter option ensures a varied selection of ads,
                      <br /> effectively avoiding the repetition of ads from the
                      same
                      <br /> page. It's designed to create a diverse and
                      engaging mix
                      <br /> of content.
                    </Typography>
                  }
                  placement="bottom"
                  arrow
                  {...(isMobile ? { open: openPageVarietyTooltip } : {})}
                  onClose={() => {
                    console.log("CL");
                    setOpenPageVarietyTooltip(false);
                  }}
                >
                  <span
                    className="flex items-center justify-center w-20 h-20 cursor-pointer"
                    onClick={() => setOpenPageVarietyTooltip(true)}
                  >
                    <StatusInfoIcon
                      size={20}
                      stroke={theme.palette.text.primary}
                    />
                  </span>
                </StyledTooltip>
                <Typography
                  color="text.primary"
                  variant="body2"
                  className="text-12 flex items-center font-medium !mt-0 cursor-default"
                  style={{ marginLeft: 4 }}
                >
                  Page variety
                </Typography>
                <Box>
                  <StyledCheckbox
                    className="narrow"
                    checked={switchPageVariety}
                    value={switchPageVariety}
                    onChange={handlePageVarietyChange}
                  />
                </Box>
              </Box> */}
							</>
						)}
					</Box>
					<Box>
						{/* Back to library */}
						{/* {(favoritesOnly || hiddenAdsOnly) && (
              <StyledButton
                className={"primary " + (isDarkMode() ? "hoverable" : "")}
                startIcon={<ArrowBackIcon />}
                variant="text"
                onClick={backToLibrary}
              >
                Back to library
              </StyledButton>
            )} */}
						{/* Hidden & Favorite ads */}
						{/* {!favoritesOnly && !hiddenAdsOnly && (
							<>
								<StyledButton
									className={'primary-30 hoverable'}
									startIcon={hiddenAdsOnly ? <VisibilityOffIcon htmlColor="#50CD89" /> : <HiddenEyeIcon />}
									variant="text"
									onClick={() => dispatch(toggleHiddenAdsOnly())}
								>
									Hidden
								</StyledButton>
								<StyledButton
									className={'primary-30 hoverable'}
									startIcon={favoritesOnly ? <StarFilledIcon /> : <StarIcon />}
									variant="text"
									onClick={onClickFavorite}
								>
									Favorites
								</StyledButton>
							</>
						)} */}
					</Box>
				</Box>
			</Box>
		</Box>
	);
}
