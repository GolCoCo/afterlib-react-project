import React, {useEffect, useState} from 'react';
import {Box, Button, Divider, Typography, styled} from '@mui/material';
import {useTheme} from '@mui/material/styles';
import {
	DragDropIcon,
	CurrentProgressionIcon,
	AverageIcon,
	ReachIcon,
	EuropeIcon,
	CountryIcon,
	DuplicationIcon,
	FacebookIconAds,
	LanguageIcon,
	InstagramIcon,
	LinkIcon,
	PerformanceIcon,
	FilterBarsIcon,
	RocketIcon,
	ShopIcon,
	TimePeriodIcon,
	UniqueIcon,
	PlusIcon,
} from 'app/shared-components/svgs';
import {StyledMenu, StyledMenuItem} from 'app/shared-components/StyleMenuComponents';
import StyledCheckBox from 'app/shared-components/StyledCheckbox';
import StyledIcon from 'app/shared-components/StyledIcon';
import {useDispatch, useSelector} from 'react-redux';
import {selectPagesData, applyFilterShotcut} from '../../../store/pagesSlice';
import {useUpdatePageShortcutsMutation} from '../../../api';
import {DragDropContext, Draggable, Droppable} from 'react-beautiful-dnd';
import {pageInitialState, selectPagesFilter} from '../../../store/filterSlice';
import {filterUpdatedValuesExt} from 'app/utils/index';

const filterList = [
	{
		id: 1,
		value: 'ads',
		label: 'Ads',
		icon: DuplicationIcon,
	},
	{
		id: 2,
		value: 'uniqueAds',
		label: 'Unique Ads',
		icon: UniqueIcon,
	},
	{
		id: 3,
		value: 'pagesAverageDuplicates',
		label: 'Average duplicates',
		icon: AverageIcon,
	},
	// {
	//   id: 4,
	//   value: "percentageChange",
	//   label: "Percentage change",
	//   icon: CurrentProgressionIcon,
	// },
	{
		id: 5,
		value: 'trendFactor',
		label: 'Trend',
		icon: RocketIcon,
	},
	{
		id: 6,
		value: 'performance',
		label: 'Performance',
		icon: PerformanceIcon,
	},

	{
		id: 7,
		value: 'technologySlugs',
		advancedValue: 'advancedTechnologies',
		label: 'Technology',
		icon: LinkIcon,
	},

	{
		id: 8,
		value: 'audienceReach',
		label: 'Audience reach',
		icon: ReachIcon,
	},
	// {
	//   id: 9,
	//   value: "eu only",
	//   label:
	//     "This filter is tied to European region-targeted pages, giving results solely on European countries",
	//   icon: EuropeIcon,
	// },

	{
		id: 10,
		value: 'countries',
		advancedValue: 'advancedCountries',
		label: 'Country',
		icon: CountryIcon,
	},
	{
		id: 11,
		value: 'languages',
		advancedValue: 'advancedLanguages',
		label: 'Language',
		icon: LanguageIcon,
	},

	{
		id: 12,
		value: 'pageLikes',
		label: 'Facebook likes',
		icon: FacebookIconAds,
	},
	{
		id: 13,
		value: 'pageIgFollowers',
		label: 'Instagram followers',
		icon: InstagramIcon,
	},
	{
		id: 14,
		value: 'dateRange',
		label: 'Creation Date',
		icon: TimePeriodIcon,
	},
];

const StyledButton = styled(Button)(({theme}) => ({
	minWidth: '32px',
	padding: '6px',
	'&:hover, &:active, &:focus': {
		background: theme.palette.background.bg_5,
	},
}));

export default function AddFilter() {
	const {filtersShotcuts, shotcutsType, showEuropeFilter} = useSelector(selectPagesData);
	const pageShotcutsType = shotcutsType.filter((shortcut) => shortcut.libraryCategory === 'Meta Page');
	const dispatch = useDispatch();
	const theme = useTheme();
	const [updateAddShortcuts, {}] = useUpdatePageShortcutsMutation();
	const [appliedFiltersNames, setAppliedFiltersNames] = useState([]);
	const pagesFilters = useSelector(selectPagesFilter);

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

	const [shotcuts, setShotcuts] = useState(
		filtersShotcuts && filtersShotcuts.length > 0 ? filtersShotcuts : [...pageShotcutsType.map((item) => [item.id, false])],
	);

	const [anchorEl, setAnchorEl] = useState(null);
	const open = Boolean(anchorEl);
	const handleClick = (event) => {
		setAnchorEl(event.currentTarget);
		setShotcuts(filtersShotcuts && filtersShotcuts.length > 0 ? filtersShotcuts : [...pageShotcutsType.map((item) => [item.id, false])]);
	};
	const handleClose = () => {
		setAnchorEl(null);
		setShotcuts(filtersShotcuts && filtersShotcuts.length > 0 ? filtersShotcuts : [...pageShotcutsType.map((item) => [item.id, false])]);
	};
	const toggleShotcut = (id) => {
		setShotcuts((prevState) => {
			return prevState.length == 0
				? [...pageShotcutsType.map((state) => [state.id, state.id == id ? true : false])]
				: [...prevState.map((state) => [state[0], state[0] == id ? !state[1] : state[1]])];
		});
	};

	useEffect(() => {
		if (filtersShotcuts.length > 0) setShotcuts(filtersShotcuts);
	}, [filtersShotcuts]);

	const onDragEnd = (result) => {
		if (!result.destination) {
			return;
		}

		const newShotcuts = Array.from(shotcuts);
		const [reorderedItem] = newShotcuts.splice(result.source.index, 1);
		newShotcuts.splice(result.destination.index, 0, reorderedItem);

		setShotcuts(newShotcuts);
	};

	return (
		<>
			<StyledButton
				id="all-filters-button"
				aria-controls={open ? 'basic-menu' : undefined}
				aria-haspopup="true"
				aria-expanded={open ? 'true' : undefined}
				onClick={handleClick}
				color="primary"
				variant="contained"
			>
				<PlusIcon stroke={theme.palette.text.primary} />
			</StyledButton>
			<StyledMenu
				id="add-filter-menu"
				anchorEl={anchorEl}
				open={open}
				onClose={handleClose}
				MenuListProps={{
					'aria-labelledby': 'add-filter-button',
				}}
				sx={{maxWidth: 282}}
			>
				<DragDropContext onDragEnd={onDragEnd}>
					<Droppable droppableId="filterList">
						{(provided) => (
							<div ref={provided.innerRef} {...provided.droppableProps}>
								<Box className={`flex items-center justify-between h-32 px-12`}>
									<Typography className="text-10" color="text.secondary">
										<span>Order on shortcuts panel</span>
									</Typography>
									<Typography className="text-10" color="text.secondary">
										<span>Visible</span>
									</Typography>
								</Box>
								{shotcuts.map((shotcut, index) => {
									const filter = filterList.find(
										(item) =>
											item.label.toLowerCase() == shotcutsType.find((label) => label.id == shotcut[0])?.name.toLowerCase() ||
											item.value.toLowerCase() == shotcutsType.find((label) => label.id == shotcut[0])?.name.toLowerCase(),
									);
									if (filter === undefined || (!showEuropeFilter && filter.value.toLowerCase().indexOf('audience') >= 0)) return undefined;
									return (
										<Draggable key={shotcut[0]} draggableId={shotcut[0]} index={index}>
											{(provided) => (
												<div ref={provided.innerRef} {...provided.draggableProps}>
													<StyledMenuItem
														className={`flex items-center justify-between pl-6 ${filter.value == 'eu only' ? 'h-auto' : 'h-28'}`}
														onClick={() => toggleShotcut(shotcut[0])}
														style={{
															whiteSpace: 'normal',
															wordWrap: 'break-word',
															lineHeight: '1.2',
															fontSize: filter.value == 'eu only' ? 12 : null,
														}}
													>
														<Box className={`flex space-x-10 ${filter.value == 'eu only' ? '' : 'items-center'}`} {...provided.dragHandleProps}>
															<span className="w-20">
																<DragDropIcon />
															</span>
															<StyledIcon active={appliedFiltersNames.includes(filter.value) || appliedFiltersNames.includes(filter.advancedValue)}>
																<filter.icon stroke={theme.palette.text.primary} />
															</StyledIcon>

															<span>{filter.label}</span>
														</Box>
														<Box>
															<StyledCheckBox checked={shotcut[1]} />
														</Box>
													</StyledMenuItem>
												</div>
											)}
										</Draggable>
									);
								})}
							</div>
						)}
					</Droppable>
				</DragDropContext>
				<Box className="flex items-center justify-between space-x-8 p-12">
					<Divider />
					<Button
						fullWidth
						color="primary"
						variant="contained"
						onClick={() => {
							handleClose();
						}}
					>
						Cancel
					</Button>
					<Button
						color="cta"
						variant="contained"
						fullWidth
						onClick={() => {
							dispatch(applyFilterShotcut(shotcuts));
							updateAddShortcuts({meta_page_filter_items: shotcuts});
							setAnchorEl(null);
						}}
					>
						Apply
					</Button>
				</Box>
			</StyledMenu>
		</>
	);
}
