import {Box, Button} from '@mui/material';
import React, {useState, useRef, useEffect} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import AllFilters from '../AllFilters';
import AddFilter from '../AddFilters';
import WebsiteSC from './WebsiteSC';
import {selectPagesData} from '../../../store/pagesSlice';
import TrendFactorSC from './TrendFactorSC';
import PerformanceSC from './PerformanceSC';
import UniqueAdsSC from './UniqueAdsSC';
import AdsSC from './AdsSC';
import AverageDuplicationSC from './AverageDuplicationSC';
import PercentageChangeSC from './PercentageChangeSC';
import AudienceReachSC from './AudienceReachSC';
import FacebookLikesSC from './FacebookLikesSC';
import InstaFollowersSC from './InstaFollowersSC';
import CountriesSC from './CountriesSC';
import LanguagesSC from './LanguagesSC';
import TimePeriodSC from './TimePeriodSC';
import EuropeanTargetedSC from './EuropeanTargetedSC';
import {useUpdatePageShortcutsMutation} from '../../../api';
import {DragDropContext, Droppable, Draggable} from 'react-beautiful-dnd';
import OutsideClickHandler from 'react-outside-click-handler';
import AdsFilter from '../AllFilters/Ads';
import InstaFollowersFilter from '../AllFilters/InstaFollowers';
import UniqueAdsFilter from '../AllFilters/UniqueAdsFilter';
import AverageDuplication from '../AllFilters/AverageDuplication';
import PercentageChangeFilter from '../AllFilters/PercentageChange';
import TrendFactorFilter from '../AllFilters/TrendFactor';
import PerformanceFilter from '../AllFilters/Performance';
import WebsiteFilter from '../AllFilters/Websites';
import AudienceReachFilter from '../AllFilters/AudienceReach';
import CountriesFilters from '../AllFilters/Countries';
import LanguageFilter from '../AllFilters/Language';
import FacebookLikesFilter from '../AllFilters/FacebookLikes';
import TimePeriodFilter from '../AllFilters/TimePeriod';
import {StyledFilterMenu} from 'app/shared-components/StyleMenuComponents';
import EuropeanTargetedFilter from '../AllFilters/EuropeanTargeted';
import {filterUpdatedValuesExt} from 'app/utils/index';
import {pageInitialState, selectPagesFilter} from '../../../store/filterSlice';
import Presets from 'app/shared-components/Presets/index';

const shotcutsList = [
	{
		id: 'ads',
		label: 'Ads',
		Component: AdsSC,
		MoreComponent: AdsFilter,
		width: 90,
	},
	{
		id: 'uniqueAds',
		label: 'Unique Ads',
		Component: UniqueAdsSC,
		MoreComponent: UniqueAdsFilter,
		width: 130,
	},
	{
		id: 'pagesAverageDuplicates',
		label: 'Average duplicates',
		Component: AverageDuplicationSC,
		MoreComponent: AverageDuplication,
		width: 174,
	},
	// {
	//   id: "percentageChange",
	//   label: "Percentage change",
	//   Component: PercentageChangeSC,
	//   MoreComponent: PercentageChangeFilter,
	//   width: 172,
	// },
	{
		id: 'trendFactor',
		label: 'Trend',
		Component: TrendFactorSC,
		MoreComponent: TrendFactorFilter,
		width: 98,
	},
	{
		id: 'performance',
		label: 'Performance',
		Component: PerformanceSC,
		MoreComponent: PerformanceFilter,
		width: 138,
	},
	{
		id: 'technologySlugs',
		advancedId: 'advancedTechnologies',
		label: 'Technology',
		Component: WebsiteSC,
		MoreComponent: WebsiteFilter,
		width: 146,
	},
	{
		id: 'audienceReach',
		label: 'Audience reach',
		Component: AudienceReachSC,
		MoreComponent: AudienceReachFilter,
		width: 156,
	},
	{
		id: 'countries',
		advancedId: 'advancedCountries',
		label: 'Country',
		Component: CountriesSC,
		MoreComponent: CountriesFilters,
		width: 102,
	},
	{
		id: 'languages',
		advancedId: 'advancedLanguages',
		label: 'Language',
		Component: LanguagesSC,
		MoreComponent: LanguageFilter,
		width: 124,
	},

	{
		id: 'pageLikes',
		label: 'Facebook likes',
		Component: FacebookLikesSC,
		MoreComponent: FacebookLikesFilter,
		width: 152,
	},
	{
		id: 'pageIgFollowers',
		label: 'Instagram followers',
		Component: InstaFollowersSC,
		MoreComponent: InstaFollowersFilter,
		width: 180,
	},
	{
		id: 'dateRange',
		label: 'Creation Date',
		Component: TimePeriodSC,
		MoreComponent: TimePeriodFilter,
		width: 136,
	},
	{
		id: 'eu only',
		label: 'European Targeted',
		Component: EuropeanTargetedSC,
		MoreComponent: EuropeanTargetedFilter,
		width: 160,
	},
];

export default function FiltersShotcuts({isFilterMenuShow, setIsFilterMenuShow}) {
	const dispatch = useDispatch();

	const {filtersShotcuts, shotcutsType, showEuropeFilter} = useSelector(selectPagesData);

	const filterContainerRef = useRef(null);

	const [anchorEl, setAnchorEl] = useState(null);
	const open = Boolean(anchorEl);

	const [appliedFiltersNames, setAppliedFiltersNames] = useState([]);
	const pagesFilters = useSelector(selectPagesFilter);

	const [visibleShortcutsList, setVisibleShortcutsList] = useState([]);
	const [showShortcutsList, setShowShortcutsList] = useState([]);
	const [moreShortcutsList, setMoreShortcutsList] = useState([]);

	const handleResize = () => {
		if (filterContainerRef.current) {
			let containerWidth = filterContainerRef.current.getBoundingClientRect().width - 100;
			let totalWidth = 0;
			let newShowShortcuts = [];
			let newMoreShortcuts = [];

			for (let i = 0; i < visibleShortcutsList.length; i++) {
				if (!showEuropeFilter && visibleShortcutsList[i].id.indexOf('audience') >= 0) {
					continue;
				}
				totalWidth += visibleShortcutsList[i].width;
				if (totalWidth >= containerWidth) {
					newMoreShortcuts.push(visibleShortcutsList[i]);
				} else {
					newShowShortcuts.push(visibleShortcutsList[i]);
				}
			}

			setMoreShortcutsList(newMoreShortcuts);
			setShowShortcutsList(newShowShortcuts);
		}
	};

	useEffect(() => {
		setVisibleShortcutsList(
			filtersShotcuts
				.filter((name) => name[1] && shotcutsType.find((item) => item.id == name[0]))
				.map((name) =>
					shotcutsList.find(
						(shotcut) =>
							name &&
							(shotcutsType.find((item) => item.id === name[0])?.name.toLowerCase() === shotcut.label.toLowerCase() ||
								shotcutsType.find((item) => item.id === name[0])?.name.toLowerCase() === shotcut.id.toLowerCase()),
					),
				)
				.filter((item) => item !== undefined),
		);
	}, [filtersShotcuts, shotcutsType]);

	useEffect(() => {
		const af = filterUpdatedValuesExt(pageInitialState, pagesFilters, [
			'sortBy',
			'sortDirection',
			'rowsPerPage',
			'favoritesOnly',
			'hiddenAdsOnly',
			'page',
			'searchText',
		]);
		setAppliedFiltersNames(Object.keys(af));
	}, [pagesFilters]);

	const handleClick = (event) => {
		setAnchorEl(event.currentTarget);
	};
	const handleClose = () => {
		setAnchorEl(null);
	};

	useEffect(() => {
		if (visibleShortcutsList.length > 0) {
			handleResize();
			window.addEventListener('resize', handleResize);

			return () => {
				window.removeEventListener('resize', handleResize);
			};
		}
	}, [visibleShortcutsList]);

	return (
		<Box className="flex items-center">
			<AllFilters isFilterMenuShow={isFilterMenuShow} setIsFilterMenuShow={setIsFilterMenuShow} />
			<Presets page="page" setIsFilterMenuShow={setIsFilterMenuShow} />
		</Box>
	);
}
