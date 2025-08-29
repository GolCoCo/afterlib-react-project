import {createSlice} from '@reduxjs/toolkit';
import {
	LinkIcon,
	CountryIcon,
	RocketIcon,
	PerformanceIcon,
	DuplicationIcon,
	UniqueIcon,
	FacebookIconAds,
	InstagramIcon,
	TimePeriodIcon,
	SocialIcon,
	ReachIcon,
	DupIcon,
} from 'app/shared-components/svgs';

const pagesSlice = createSlice({
	name: 'pages-slice',
	initialState: {
		pages: undefined,
		filtersShotcuts: [],
		shotcutsType: [],
		savedPages: [],
		hiddenPages: [],
		showSortLabel: false,
		// presets list
		presets: [],
		isPageLoading: false,
		visibleCols: [
			{
				accessor: 'pageName',
				label: 'Page',
				disabled: true,
				visible: true,
				icon: SocialIcon,
			},
			{
				accessor: 'technologySlugs',
				label: 'Technology',
				disabled: false,
				visible: true,
				icon: LinkIcon,
			},
			{
				accessor: 'countries',
				label: 'Countries',
				disabled: false,
				visible: true,
				icon: CountryIcon,
			},
			{
				accessor: 'trendFactor',
				label: 'Trend',
				disabled: false,
				visible: true,
				icon: RocketIcon,
			},
			{
				accessor: 'performance',
				label: 'Performance',
				disabled: false,
				visible: true,
				icon: PerformanceIcon,
			},
			{
				accessor: 'audienceReach',
				label: 'Reach & change',
				disabled: false,
				visible: true,
				icon: ReachIcon,
			},
			{
				accessor: 'adsTotalDuplicates',
				label: 'Ads & change',
				disabled: false,
				visible: true,
				icon: DuplicationIcon,
			},
			{
				accessor: 'adsAmount',
				label: 'Unique ads & change',
				disabled: false,
				visible: true,
				icon: UniqueIcon,
			},
			{
				accessor: 'averageDuplicates',
				label: 'Average duplicates',
				disabled: false,
				visible: true,
				icon: DupIcon,
			},
			{
				accessor: 'pageLikes',
				label: 'Page likes',
				disabled: false,
				visible: true,
				icon: FacebookIconAds,
			},
			{
				accessor: 'pageIgFollowers',
				label: 'Instagram followers',
				disabled: false,
				visible: true,
				icon: InstagramIcon,
			},
			{
				accessor: 'pageCreatedAt',
				label: 'Creation date',
				disabled: false,
				visible: true,
				icon: TimePeriodIcon,
			},
		],
		// european filter
		showEuropeFilter: true,
		showUpgradePlanModal: false,

		isFirstSetDatePeriod: true,

		isShowGridList: false,
		pagesCheckedList: [],
		cardData: [],
		cardFilter: {
			Page: true,
			Unique: true,
			Total: true,
			Ads: true,
			Media: true,
			Category: true,
			Creation: true,
			Facebook: true,
			Instagram: true,
		},
		pagesHistory: [],
		isSeeAllAds: false,
		isShowPresets: false,
	},
	reducers: {
		setPagesData: (state, {payload}) => {
			state.pages = payload;
		},
		setIsPageLoading: (state, {payload}) => {
			state.isPageLoading = payload;
			return state;
		},
		toggleSavePages: (state, {payload}) => {
			if (!state.savedPages.includes(payload)) {
				state.savedPages = [...state.savedPages, payload];
				return state;
			} else if (state.savedPages.includes(payload)) {
				const filteredPages = state.savedPages.filter((val) => val !== payload);
				state.savedPages = filteredPages;
				return state;
			}
			return state;
		},
		toggleHiddenPages: (state, {payload}) => {
			if (!state.hiddenPages.includes(payload)) {
				state.hiddenPages = [...state.hiddenPages, payload];
				return state;
			} else if (state.hiddenPages.includes(payload)) {
				const filteredPages = state.hiddenPages.filter((val) => val !== payload);
				state.hiddenPages = filteredPages;
				return state;
			}
			return state;
		},
		setSavedPages: (state, {payload}) => {
			state.savedPages = payload || [];
			return state;
		},
		setHiddenPages: (state, {payload}) => {
			state.hiddenPages = payload || [];
			return state;
		},
		setVisibleCols: (state, {payload}) => {
			state.visibleCols = payload.slice();
			return state;
		},
		applyFilterShotcut: (state, {payload}) => {
			if (Array.isArray(payload)) {
				state.filtersShotcuts = payload;
				return;
			}
			return state;
		},
		applyShotcutsType: (state, {payload}) => {
			if (Array.isArray(payload)) {
				state.shotcutsType = payload;
				return;
			}
			return state;
		},
		setShowSortLabel: (state, {payload}) => {
			state.showSortLabel = payload;
			return state;
		},
		setPresets: (state, {payload}) => {
			state.presets = payload;
		},
		setShowEuropeFilter: (state, {payload}) => {
			state.showEuropeFilter = payload;
			return state;
		},
		setShowUpgradePlanModal: (state, {payload}) => {
			state.showUpgradePlanModal = payload;
			return state;
		},
		setFirstSetDatePeriod: (state, {payload}) => {
			state.isFirstSetDatePeriod = payload;
			return state;
		},

		changeIsShowGridList: (state, {payload}) => {
			state.isShowGridList = payload;
			return state;
		},
		changeIsShowPresets: (state, {payload}) => {
			state.isShowPresets = payload;
			return state;
		},

		savePagesCheckedList: (state, {payload}) => {
			state.pagesCheckedList = payload;
		},
		saveCardData: (state, {payload}) => {
			state.cardData = payload;
		},
		saveCardFilter: (state, {payload}) => {
			state.cardFilter = payload;
			return state;
		},
		savePagesHistory: (state, {payload}) => {
			state.pagesHistory = payload;
		},

		changeIsSeeAllAds: (state, {payload}) => {
			state.isSeeAllAds = payload;
			return state;
		},
	},
});

export const selectPagesData = (state) => state.pagesStore;
export const {
	setPagesData,
	applyFilterShotcut,
	applyShotcutsType,
	setSavedPages,
	setHiddenPages,
	toggleSavePages,
	toggleHiddenPages,
	setPresets,
	setShowEuropeFilter,
	setVisibleCols,
	setShowUpgradePlanModal,
	setShowSortLabel,
	setIsPageLoading,
	setFirstSetDatePeriod,
	changeIsShowGridList,
	changeIsShowPresets,
	savePagesCheckedList,
	saveCardData,
	saveCardFilter,
	savePagesHistory,
	changeIsSeeAllAds,
} = pagesSlice.actions;

export default pagesSlice.reducer;
