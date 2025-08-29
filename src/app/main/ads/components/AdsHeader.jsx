import {Box, Button, Divider, Typography, styled} from '@mui/material';
import SelectedWebsitesGroup from 'app/shared-components/SelectedWebsitesGroup';
import {
	AudienceAgeIcon,
	AudienceGenderIcon,
	AudienceReachIcon,
	CommentIcon,
	CurrentProgressionIcon,
	CursorIcon,
	DisplayFormatIcon,
	EuropeIcon,
	LanguageIcon,
	LinkIcon,
	PerformanceIcon,
	ResetIcon,
	RocketIcon,
	SearchIcon,
	ShopIcon,
	TimePeriodIcon,
	PageDetailFilterIcon,
} from 'app/shared-components/svgs';
import React, {useEffect, useState} from 'react';
import Filters from './Filters';
import {useDispatch, useSelector} from 'react-redux';
import {
	adsFilterInitialState,
	resetFilters,
	resetSingleFilter,
	resetAdvancedSearchFilter,
	selectAdsFilters,
	setDateRange,
	setWholeFilter,
	setDatePeriod,
} from '../store/filterSlice';
import {selectAdsState, setFirstSetDatePeriod} from '../store/adsSlice';
import {filterUpdatedValuesExt, getPageLastFilter, setPageLastFilter} from 'app/utils/index';
import SelectedCountriesGroup from 'app/shared-components/SelectedCountriesGroup';
import SelectedGeneralGroup from 'app/shared-components/SelectedGeneralGroup';
import SelectedCTAGroup from 'app/shared-components/SelectedCTAGroup';
import SelectedRangeGroup from 'app/shared-components/SelectedRangeGroup';
import SelectedPageDetailGroup from 'app/shared-components/SelectedPageDetailGroup';
import moment from 'moment';
import SelectedAdvancedSearchGroup from 'app/shared-components/SelectedAdvancedSearchGroup';
import {WebsitesMenu} from './Filters/AllFilters/Websites';
import {CountriesMenu} from './Filters/AllFilters/Countries';
import {LanguagesMenu} from './Filters/AllFilters/Language';
import {DisplayFormatMenu} from './Filters/AllFilters/DisplayFormat';
import {PublisherPlatformMenu} from './Filters/AllFilters/PublisherPlatform';
import {CallToActionMenu} from './Filters/AllFilters/CallToAction';
import {ActiveAdsMenu} from './Filters/AllFilters/ActiveAds';
import {PerformanceMenu} from './Filters/AllFilters/Performance';
import {PercentageFilterMenu} from './Filters/AllFilters/PercentageChange';
import {TrendFactorMenu} from './Filters/AllFilters/TrendFactor';
import {AudienceGenderMenu} from './Filters/AllFilters/AudienceGender';
import {SliderMenu} from './Filters/AllFilters/Slider';
import {TimePeriodMenu} from './Filters/AllFilters/TimePeriod';
import {PageDetailFilterMenu} from './Filters/AllFilters/PageDetail';
import {CategoryMenu} from './Filters/AllFilters/Category';
import SelectedCategoryGroup from 'app/shared-components/SelectedCategoryGroup';
import {EuropeanSliderMenu} from './Filters/AllFilters/EuropeanSlider';
import StyledBox from 'app/shared-components/StyledBox';
import {collectionState} from '../../Mylibrary/store/collectionSlice';
import {userTabState} from 'app/theme-layouts/store/internalTabSlice';

export default function AdsHeader({isFilterMenuShow, setIsFilterMenuShow}) {
	const dispatch = useDispatch();
	const adsFilters = useSelector(selectAdsFilters);
	const {isFirstSetDatePeriod} = useSelector(selectAdsState);
	const [appliedFilters, setAppliedFilters] = useState({});
	const [appliedFiltersNames, setAppliedFiltersNames] = useState([]);

	const {createdStatus} = useSelector(collectionState);
	const {tabNumber} = useSelector(userTabState);

	useEffect(() => {
		if (isFirstSetDatePeriod) {
			dispatch(setFirstSetDatePeriod(false));
			dispatch(setDatePeriod(30));
		}

		// load current filter
		// let filter = getPageLastFilter('ads');
		// if (Object.keys(filter).length > 0) dispatch(setWholeFilter(filter));
	}, []);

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
		setAppliedFilters(af);
		setAppliedFiltersNames(Object.keys(af));

		// save to localstorage
		// setPageLastFilter('ads', adsFilters);
	}, [adsFilters]);

	useEffect(() => {
		if (!Boolean(appliedFiltersNames.some((val) => val === 'dateRange'))) handleCreationClose();
		if (
			!(
				Boolean(appliedFilters['technology_slugs']) ||
				(Boolean(appliedFilters['advancedTechnologies']) && appliedFilters['advancedTechnologies'].technologies.length > 0)
			)
		)
			handleTechClose();
		if (
			!(
				Boolean(appliedFilters['category_values']) ||
				(Boolean(appliedFilters['advancedCategories']) && appliedFilters['advancedCategories'].categories.length > 0)
			)
		)
			handleCategoryClose();
		if (
			!(
				Boolean(appliedFilters['countries']) ||
				(Boolean(appliedFilters['advancedCountries']) && appliedFilters['advancedCountries'].countries.length > 0)
			)
		)
			handleCountryClose();
		if (
			!(
				Boolean(appliedFilters['languages']) ||
				(Boolean(appliedFilters['advancedLanguages']) && appliedFilters['advancedLanguages'].languages.length > 0)
			)
		)
			handleLanguageClose();
		if (
			!(
				Boolean(appliedFilters['displayFormat']) ||
				(Boolean(appliedFilters['advancedDisplayFormats']) && appliedFilters['advancedDisplayFormats'].displayFormats.length > 0)
			)
		)
			handleDisplayClose();
		if (!Boolean(appliedFiltersNames.some((val) => val === 'publisherPlatform'))) handlePublishClose();
		if (!Boolean(appliedFiltersNames.some((val) => val === 'cta'))) handleCallClose();
		if (!Boolean(appliedFiltersNames.some((val) => val === 'duplicates'))) handleAdsClose();
		if (!Boolean(appliedFiltersNames.some((val) => val === 'performance'))) handlePerformanceClose();
		if (!Boolean(appliedFiltersNames.some((val) => val === 'percentage_change'))) handlePercentClose();
		if (!Boolean(appliedFiltersNames.some((val) => val === 'trendFactor'))) handleTrendClose();
		if (!Boolean(appliedFiltersNames.some((val) => val === 'audienceReach'))) handleReachClose();
		if (!Boolean(appliedFiltersNames.some((val) => val === 'audienceGender'))) handleGenderClose();
		if (!Boolean(appliedFiltersNames.some((val) => val === 'audienceAge'))) handleAgeClose();
		if (
			!Boolean(
				appliedFiltersNames.some(
					(val) =>
						val === 'pageTotalAds' ||
						val === 'pageUniqueAds' ||
						val === 'pageAverageDuplicates' ||
						val === 'pageLikes' ||
						val === 'pageIGLikes' ||
						val === 'pageAudienceReach',
				),
			)
		)
			handlePageClose();
	}, [appliedFiltersNames]);

	const [creation_anchorEl, setCreationAnchorEl] = useState(null);
	const creation_open = Boolean(creation_anchorEl);
	const handleCreationClick = (event) => {
		setCreationAnchorEl(event.currentTarget);
	};
	const handleCreationClose = () => {
		setCreationAnchorEl(null);
	};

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

	const [display_anchorEl, setDisplayAnchorEl] = useState(null);
	const display_open = Boolean(display_anchorEl);
	const handleDisplayClick = (event) => {
		setDisplayAnchorEl(event.currentTarget);
	};
	const handleDisplayClose = () => {
		setDisplayAnchorEl(null);
	};

	const [publish_anchorEl, setPublishAnchorEl] = useState(null);
	const publish_open = Boolean(publish_anchorEl);
	const handlePublishClick = (event) => {
		setPublishAnchorEl(event.currentTarget);
	};
	const handlePublishClose = () => {
		setPublishAnchorEl(null);
	};

	const [category_anchorEl, setCategoryAnchorEl] = useState(null);
	const [categoryAdvanced, setCategoryAdvanced] = useState(false);
	const category_open = Boolean(category_anchorEl);
	const handleCategoryClick = (event, is_advanced = false) => {
		setCategoryAnchorEl(event.currentTarget);
		setCategoryAdvanced(is_advanced);
	};
	const handleCategoryClose = () => {
		setCategoryAnchorEl(null);
	};

	const [call_anchorEl, setCallAnchorEl] = useState(null);
	const call_open = Boolean(call_anchorEl);
	const handleCallClick = (event) => {
		setCallAnchorEl(event.currentTarget);
	};
	const handleCallClose = () => {
		setCallAnchorEl(null);
	};

	const [ads_anchorEl, setAdsAnchorEl] = useState(null);
	const ads_open = Boolean(ads_anchorEl);
	const handleAdsClick = (event) => {
		setAdsAnchorEl(event.currentTarget);
	};
	const handleAdsClose = () => {
		setAdsAnchorEl(null);
	};

	const [performance_anchorEl, setPerformanceAnchorEl] = useState(null);
	const performance_open = Boolean(performance_anchorEl);
	const handlePerformanceClick = (event) => {
		setPerformanceAnchorEl(event.currentTarget);
	};
	const handlePerformanceClose = () => {
		setPerformanceAnchorEl(null);
	};

	const [percent_anchorEl, setPercentAnchorEl] = useState(null);
	const percent_open = Boolean(percent_anchorEl);
	const handlePercentClick = (event) => {
		setPercentAnchorEl(event.currentTarget);
	};
	const handlePercentClose = () => {
		setPercentAnchorEl(null);
	};

	const [trend_anchorEl, setTrendAnchorEl] = useState(null);
	const trend_open = Boolean(trend_anchorEl);
	const handleTrendClick = (event) => {
		setTrendAnchorEl(event.currentTarget);
	};
	const handleTrendClose = () => {
		setTrendAnchorEl(null);
	};

	const [reach_anchorEl, setReachAnchorEl] = useState(null);
	const reach_open = Boolean(reach_anchorEl);
	const handleReachClick = (event) => {
		setReachAnchorEl(event.currentTarget);
	};
	const handleReachClose = () => {
		setReachAnchorEl(null);
	};

	const [gender_anchorEl, setGenderAnchorEl] = useState(null);
	const gender_open = Boolean(gender_anchorEl);
	const handleGenderClick = (event) => {
		setGenderAnchorEl(event.currentTarget);
	};
	const handleGenderClose = () => {
		setGenderAnchorEl(null);
	};

	const [age_anchorEl, setAgeAnchorEl] = useState(null);
	const age_open = Boolean(age_anchorEl);
	const handleAgeClick = (event) => {
		setAgeAnchorEl(event.currentTarget);
	};
	const handleAgeClose = () => {
		setAgeAnchorEl(null);
	};

	const [page_anchorEl, setPageAnchorEl] = useState(null);
	const page_open = Boolean(page_anchorEl);
	const handlePageClick = (event) => {
		setPageAnchorEl(event.currentTarget);
	};
	const handlePageClose = () => {
		setPageAnchorEl(null);
	};

	return (
		<Box className="mt-32">
			<Typography className="pl-16 font-bold text-24">Ads library ({createdStatus.created ? createdStatus.lastNumber : tabNumber})</Typography>
			<Box className="flex items-center px-16 pb-7">
				<Filters
					isFilterMenuShow={isFilterMenuShow}
					setIsFilterMenuShow={setIsFilterMenuShow}
				/>
			</Box>
			<StyledBox className={appliedFiltersNames.length === 0 ? 'hidden' : 'min-h-24 py-8 px-16 flex items-center flex-wrap'}>
				{appliedFiltersNames.length > 0 && (
					<Button
						color="primary"
						variant="contained"
						classes={{root: '!max-h-24 !min-h-24 font-medium'}}
						onClick={() => dispatch(resetFilters())}
						startIcon={<ResetIcon />}
					>
						Reset
					</Button>
				)}
				<SelectedGeneralGroup
					show={Boolean(appliedFiltersNames.some((val) => val === 'dateRange'))}
					filter={
						appliedFiltersNames.some((val) => val === 'datePeriod') && adsFilters['datePeriod'] > 0
							? [`Last ${adsFilters['datePeriod']} days`]
							: appliedFilters['dateRange']?.map((date) => moment(date).format('D MMM YYYY'))
					}
					advancedName="dateRange"
					onClose={() => dispatch(setDateRange(null))}
					onClick={handleCreationClick}
					Icon={<TimePeriodIcon strokeWidth={1.7} />}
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
				<SelectedWebsitesGroup
					show={Boolean(appliedFiltersNames.some((val) => val === 'technology_slugs' || val === 'advancedTechnologies'))}
					filter={appliedFilters['technology_slugs']}
					advancedFilter={appliedFilters['advancedTechnologies']}
					onClose={() => {
						dispatch(resetSingleFilter('technology_slugs'));
						dispatch(resetSingleFilter('advancedTechnologies'));
					}}
					onClick={handleTechClick}
					Icon={<LinkIcon strokeWidth={1.5} />}
				/>
				<WebsitesMenu
					open={
						(Boolean(appliedFilters['technology_slugs']) ||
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
					is_advanced={countryAdvanced}
					is_shortcut={true}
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
					advancedName="languages"
					onClose={() => {
						dispatch(resetSingleFilter('languages'));
						dispatch(resetSingleFilter('advancedLanguages'));
					}}
					onClick={handleLanguageClick}
					Icon={<LanguageIcon strokeWidth={2} />}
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
				<SelectedGeneralGroup
					show={Boolean(appliedFiltersNames.some((val) => val === 'displayFormat' || val === 'advancedDisplayFormats'))}
					filter={appliedFilters['displayFormat']}
					advancedFilter={appliedFilters['advancedDisplayFormats']}
					advancedName="displayFormats"
					onClose={() => {
						dispatch(resetSingleFilter('displayFormat'));
						dispatch(resetSingleFilter('advancedDisplayFormats'));
					}}
					onClick={handleDisplayClick}
					Icon={<DisplayFormatIcon strokeWidth={2} />}
				/>
				<DisplayFormatMenu
					open={
						(Boolean(appliedFilters['displayFormat']) ||
							(Boolean(appliedFilters['advancedDisplayFormats']) && appliedFilters['advancedDisplayFormats'].displayFormats.length > 0)) &&
						display_open
					}
					anchorEl={display_anchorEl}
					handleClose={handleDisplayClose}
					className="!max-h-512"
					anchorOrigin={{
						horizontal: 'left',
						vertical: 'bottom',
					}}
				/>
				<SelectedGeneralGroup
					show={Boolean(appliedFiltersNames.some((val) => val === 'publisherPlatform'))}
					filter={appliedFilters['publisherPlatform']}
					advancedName="publisherPlatform"
					onClose={() => dispatch(resetSingleFilter('publisherPlatform'))}
					onClick={handlePublishClick}
					Icon={<ShopIcon strokeWidth={2} />}
				/>
				<PublisherPlatformMenu
					open={Boolean(appliedFiltersNames.some((val) => val === 'publisherPlatform')) && publish_open}
					anchorEl={publish_anchorEl}
					handleClose={handlePublishClose}
					className="!max-h-512"
					anchorOrigin={{
						horizontal: 'left',
						vertical: 'bottom',
					}}
				/>
				<SelectedCategoryGroup
					show={Boolean(appliedFiltersNames.some((val) => val === 'category_values' || val === 'advancedCategories'))}
					filter={appliedFilters['category_values']}
					advancedFilter={appliedFilters['advancedCategories']}
					className="!max-h-512"
					onClose={() => {
						dispatch(resetSingleFilter('category_values'));
						dispatch(resetSingleFilter('advancedCategories'));
					}}
					onClick={handleCategoryClick}
					Icon={<CursorIcon strokeWidth={2} />}
				/>
				<CategoryMenu
					open={
						(Boolean(appliedFilters['category_values']) ||
							(Boolean(appliedFilters['advancedCategories']) && appliedFilters['advancedCategories'].categories.length > 0)) &&
						category_open
					}
					anchorEl={category_anchorEl}
					handleClose={handleCategoryClose}
					is_advanced={categoryAdvanced}
					is_shortcut={true}
					className="!max-h-512"
					anchorOrigin={{
						horizontal: 'left',
						vertical: 'bottom',
					}}
				/>
				<SelectedGeneralGroup
					show={Boolean(appliedFiltersNames.some((val) => val === 'cta'))}
					filter={appliedFilters['cta']}
					onClose={() => dispatch(resetSingleFilter('cta'))}
					onClick={handleCallClick}
					Icon={<CursorIcon strokeWidth={2} />}
				/>
				<CallToActionMenu
					open={Boolean(appliedFiltersNames.some((val) => val === 'cta')) && call_open}
					anchorEl={call_anchorEl}
					handleClose={handleCallClose}
					className="!max-h-512"
					anchorOrigin={{
						horizontal: 'left',
						vertical: 'bottom',
					}}
				/>
				<SelectedRangeGroup
					hasFilter={Boolean(appliedFiltersNames.some((val) => val === 'duplicates'))}
					noLimit={1000}
					range={appliedFilters['duplicates']}
					onClose={() => dispatch(resetSingleFilter('duplicates'))}
					onClick={handleAdsClick}
					Icon={<CommentIcon strokeWidth={1.8} />}
				/>
				<ActiveAdsMenu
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
					hasFilter={Boolean(appliedFiltersNames.some((val) => val === 'performance'))}
					noLimit={1000}
					range={appliedFilters['performance']}
					onClose={() => dispatch(resetSingleFilter('performance'))}
					onClick={handlePerformanceClick}
					Icon={<PerformanceIcon strokeWidth={1.8} />}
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

				<SelectedRangeGroup
					hasFilter={Boolean(appliedFiltersNames.some((val) => val === 'percentage_change'))}
					noLimit={[1000, 1000000]}
					range={appliedFilters['percentage_change']}
					timePeriod={[adsFilters.timePeriodAds, adsFilters.timePeriodReach]}
					onClose={(idx) => dispatch(resetSingleFilter({field: 'percentage_change', idx}))}
					onClick={handlePercentClick}
					Icon={<CurrentProgressionIcon strokeWidth={2} />}
				/>
				<PercentageFilterMenu
					open={percent_open}
					anchorEl={percent_anchorEl}
					handleClose={handlePercentClose}
					className="!max-h-512"
					anchorOrigin={{
						horizontal: 'left',
						vertical: 'bottom',
					}}
				/>

				<SelectedRangeGroup
					hasFilter={Boolean(appliedFiltersNames.some((val) => val === 'trendFactor'))}
					noLimit={1000}
					range={appliedFilters['trendFactor']}
					onClose={() => dispatch(resetSingleFilter('trendFactor'))}
					onClick={handleTrendClick}
					Icon={<RocketIcon strokeWidth={1.8} />}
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

				<SelectedGeneralGroup
					show={Boolean(appliedFiltersNames.some((val) => val === 'european_targeted'))}
					filter={appliedFilters['european_targeted'] ? ['European'] : []}
					advancedName="european_targeted"
					onClose={() => dispatch(resetSingleFilter('european_targeted'))}
					Icon={<EuropeIcon />}
				/>
				<SelectedRangeGroup
					hasFilter={Boolean(appliedFiltersNames.some((val) => val === 'audienceReach'))}
					noLimit={10000000}
					range={appliedFilters['audienceReach']}
					onClose={() => dispatch(resetSingleFilter('audienceReach'))}
					onClick={handleReachClick}
					Icon={<AudienceReachIcon />}
				/>
				<EuropeanSliderMenu
					open={Boolean(appliedFiltersNames.some((val) => val === 'audienceReach')) && reach_open}
					anchorEl={reach_anchorEl}
					handleClose={handleReachClose}
					className="!max-h-512"
					anchorOrigin={{
						horizontal: 'left',
						vertical: 'bottom',
					}}
					title="Audience reach"
					filterField="audienceReach"
					minVal={0}
					maxVal={10000000}
					noLimit={true}
				/>
				<SelectedGeneralGroup
					show={Boolean(appliedFiltersNames.some((val) => val === 'audienceGender'))}
					filter={appliedFilters['audienceGender']}
					advancedName="audienceGender"
					onClose={() => dispatch(resetSingleFilter('audienceGender'))}
					onClick={handleGenderClick}
					Icon={<AudienceGenderIcon />}
				/>
				<AudienceGenderMenu
					open={Boolean(appliedFiltersNames.some((val) => val === 'audienceGender')) && gender_open}
					anchorEl={gender_anchorEl}
					handleClose={handleGenderClose}
					className="!max-h-512"
					anchorOrigin={{
						horizontal: 'left',
						vertical: 'bottom',
					}}
				/>
				<SelectedRangeGroup
					hasFilter={Boolean(appliedFiltersNames.some((val) => val === 'audienceAge'))}
					range={appliedFilters['audienceAge']}
					noLimit={65}
					onClose={() => dispatch(resetSingleFilter('audienceAge'))}
					onClick={handleAgeClick}
					Icon={<AudienceAgeIcon />}
				/>
				<SliderMenu
					open={age_open}
					anchorEl={age_anchorEl}
					handleClose={handleAgeClose}
					className="!max-h-512"
					anchorOrigin={{
						horizontal: 'left',
						vertical: 'bottom',
					}}
					title="Audience age"
					filterField="audienceAge"
					minVal={13}
					maxVal={65}
					noLimit={true}
				/>

				<SelectedPageDetailGroup
					show={Boolean(
						appliedFiltersNames.some(
							(val) =>
								val === 'pageTotalAds' ||
								val === 'pageUniqueAds' ||
								val === 'pageAverageDuplicates' ||
								val === 'pageLikes' ||
								val === 'pageIGLikes' ||
								val === 'pageAudienceReach' ||
								val === 'pageDateRange',
						),
					)}
					filter={appliedFilters}
					adsFilters={adsFilters}
					onClose={(field) => dispatch(resetSingleFilter(field))}
					onClick={handlePageClick}
					Icon={<PageDetailFilterIcon />}
				/>
				<PageDetailFilterMenu
					open={
						Boolean(
							appliedFiltersNames.some(
								(val) =>
									val === 'pageTotalAds' ||
									val === 'pageUniqueAds' ||
									val === 'pageAverageDuplicates' ||
									val === 'pageLikes' ||
									val === 'pageIGLikes' ||
									val === 'pageAudienceReach' ||
									val === 'pageDateRange',
							),
						) && page_open
					}
					anchorEl={page_anchorEl}
					handleClose={handlePageClose}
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
					onClose={() => dispatch(resetAdvancedSearchFilter())}
					Icon={<SearchIcon />}
				/>
			</StyledBox>
		</Box>
	);
}
