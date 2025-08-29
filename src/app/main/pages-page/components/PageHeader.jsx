import React, {useEffect, useState} from 'react';
import {Box, Divider, Button, styled} from '@mui/material';
import Filters from './Filters';
import SelectedWebsitesGroup from 'app/shared-components/SelectedWebsitesGroup';
import {
	AverageIcon,
	CurrentProgressionIcon,
	DuplicationIcon,
	FacebookIconAds,
	LanguageIcon,
	InstagramIcon,
	TimePeriodIcon,
	ReachIcon,
	LinkIcon,
	PerformanceIcon,
	ResetIcon,
	RocketIcon,
	UniqueIcon,
	EuropeIcon,
	CommentIcon,
	SearchIcon,
} from 'app/shared-components/svgs';
import {useDispatch, useSelector} from 'react-redux';
import {
	pageInitialState,
	resetFilters,
	resetSingleFilter,
	resetPercentChangeFilter,
	selectPagesFilter,
	setSearch,
	setDateRange,
	setSortDirection,
	setWholeFilter,
	setDatePeriod,
} from '../store/filterSlice';
import {filterUpdatedValuesExt, getPageLastFilter, setPageLastFilter} from 'app/utils/index';
import SelectedRangeGroup from 'app/shared-components/SelectedRangeGroup';
import SelectedCountriesGroup from 'app/shared-components/SelectedCountriesGroup';
import SelectedGeneralGroup from 'app/shared-components/SelectedGeneralGroup';
import SimpleSearch from 'app/shared-components/SearchComponent/SimpleSearch';
import SelectedAdvancedSearchGroup from 'app/shared-components/SelectedAdvancedSearchGroup';
import moment from 'moment';
import {useTheme} from '@mui/material/styles';
import SelectedSortGroup from 'app/shared-components/SelectedSortGroup';
import {WebsitesMenu} from './Filters/AllFilters/Websites';
import {CountriesMenu} from './Filters/AllFilters/Countries';
import {TrendFactorMenu} from './Filters/AllFilters/TrendFactor';
import {PerformanceMenu} from './Filters/AllFilters/Performance';
import {LanguagesMenu} from './Filters/AllFilters/Language';
import {UniqueAdsFilterMenu} from './Filters/AllFilters/UniqueAdsFilter';
import {AdsFilterMenu} from './Filters/AllFilters/Ads';
import {AverageDuplicationMenu} from './Filters/AllFilters/AverageDuplication';
import {PercentageChangeMenu} from './Filters/AllFilters/PercentageChange';
import {FacebookLikesMenu} from './Filters/AllFilters/FacebookLikes';
import {InstaFollowersFilterMenu} from './Filters/AllFilters/InstaFollowers';
import {TimePeriodMenu} from './Filters/AllFilters/TimePeriod';
import {AudienceReachMenu} from './Filters/AllFilters/AudienceReach';
import {selectPagesData, setShowSortLabel, setFirstSetDatePeriod} from '../store/pagesSlice';
import {HasSavedAdsFilterMenu} from './Filters/AllFilters/HasSavedAds';
import StyledWebsiteGroup from 'app/shared-components/StyledWebsiteGroup';
import StyledBox from 'app/shared-components/StyledBox';
import {userTabState} from 'app/theme-layouts/store/internalTabSlice';
import {collectionState} from '../../Mylibrary/store/collectionSlice';
import {SaveFilterPreset} from 'app/shared-components/Presets/Sidebar/SaveFilterPreset';
import { setCurrentPagePresetName } from '../../presets/store/filterSlice';

export default function PageHeader({handleClose, isFilterMenuShow, setIsFilterMenuShow}) {
	const dispatch = useDispatch();
	const theme = useTheme();
	const pagesFilter = useSelector(selectPagesFilter);

	const [appliedFilters, setAppliedFilters] = useState({});
	const [appliedFiltersNames, setAppliedFiltersNames] = useState([]);
	const {showSortLabel, isFirstSetDatePeriod} = useSelector(selectPagesData);

	const {tabNumber} = useSelector(userTabState);
	const {createdStatus} = useSelector(collectionState);

	useEffect(() => {
		if (isFirstSetDatePeriod) {
			dispatch(setDatePeriod(30));
			dispatch(setFirstSetDatePeriod(false));
		}

		// load current filter
		// let filter = getPageLastFilter('page');
		// if (Object.keys(filter).length > 0) dispatch(setWholeFilter(filter));
	}, []);

	useEffect(() => {
		const pf = filterUpdatedValuesExt(pageInitialState, pagesFilter, [
			'rowsPerPage',
			'timePeriod',
			'hiddenPagesOnly',
			'favoritesOnly',
			'page',
			'infiniteScroll',
		]);
		setAppliedFilters(pf);
		setAppliedFiltersNames(Object.keys(pf));

		// save to localstorage
		// setPageLastFilter('page', pagesFilter);
	}, [pagesFilter]);

	useEffect(() => {
		if (
			!(
				Boolean(appliedFilters['technologySlugs']) ||
				(Boolean(appliedFilters['advancedTechnologies']) && appliedFilters['advancedTechnologies'].technologies.length > 0)
			)
		)
			handleTechClose();
		if (
			!(
				Boolean(appliedFilters['countries']) ||
				(Boolean(appliedFilters['advancedCountries']) && appliedFilters['advancedCountries'].countries.length > 0)
			)
		)
			handleCountryClose();
		if (!Boolean(appliedFiltersNames.some((val) => val === 'trendFactor'))) handleTrendClose();
		if (!Boolean(appliedFiltersNames.some((val) => val === 'performance'))) handlePerformanceClose();
		if (
			!(
				Boolean(appliedFilters['languages']) ||
				(Boolean(appliedFilters['advancedLanguages']) && appliedFilters['advancedLanguages'].languages.length > 0)
			)
		)
			handleLanguageClose();
		if (!Boolean(appliedFiltersNames.some((val) => val === 'uniqueAds'))) handleUniqueClose();
		if (!Boolean(appliedFiltersNames.some((val) => val === 'ads'))) handleAdsClose();
		if (!Boolean(appliedFiltersNames.some((val) => val === 'hasSavedAds'))) handleHasSavedAdsClose();
		if (!Boolean(appliedFiltersNames.some((val) => val === 'pagesAverageDuplicates'))) handleDupClose();
		if (!Boolean(appliedFiltersNames.some((val) => val === 'percentageChange'))) handlePercentClose();
		if (!Boolean(appliedFiltersNames.some((val) => val === 'pageLikes'))) handleFacebookClose();
		if (!Boolean(appliedFiltersNames.some((val) => val === 'pageIgFollowers'))) handleInstagramClose();
		if (!Boolean(appliedFiltersNames.some((val) => val === 'dateRange'))) handleCreationClose();
		if (!Boolean(appliedFiltersNames.some((val) => val === 'audienceReach'))) handleReachClose();
	}, [appliedFiltersNames]);

	const [tech_anchorEl, setTechAnchorEl] = useState(null);
	const [techAdvanced, setTechAdvanced] = useState(false);
	const tech_open = Boolean(tech_anchorEl);
	const handleTechClick = (event, is_advanced = false) => {
		setTechAnchorEl(event.currentTarget);
		setTechAdvanced(is_advanced);
	};
	const handleTechClose = () => {
		setTechAnchorEl(null);
	};

	const [country_anchorEl, setCountryAnchorEl] = useState(null);
	const [countryAdvanced, setCountryAdvanced] = useState(false);
	const country_open = Boolean(country_anchorEl);
	const handleCountryClick = (event, is_advanced = false) => {
		setCountryAnchorEl(event.currentTarget);
		setCountryAdvanced(is_advanced);
	};
	const handleCountryClose = () => {
		setCountryAnchorEl(null);
	};

	const [trend_anchorEl, setTrendAnchorEl] = useState(null);
	const trend_open = Boolean(trend_anchorEl);
	const handleTrendClick = (event) => {
		setTrendAnchorEl(event.currentTarget);
	};
	const handleTrendClose = () => {
		setTrendAnchorEl(null);
	};

	const [performance_anchorEl, setPerformanceAnchorEl] = useState(null);
	const performance_open = Boolean(performance_anchorEl);
	const handlePerformanceClick = (event) => {
		setPerformanceAnchorEl(event.currentTarget);
	};
	const handlePerformanceClose = () => {
		setPerformanceAnchorEl(null);
	};

	const [language_anchorEl, setLanguageAnchorEl] = useState(null);
	const [langAdvanced, setLangAdvanced] = useState(false);
	const language_open = Boolean(language_anchorEl);
	const handleLanguageClick = (event, is_advanced = false) => {
		setLanguageAnchorEl(event.currentTarget);
		setLangAdvanced(is_advanced);
	};
	const handleLanguageClose = () => {
		setLanguageAnchorEl(null);
	};

	const [unique_anchorEl, setUniqueAnchorEl] = useState(null);
	const unique_open = Boolean(unique_anchorEl);
	const handleUniqueClick = (event) => {
		setUniqueAnchorEl(event.currentTarget);
	};
	const handleUniqueClose = () => {
		setUniqueAnchorEl(null);
	};

	const [ads_anchorEl, setAdsAnchorEl] = useState(null);
	const ads_open = Boolean(ads_anchorEl);
	const handleAdsClick = (event) => {
		setAdsAnchorEl(event.currentTarget);
	};
	const handleAdsClose = () => {
		setAdsAnchorEl(null);
	};

	const [hasSavedAds_anchorEl, setHasSavedAdsAnchorEl] = useState(null);
	const hasSavedAds_open = Boolean(hasSavedAds_anchorEl);
	const handleHasSavedAdsClick = (event) => {
		setHasSavedAdsAnchorEl(event.currentTarget);
	};
	const handleHasSavedAdsClose = () => {
		setHasSavedAdsAnchorEl(null);
	};

	const [dup_anchorEl, setDupAnchorEl] = useState(null);
	const dup_open = Boolean(dup_anchorEl);
	const handleDupClick = (event) => {
		setDupAnchorEl(event.currentTarget);
	};
	const handleDupClose = () => {
		setDupAnchorEl(null);
	};

	const [percent_anchorEl, setPercentAnchorEl] = useState(null);
	const percent_open = Boolean(percent_anchorEl);
	const handlePercentClick = (event) => {
		setPercentAnchorEl(event.currentTarget);
	};
	const handlePercentClose = () => {
		setPercentAnchorEl(null);
	};

	const [facebook_anchorEl, setFacebookAnchorEl] = useState(null);
	const facebook_open = Boolean(facebook_anchorEl);
	const handleFacebookClick = (event) => {
		setFacebookAnchorEl(event.currentTarget);
	};
	const handleFacebookClose = () => {
		setFacebookAnchorEl(null);
	};

	const [instagram_anchorEl, setInstagramAnchorEl] = useState(null);
	const instagram_open = Boolean(instagram_anchorEl);
	const handleInstagramClick = (event) => {
		setInstagramAnchorEl(event.currentTarget);
	};
	const handleInstagramClose = () => {
		setInstagramAnchorEl(null);
	};

	const [creation_anchorEl, setCreationAnchorEl] = useState(null);
	const creation_open = Boolean(creation_anchorEl);
	const handleCreationClick = (event) => {
		setCreationAnchorEl(event.currentTarget);
	};
	const handleCreationClose = () => {
		setCreationAnchorEl(null);
	};

	const [reach_anchorEl, setReachAnchorEl] = useState(null);
	const reach_open = Boolean(reach_anchorEl);
	const handleReachClick = (event) => {
		setReachAnchorEl(event.currentTarget);
	};
	const handleReachClose = () => {
		setReachAnchorEl(null);
	};

	const showFilterPanel = () => {
		return showSortLabel || appliedFiltersNames.length > 0;
	};

	return (
		<Box>
			<Box className="flex flex-col items-start gap-16">
				<p className="font-bold text-[24px]">Meta Page Library ({createdStatus.created ? createdStatus.lastNumber : tabNumber})</p>
				<Filters handleClose={handleClose} isFilterMenuShow={isFilterMenuShow} setIsFilterMenuShow={setIsFilterMenuShow} />
			</Box>
			<StyledBox className={!showFilterPanel() ? 'hidden' : 'min-h-24 pt-16 pb-8 flex items-center flex-wrap'}>
				{showFilterPanel() && <SaveFilterPreset type="page" />}

				{showFilterPanel() && (
					<Button
						color="primary"
						variant="contained"
						style={{backgroundColor: 'white', maxHeight: '24px', minHeight: '24px', borderRadius: 8, border: '0.5px solid #DADADA'}}
						startIcon={<ResetIcon stroke={theme.palette.background.bg_color} />}
						onClick={() => {
							dispatch(resetFilters());
							dispatch(setShowSortLabel(false));
							dispatch(setCurrentPagePresetName('Save filter preset'));
						}}
					>
						Reset
					</Button>
				)}

				<SelectedWebsitesGroup
					show={Boolean(appliedFiltersNames.some((val) => val === 'technologySlugs' || val === 'advancedTechnologies'))}
					filter={appliedFilters['technologySlugs']}
					advancedFilter={appliedFilters['advancedTechnologies']}
					onClose={() => {
						dispatch(resetSingleFilter('technologySlugs'));
						dispatch(resetSingleFilter('advancedTechnologies'));
					}}
					onClick={handleTechClick}
					Icon={<LinkIcon stroke={theme.palette.background.bg_color} strokeWidth={1.5} />}
				/>
				<WebsitesMenu
					open={
						(Boolean(appliedFilters['technologySlugs']) ||
							(Boolean(appliedFilters['advancedTechnologies']) && appliedFilters['advancedTechnologies'].technologies.length > 0)) &&
						tech_open
					}
					anchorEl={tech_anchorEl}
					handleClose={handleTechClose}
					is_advanced={techAdvanced}
					is_shortcut={true}
					className="!max-h-512"
					anchorOrigin={{
						horizontal: 'left',
						vertical: 'bottom',
					}}
				/>

				<SelectedCountriesGroup
					show={Boolean(appliedFiltersNames.some((val) => val === 'countries' || val === 'advancedCountries'))}
					filter={appliedFilters['countries']}
					advancedFilter={appliedFilters['advancedCountries']}
					onClose={() => {
						dispatch(resetSingleFilter('countries'));
						dispatch(resetSingleFilter('advancedCountries'));
					}}
					onClick={handleCountryClick}
				/>
				<CountriesMenu
					open={
						(Boolean(appliedFilters['countries']) ||
							(Boolean(appliedFilters['advancedCountries']) && appliedFilters['advancedCountries'].countries.length > 0)) &&
						country_open
					}
					anchorEl={country_anchorEl}
					handleClose={handleCountryClose}
					className="!max-h-512"
					is_advanced={countryAdvanced}
					is_shortcut={true}
					anchorOrigin={{
						horizontal: 'left',
						vertical: 'bottom',
					}}
				/>

				<SelectedRangeGroup
					hasFilter={Boolean(appliedFiltersNames.some((val) => val === 'trendFactor'))}
					range={appliedFilters['trendFactor']}
					onClose={() => dispatch(resetSingleFilter('trendFactor'))}
					onClick={handleTrendClick}
					Icon={<RocketIcon stroke={theme.palette.background.bg_color} strokeWidth={1.8} />}
					noLimit={1000}
				/>
				<TrendFactorMenu
					open={trend_open}
					anchorEl={trend_anchorEl}
					handleClose={handleTrendClose}
					className="!max-h-512"
					anchorOrigin={{
						horizontal: 'left',
						vertical: 'bottom',
					}}
				/>

				<SelectedRangeGroup
					hasFilter={Boolean(appliedFiltersNames.some((val) => val === 'performance'))}
					range={appliedFilters['performance']}
					onClose={() => dispatch(resetSingleFilter('performance'))}
					onClick={handlePerformanceClick}
					Icon={<PerformanceIcon stroke={theme.palette.background.bg_color} strokeWidth={1.8} />}
					noLimit={1000}
				/>
				<PerformanceMenu
					open={performance_open}
					anchorEl={performance_anchorEl}
					handleClose={handlePerformanceClose}
					className="!max-h-512"
					anchorOrigin={{
						horizontal: 'left',
						vertical: 'bottom',
					}}
				/>
				<SelectedGeneralGroup
					show={Boolean(appliedFiltersNames.some((val) => val === 'languages' || val === 'advancedLanguages'))}
					filter={appliedFilters['languages']}
					advancedFilter={appliedFilters['advancedLanguages']}
					onClose={() => {
						dispatch(resetSingleFilter('languages'));
						dispatch(resetSingleFilter('advancedLanguages'));
					}}
					onClick={handleLanguageClick}
					Icon={<LanguageIcon stroke={theme.palette.background.bg_color} strokeWidth={2} />}
				/>
				<LanguagesMenu
					open={
						(Boolean(appliedFilters['languages']) ||
							(Boolean(appliedFilters['advancedLanguages']) && appliedFilters['advancedLanguages'].languages.length > 0)) &&
						language_open
					}
					anchorEl={language_anchorEl}
					handleClose={handleLanguageClose}
					is_advanced={langAdvanced}
					className="!max-h-512"
					anchorOrigin={{
						horizontal: 'left',
						vertical: 'bottom',
					}}
				/>

				<SelectedRangeGroup
					hasFilter={Boolean(appliedFiltersNames.some((val) => val === 'uniqueAds'))}
					range={appliedFilters['uniqueAds']}
					onClose={() => dispatch(resetSingleFilter('uniqueAds'))}
					onClick={handleUniqueClick}
					Icon={<UniqueIcon stroke={theme.palette.background.bg_color} strokeWidth={1.8} />}
					noLimit={pageInitialState.uniqueAds[1]}
				/>
				<UniqueAdsFilterMenu
					open={unique_open}
					anchorEl={unique_anchorEl}
					handleClose={handleUniqueClose}
					className="!max-h-512"
					anchorOrigin={{
						horizontal: 'left',
						vertical: 'bottom',
					}}
				/>

				<SelectedRangeGroup
					hasFilter={Boolean(appliedFiltersNames.some((val) => val === 'ads'))}
					range={appliedFilters['ads']}
					onClose={() => dispatch(resetSingleFilter('ads'))}
					onClick={handleAdsClick}
					Icon={<CommentIcon stroke={theme.palette.background.bg_color} strokeWidth={1.8} />}
					noLimit={pageInitialState.ads[1]}
				/>
				<AdsFilterMenu
					open={ads_open}
					anchorEl={ads_anchorEl}
					handleClose={handleAdsClose}
					className="!max-h-512"
					anchorOrigin={{
						horizontal: 'left',
						vertical: 'bottom',
					}}
				/>

				<SelectedRangeGroup
					hasFilter={Boolean(appliedFiltersNames.some((val) => val === 'pagesAverageDuplicates'))}
					range={appliedFilters['pagesAverageDuplicates']}
					onClose={() => dispatch(resetSingleFilter('pagesAverageDuplicates'))}
					onClick={handleDupClick}
					Icon={<AverageIcon stroke={theme.palette.background.bg_color} strokeWidth={1.8} />}
					noLimit={pageInitialState.pagesAverageDuplicates[1]}
				/>
				<AverageDuplicationMenu
					open={dup_open}
					anchorEl={dup_anchorEl}
					handleClose={handleDupClose}
					className="!max-h-512"
					anchorOrigin={{
						horizontal: 'left',
						vertical: 'bottom',
					}}
				/>
				<SelectedGeneralGroup
					show={Boolean(appliedFiltersNames.some((val) => val === 'hasSavedAds'))}
					filter={['Has Saved Ads']}
					onClose={() => {
						dispatch(resetSingleFilter('hasSavedAds'));
					}}
					onClick={handleHasSavedAdsClick}
					Icon={<DuplicationIcon stroke={theme.palette.background.bg_color} strokeWidth={2} />}
				/>
				<HasSavedAdsFilterMenu
					open={hasSavedAds_open}
					anchorEl={hasSavedAds_anchorEl}
					handleClose={handleHasSavedAdsClose}
					className="!max-h-512"
					anchorOrigin={{
						horizontal: 'left',
						vertical: 'bottom',
					}}
				/>

				{Boolean(appliedFiltersNames.some((val) => val === 'percentageChange')) && (
					<StyledWebsiteGroup className="flex items-center">
						<Box className="flex items-center justify-center w-24 h-24 px-6 link-icon rounded-s-4">
							<CurrentProgressionIcon stroke={theme.palette.background.bg_color} strokeWidth={2} />
						</Box>
						{JSON.stringify(appliedFilters['percentageChange']['audienceReach']) !==
							JSON.stringify(pageInitialState['percentageChange']['audienceReach']) && (
							<SelectedRangeGroup
								range={appliedFilters['percentageChange']['audienceReach']}
								onClose={() => dispatch(resetPercentChangeFilter('audienceReach'))}
								onClick={handlePercentClick}
								Icon={null}
								noLimit={pageInitialState.percentageChange.audienceReach[1]}
								timePeriod={pagesFilter.timePeriod.reach}
							/>
						)}

						{JSON.stringify(appliedFilters['percentageChange']['ads']) !== JSON.stringify(pageInitialState['percentageChange']['ads']) && (
							<SelectedRangeGroup
								range={appliedFilters['percentageChange']['ads']}
								onClose={() => dispatch(resetPercentChangeFilter('ads'))}
								onClick={handlePercentClick}
								Icon={null}
								noLimit={pageInitialState.percentageChange.ads[1]}
								timePeriod={pagesFilter.timePeriod.ads}
							/>
						)}
						{JSON.stringify(appliedFilters['percentageChange']['uniqueAds']) !==
							JSON.stringify(pageInitialState['percentageChange']['uniqueAds']) && (
							<SelectedRangeGroup
								range={appliedFilters['percentageChange']['uniqueAds']}
								onClose={() => dispatch(resetPercentChangeFilter('uniqueAds'))}
								onClick={handlePercentClick}
								Icon={null}
								noLimit={pageInitialState.percentageChange.uniqueAds[1]}
								timePeriod={pagesFilter.timePeriod.unique}
							/>
						)}
					</StyledWebsiteGroup>
				)}

				<PercentageChangeMenu
					open={percent_open}
					anchorEl={percent_anchorEl}
					handleClose={handlePercentClose}
					className="!max-h-512"
					anchorOrigin={{
						horizontal: 'left',
						vertical: 'bottom',
					}}
					disabledSub={true}
				/>

				<SelectedGeneralGroup
					show={Boolean(appliedFiltersNames.some((val) => val === 'EUOnly'))}
					filter={appliedFilters['EUOnly'] ? ['European'] : []}
					onClose={() => dispatch(resetSingleFilter('EUOnly'))}
					Icon={<EuropeIcon />}
				/>

				<SelectedRangeGroup
					hasFilter={Boolean(appliedFiltersNames.some((val) => val === 'pageLikes'))}
					range={appliedFilters['pageLikes']}
					onClose={() => dispatch(resetSingleFilter('pageLikes'))}
					onClick={handleFacebookClick}
					Icon={<FacebookIconAds stroke={theme.palette.background.bg_color} size={16} />}
					noLimit={pageInitialState.pageLikes[1]}
				/>
				<FacebookLikesMenu
					open={Boolean(appliedFiltersNames.some((val) => val === 'pageLikes')) && facebook_open}
					anchorEl={facebook_anchorEl}
					handleClose={handleFacebookClose}
					className="!max-h-512"
					anchorOrigin={{
						horizontal: 'left',
						vertical: 'bottom',
					}}
				/>

				<SelectedRangeGroup
					hasFilter={Boolean(appliedFiltersNames.some((val) => val === 'pageIgFollowers'))}
					range={appliedFilters['pageIgFollowers']}
					onClose={() => dispatch(resetSingleFilter('pageIgFollowers'))}
					onClick={handleInstagramClick}
					Icon={<InstagramIcon stroke={theme.palette.background.bg_color} />}
					noLimit={pageInitialState.pageIgFollowers[1]}
				/>
				<InstaFollowersFilterMenu
					open={instagram_open}
					anchorEl={instagram_anchorEl}
					handleClose={handleInstagramClose}
					className="!max-h-512"
					anchorOrigin={{
						horizontal: 'left',
						vertical: 'bottom',
					}}
				/>

				<SelectedGeneralGroup
					show={Boolean(appliedFiltersNames.some((val) => val === 'dateRange'))}
					filter={
						appliedFiltersNames.some((val) => val === 'datePeriod') && pagesFilter['datePeriod'] > 0
							? [`Last ${pagesFilter['datePeriod']} days`]
							: appliedFilters['dateRange']?.map((date) => moment(date).format('D MMM YYYY'))
					}
					onClose={() => dispatch(setDateRange(null))}
					onClick={handleCreationClick}
					Icon={<TimePeriodIcon stroke={theme.palette.background.bg_color} strokeWidth={1.7} />}
				/>
				<TimePeriodMenu
					open={Boolean(appliedFiltersNames.some((val) => val === 'dateRange')) && creation_open}
					anchorEl={creation_anchorEl}
					handleClose={handleCreationClose}
					className="!max-h-512"
					anchorOrigin={{
						horizontal: 'left',
						vertical: 'bottom',
					}}
				/>
				<SelectedRangeGroup
					hasFilter={Boolean(appliedFiltersNames.some((val) => val === 'audienceReach'))}
					range={appliedFilters['audienceReach']}
					onClose={() => dispatch(resetSingleFilter('audienceReach'))}
					onClick={handleReachClick}
					Icon={<ReachIcon stroke={theme.palette.background.bg_color} />}
					noLimit={pageInitialState.audienceReach[1]}
				/>
				<AudienceReachMenu
					open={Boolean(appliedFiltersNames.some((val) => val === 'audienceReach')) && reach_open}
					anchorEl={reach_anchorEl}
					handleClose={handleReachClose}
					className="!max-h-512"
					anchorOrigin={{
						horizontal: 'left',
						vertical: 'bottom',
					}}
				/>
				<SelectedAdvancedSearchGroup
					show={Boolean(appliedFiltersNames.some((val) => val === 'isAdvancedSearch' || val === 'searchText'))}
					filter={appliedFilters['search_groups']}
					searchText={appliedFilters['searchText']}
					onClose={() => dispatch(setSearch(''))}
					Icon={<SearchIcon />}
					type="pages"
				/>
				<SelectedSortGroup
					show={showSortLabel || Boolean(appliedFiltersNames.some((val) => val === 'sortBy' || val === 'sortDirection'))}
					sortBy={appliedFilters.sortBy ?? pageInitialState.sortBy}
					sortDirection={appliedFilters.sortDirection ?? pageInitialState.sortDirection}
					onClick={() => dispatch(setSortDirection(appliedFilters.sortDirection === 'asc' ? 'desc' : 'asc'))}
				/>
			</StyledBox>
		</Box>
	);
}
