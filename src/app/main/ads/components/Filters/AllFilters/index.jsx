import React, {useState, useEffect} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {StyledFilterMenu} from 'app/shared-components/StyleMenuComponents';
import {Box, Button, Divider} from '@mui/material';
import WebsiteFilter from '../AllFilters/Websites';
import CountriesFilters from '../AllFilters/Countries';
import LanguageFilter from '../AllFilters/Language';
import DisplayFormatFilter from '../AllFilters/DisplayFormat';
import PublisherPlatformFilter from '../AllFilters/PublisherPlatform';
import CallToActionFilter from '../AllFilters/CallToAction';
import TimePeriodFilter from '../AllFilters/TimePeriod';
import SliderFilter from '../AllFilters/Slider';
import PercentageFilter from '../AllFilters/PercentageChange';
import {FilterBarsIcon} from 'app/shared-components/svgs';
import {ShortcutsList} from '../util';
import {setShowEuropeFilter} from '../../../store/adsSlice';
import {setShowEuropeFilter as setShowEuropeFilterPage} from '../../../../pages-page/store/pagesSlice';
import {adsFilterInitialState, selectAdsFilters, setSortBy} from '../../../store/filterSlice';
import PageDetailFilter from './PageDetail';
import EuropeanFilter from './European';
import CategoryFilter from './Category';
import {useTheme} from '@mui/material/styles';
import jwtDecode from 'jwt-decode';
import {filterUpdatedValuesExt} from 'app/utils/index';
import {isDarkMode} from 'app/utils/index';

function AllFilters() {
	const dispatch = useDispatch();

	const [anchorEl, setAnchorEl] = useState(null);
	const open = Boolean(anchorEl);
	const {sortBy} = useSelector(selectAdsFilters);
	const adsFilters = useSelector(selectAdsFilters);
	const [appliedFiltersNames, setAppliedFiltersNames] = useState([]);

	const theme = useTheme();

	const accessToken = localStorage.getItem('jwt_access_token');
	const parsedToken = jwtDecode(accessToken);
	const isAdmin = parsedToken.isAdmin;

	const handleClick = (event) => {
		setAnchorEl(event.currentTarget);
	};
	const handleClose = () => {
		setAnchorEl(null);
	};
	const handleCloseFilter = () => {
		dispatch(setShowEuropeFilter(false));
		dispatch(setShowEuropeFilterPage(false));
		if (sortBy === 'audience_reach') {
			dispatch(setSortBy('moved_percentage'));
		}
	};

	useEffect(() => {
		const af = filterUpdatedValuesExt(adsFilterInitialState, adsFilters, [
			'sortBy',
			'sortDirection',
			'rowsPerPage',
			'favoritesOnly',
			'hiddenAdsOnly',
			'page',
			'timePeriodAds',
			'timePeriodReach',
			'infiniteScroll',
		]);

		setAppliedFiltersNames(Object.keys(af));
	}, [adsFilters]);

	const isActiveFilter = (name) => {
		return appliedFiltersNames.includes(name);
	};
	
	return (
		<Box className="flex mr-6 space-x-8">
			<Button
				startIcon={<FilterBarsIcon stroke="#052C17" />}
				id="all-filters-button"
				aria-controls={open ? 'basic-menu' : undefined}
				aria-haspopup="true"
				aria-expanded={open ? 'true' : undefined}
				onClick={handleClick}
				variant="outlined"
				sx={{
					background: theme.palette.cta.main,
					color: '#052C17',
					...(isDarkMode() && { 
						'&:hover': {
							color: "#FFFFFF",
							'& svg': {
								color: "#FFFFFF !important",
							},
							'& path': {
							  stroke: `#FFFFFF !important`,
							},
						}
					}),
				}}
				className='rounded-8'
			>
				All Filters
			</Button>
			<StyledFilterMenu
				id="basic-menu"
				anchorEl={anchorEl}
				open={open}
				minWidth="282px"
				overFlow="visible"
				onClose={handleClose}
				disableAutoFocus
				MenuListProps={{
					'aria-labelledby': 'basic-button',
				}}
			>
				{ShortcutsList.map((shortcut, key) => {
					return (
						<div key={key}>
							{shortcut.type === 'category' && isAdmin && <CategoryFilter active={isActiveFilter(shortcut.filterField)} />}
							{shortcut.type === 'slider' && shortcut.id !== 'percentage change' && (
								<SliderFilter {...shortcut} active={isActiveFilter(shortcut.filterField)} />
							)}
							{shortcut.id === 'percentage change' && (
								<PercentageFilter {...shortcut} disableSub={true} active={isActiveFilter(shortcut.filterField)} />
							)}
							{shortcut.type === 'technology' && (
								<WebsiteFilter active={isActiveFilter(shortcut.filterField) || isActiveFilter('advancedTechnologies')} />
							)}
							{shortcut.type === 'european_filters' && (
								<EuropeanFilter
									activeReach={isActiveFilter('audienceReach')}
									activeGender={isActiveFilter('audienceGender')}
									activeAge={isActiveFilter('audienceAge')}
								/>
							)}
							{shortcut.type === 'european_filters' && <Divider className="-mx-8" style={{borderColor: theme.palette.text.primary_5}} />}
							{shortcut.type === 'country' && (
								<CountriesFilters active={isActiveFilter(shortcut.filterField) || isActiveFilter('advancedCountries')} />
							)}
							{shortcut.type === 'language' && (
								<LanguageFilter active={isActiveFilter(shortcut.filterField) || isActiveFilter('advancedLanguages')} />
							)}
							{shortcut.type === 'display_format' && (
								<DisplayFormatFilter active={isActiveFilter(shortcut.filterField) || isActiveFilter('advancedDisplayFormats')} />
							)}
							{shortcut.type === 'publisher_platform' && <PublisherPlatformFilter active={isActiveFilter(shortcut.filterField)} />}
							{shortcut.type === 'call_to_action' && <CallToActionFilter active={isActiveFilter(shortcut.filterField)} />}
							{shortcut.type === 'time_period' && <TimePeriodFilter active={isActiveFilter(shortcut.filterField)} />}
							{shortcut.type === 'page_detail' && (
								<PageDetailFilter
									active={
										isActiveFilter('pageTotalAds') ||
										isActiveFilter('pageUniqueAds') ||
										isActiveFilter('pageAverageDuplicates') ||
										isActiveFilter('pageLikes') ||
										isActiveFilter('pageIGLikes') ||
										isActiveFilter('pageAudienceReach')
									}
								/>
							)}
						</div>
					);
				})}
			</StyledFilterMenu>
		</Box>
	);
}

export default AllFilters;
