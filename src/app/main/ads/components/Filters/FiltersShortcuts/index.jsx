import {Box, Button} from '@mui/material';
import React, {useRef, useState, useEffect, useCallback, useMemo} from 'react';
import AllFilters from '../AllFilters';
import AddFilter from '../AddFilters';
import WebsiteSC from './WebsiteSC';
import {useSelector} from 'react-redux';
import {selectAdsState} from '../../../store/adsSlice';
import SliderFilterSC from './SliderFilterSC';
import CountriesSC from './CountriesSC';
import LanguagesSC from './LanugagesSC';
import DisplayFormatSC from './DisplayFormatSC';
import PublisherPlatformSC from './PublisherPlatformSC';
import CallToActionSC from './CallToActionSC';
import TimePeriodSC from './TimePeriodSC';
import WebsiteFilter from '../AllFilters/Websites';
import CountriesFilters from '../AllFilters/Countries';
import LanguageFilter from '../AllFilters/Language';
import DisplayFormatFilter from '../AllFilters/DisplayFormat';
import PublisherPlatformFilter from '../AllFilters/PublisherPlatform';
import CallToActionFilter from '../AllFilters/CallToAction';
import TimePeriodFilter from '../AllFilters/TimePeriod';
import SliderFilter from '../AllFilters/Slider';
import {StyledFilterMenu} from 'app/shared-components/StyleMenuComponents';
import {ShortcutsList} from '../util';
import PercentageFilter from '../AllFilters/PercentageChange';
import Presets from 'app/shared-components/Presets/index';
import PageDetailSC from './PageDetailSC';
import PageDetailFilter from '../AllFilters/PageDetail';
import EuropeanFilterSC from './EuropeanFilterSC';
import EuropeanFilter from '../AllFilters/European';
import CategorySC from './CategorySC';
import CategoryFilter from '../AllFilters/Category';
import jwtDecode from 'jwt-decode';
import FilterMenuButton from '../FilterMenu/FilterMenuButton';

const FiltersShortcuts = React.memo(({
	isFilterMenuShow,
	setIsFilterMenuShow
}) => {
	const {shortcutsOrder, shortcutsType, showEuropeFilter} = useSelector(selectAdsState);
	const filterContainerRef = useRef(null);
	const moreButtonRef = useRef(null);

	const [visibleShortcutsList, setVisibleShortcutsList] = useState([]);
	const [showShortcutsList, setShowShortcutsList] = useState([]);
	const [moreShortcutsList, setMoreShortcutsList] = useState([]);

	const accessToken = localStorage.getItem('jwt_access_token');
	const parsedToken = jwtDecode(accessToken);
	const isAdmin = parsedToken.isAdmin;

	const handleResize = () => {
		if (filterContainerRef.current != null) {
			let containerWidth = filterContainerRef.current.getBoundingClientRect().width - 120;
			let totalWidth = 0;
			let newMoreShortcutsList = [];
			let newShowShortcutsList = [];

			visibleShortcutsList.forEach((shortcut) => {
				if (!shortcut) {
					return;
				}
				totalWidth += shortcut.width;
				if (totalWidth >= containerWidth) {
					newMoreShortcutsList.push(shortcut);
				} else {
					newShowShortcutsList.push(shortcut);
				}
			});
			setShowShortcutsList(newShowShortcutsList);
			setMoreShortcutsList(newMoreShortcutsList);
		}
	};

	useEffect(() => {
		if (visibleShortcutsList.length > 0) {
			handleResize();
			window.addEventListener('resize', handleResize);

			return () => {
				window.removeEventListener('resize', handleResize);
			};
		}
	}, [visibleShortcutsList, showEuropeFilter]);

	useEffect(() => {
		setVisibleShortcutsList(
			shortcutsOrder
				.filter(
					(name) =>
						(name.marked === 1 || name.marked === true) && name.filterItemId && shortcutsType.find((item) => item.id == name.filterItemId),
				)
				.map((name) =>
					ShortcutsList.find(
						(shotcut) =>
							name &&
							(shortcutsType.find((item) => item.id === name.filterItemId)?.name.toLowerCase() === shotcut.title.toLowerCase() ||
								shortcutsType.find((item) => item.id === name.filterItemId)?.name.toLowerCase() === shotcut.id.toLowerCase()),
					),
				)
				.filter((item) => item !== undefined),
		);
	}, [shortcutsOrder, shortcutsType]);

	const [anchorEl, setAnchorEl] = useState(null);
	const open = Boolean(anchorEl);

	const handleClick = (event) => {
		setAnchorEl(event.currentTarget);
	};
	const handleClose = () => {
		setAnchorEl(null);
	};

	const [sliderShowIndex, setSliderShowIndex] = useState([-1, -1, -1, -1]);
	const [sliderMoreIndex, setSliderMoreIndex] = useState([-1, -1, -1, -1]);

	const ShowComponentList = useMemo(() => {
		let list = [],
			indexList = [-1, -1, -1, -1];
		showShortcutsList.forEach((item, idx) => {
			const id = item.id;
			if (id === 'category' && isAdmin) {
				list.push(CategorySC);
			} else if (id === 'active ads') {
				indexList[1] = idx;
				list.push(SliderFilterSC);
			} else if (id === 'percentage change') {
				indexList[2] = idx;
				list.push(SliderFilterSC);
			} else if (id === 'trend') {
				indexList[3] = idx;
				list.push(SliderFilterSC);
			} else if (id === 'performance') {
				indexList[4] = idx;
				list.push(SliderFilterSC);
			} else if (id === 'technology') {
				list.push(WebsiteSC);
			} else if (id === 'european filters') {
				list.push(EuropeanFilterSC);
			} else if (id === 'country') {
				list.push(CountriesSC);
			} else if (id === 'language') {
				list.push(LanguagesSC);
			} else if (id === 'display format') {
				list.push(DisplayFormatSC);
			} else if (id === 'publisher platform') {
				list.push(PublisherPlatformSC);
			} else if (id === 'call to action') {
				list.push(CallToActionSC);
			} else if (id === 'creation date') {
				list.push(TimePeriodSC);
			} else if (id === 'page details') {
				list.push(PageDetailSC);
			}
		});
		setSliderShowIndex(indexList);

		return list;
	}, [showShortcutsList]);

	const MoreComponentList = useMemo(() => {
		let list = [],
			indexList = [-1, -1, -1, -1, -1];
		moreShortcutsList.forEach((item, idx) => {
			const id = item.id;
			if (id === 'category' && isAdmin) {
				list.push(CategoryFilter);
			} else if (id === 'active ads') {
				indexList[1] = idx;
				list.push(SliderFilter);
			} else if (id === 'percentage change') {
				indexList[2] = idx;
				list.push(PercentageFilter);
			} else if (id === 'trend') {
				indexList[3] = idx;
				list.push(SliderFilter);
			} else if (id === 'performance') {
				indexList[4] = idx;
				list.push(SliderFilter);
			} else if (id === 'technology') {
				list.push(WebsiteFilter);
			} else if (id === 'european filters') {
				list.push(EuropeanFilter);
			} else if (id === 'country') {
				list.push(CountriesFilters);
			} else if (id === 'language') {
				list.push(LanguageFilter);
			} else if (id === 'display format') {
				list.push(DisplayFormatFilter);
			} else if (id === 'publisher platform') {
				list.push(PublisherPlatformFilter);
			} else if (id === 'call to action') {
				list.push(CallToActionFilter);
			} else if (id === 'creation date') {
				list.push(TimePeriodFilter);
			} else if (id === 'page details') {
				list.push(PageDetailFilter);
			}
		});
		setSliderMoreIndex(indexList);

		return list;
	}, [moreShortcutsList]);

	return (
		<Box className="flex items-center flex-1 pt-7">
			<FilterMenuButton isFilterMenuShow={isFilterMenuShow} setIsFilterMenuShow={setIsFilterMenuShow} />
			<Presets page="ads" setIsFilterMenuShow={setIsFilterMenuShow} />
		</Box>
	);
});

export default FiltersShortcuts;
