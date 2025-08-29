import React, {useEffect, useState} from 'react';
import {Box, Button, Divider, styled} from '@mui/material';
import {StyledMenu} from 'app/shared-components/StyleMenuComponents';
import {useDispatch, useSelector} from 'react-redux';

import {DragDropContext, Droppable, Draggable} from 'react-beautiful-dnd';
import {ItemCheckedIcon, ItemUncheckedIcon, MovableIcon, PlusIcon} from 'app/shared-components/svgs';
import {selectAdsState, applyShortcutsOrder} from '../../../store/adsSlice';
import {useUpdateAdsShortcutsMutation} from '../../../api';
import {adsFilterInitialState, selectAdsFilters} from '../../../store/filterSlice';
import {filterUpdatedValuesExt, isDarkMode} from 'app/utils/index';
import {FilterList, ThemeColor} from '../util';
import StyledButton from 'app/shared-components/StyledButton';
import {useTheme} from '@mui/material/styles';
import jwtDecode from 'jwt-decode';

const StyledBox = styled(Box)(({theme}) => ({
	'& .tooltip': {
		padding: '8px 8px 4px 8px',
	},
	'& .filter-item': {
		'& .moveable': {
			paddingTop: 6,
			marginTop: 4,
			marginLeft: 7,
		},
		'& .info': {
			padding: '6px 8px 6px 8px',
			'& .icon': {
				paddingTop: 3,
				marginRight: 8,
			},
			'& .icon.technology': {
				paddingTop: 5,
			},
			'& .title': {
				width: 200,
				fontWeight: 500,
				fontSize: 14,
			},
			'& .checkbox': {
				paddingTop: 3,
			},
		},
		'&.eu-only': {
			borderTop: '1px solid #DCDCE5',
			borderBottom: '1px solid #DCDCE5',
			'& .sub-eu-only .title': {
				fontSize: 12,
			},
		},
	},
}));

export default function AddFilter() {
	const dispatch = useDispatch();
	const {shortcutsType, shortcutsOrder, showEuropeFilter} = useSelector(selectAdsState);
	const [updateAddShortcuts, {}] = useUpdateAdsShortcutsMutation();

	const [shortOrder, setShortOrder] = useState([]);
	const [checkedFilters, setCheckedFilters] = useState([]); // checked filter id list
	const [anchorEl, setAnchorEl] = useState(null);
	const open = Boolean(anchorEl);
	const theme = useTheme();
	const accessToken = localStorage.getItem('jwt_access_token');
	const parsedToken = jwtDecode(accessToken);
	const isAdmin = parsedToken.isAdmin;

	const adsFilters = useSelector(selectAdsFilters);
	const [appliedFiltersNames, setAppliedFiltersNames] = useState([]);
	useEffect(() => {
		const af = filterUpdatedValuesExt(adsFilterInitialState, adsFilters, [
			'sortBy',
			'sortDirection',
			'rowsPerPage',
			'favoritesOnly',
			'hiddenAdsOnly',
			'page',
			'searchText',
		]);
		setAppliedFiltersNames(Object.keys(af));
	}, [adsFilters]);

	const handleClick = (event) => {
		setAnchorEl(event.currentTarget);
	};
	const handleClose = () => {
		setAnchorEl(null);
	};
	const handleApplyShortcut = () => {
		let newShortOrderList = [],
			paramOrderList = [];
		shortOrder.forEach((shortcut, idx) => {
			newShortOrderList.push({
				filterItemId: shortcut.id,
				marked: checkedFilters.indexOf(shortcut.key) >= 0,
			});
			paramOrderList.push([shortcut.id, checkedFilters.indexOf(shortcut.key) >= 0]);
		});

		dispatch(applyShortcutsOrder(newShortOrderList));
		updateAddShortcuts({meta_ad_filter_items: paramOrderList});

		setAnchorEl(null);
	};

	React.useEffect(() => {
		// sort filters as shortcutsOrder

		let drawFilters = [];
		if (shortcutsType.length > 0) {
			drawFilters = shortcutsOrder.map((shortcut) => {
				let filterInfo = shortcutsType.find((filter) => filter.id === shortcut.filterItemId);
				if (!filterInfo) return null;
				let filterInfoExtra = FilterList.find((filter) => filter.key?.toLowerCase() === filterInfo.name?.toLowerCase());
				let filter = {
					...filterInfo,
					...filterInfoExtra,
					id: shortcut.filterItemId,
					checked: shortcut.marked,
				};
				return filter;
			});
			// remove null values
			drawFilters = drawFilters.filter((filter) => filter !== null && filter.key !== undefined);

			// add newly filter item
			FilterList.forEach((filter) => {
				if (!drawFilters.some((drawFilter) => drawFilter.key && drawFilter.key?.toLowerCase() === filter.key?.toLowerCase())) {
					let filterInfo = shortcutsType.find((filterType) => filterType.name?.toLowerCase() === filter.key?.toLowerCase());
					drawFilters.push({...filter, ...filterInfo});
				}
			});
		}

		setShortOrder(drawFilters);

		// set checked shortcut
		let checkedShortcuts = drawFilters.filter((filter) => filter.checked).map((filter) => filter.name.toLowerCase());
		setCheckedFilters(checkedShortcuts);
	}, [shortcutsType, shortcutsOrder]);

	const onDragEnd = (result) => {
		const {destination, source} = result;
		if (!destination) {
			return;
		}

		if (destination.index === source.index) {
			return;
		}

		let newShortcutsOrder = [...shortOrder];
		let srcIdx = result.source.index,
			destIdx = result.destination.index;
		let moveShotcut = newShortcutsOrder.splice(srcIdx, 1);
		newShortcutsOrder.splice(destIdx, 0, ...moveShotcut);

		setShortOrder(newShortcutsOrder);
	};

	const onClickCheck = (filter) => {
		let newFilter = [...checkedFilters];
		if (checkedFilters.indexOf(filter.key) >= 0) {
			newFilter.splice(newFilter.indexOf(filter.key), 1);
		} else {
			newFilter.push(filter.key);
		}

		setCheckedFilters(newFilter);
	};

	return (
		<Box>
			<Button
				id="add-filters-button"
				aria-controls={open ? 'add-filter-menu' : undefined}
				aria-haspopup="true"
				aria-expanded={open ? 'true' : undefined}
				onClick={handleClick}
				color="primary"
				variant="contained"
				sx={{
					background: isDarkMode() ? '#1D1D26 !important' : '#ECEFF5 !important',
				}}
				style={{minWidth: 'fit-content', padding: '6px 8px'}}
			>
				<PlusIcon stroke={theme.palette.text.primary} />
			</Button>
			<StyledMenu
				id="add-filter-menu"
				anchorEl={anchorEl}
				open={open}
				onClose={handleClose}
				MenuListProps={{
					'aria-labelledby': 'add-filter-button',
				}}
			>
				<DragDropContext onDragEnd={onDragEnd}>
					<Droppable droppableId="droppable">
						{(provided) => {
							return (
								<StyledBox {...provided.droppableProps} ref={provided.innerRef} className="droppable-box">
									<div className="flex tooltip">
										<div className="flex-1 text-10">Order on shortcuts panel</div>
										<div className="text-10">Visible</div>
									</div>
									{shortOrder
										.filter((item) => isAdmin || item?.key !== 'category')
										.map((filter, key) => {
											return (
												<Draggable key={filter.key} draggableId={filter.key} index={key}>
													{(provided) => {
														const IconComponent = filter.icon;
														return (
															<div
																ref={provided.innerRef}
																{...provided.draggableProps}
																{...provided.dragHandleProps}
																className={'filter-item ' + filter.key?.split(' ').join('-')}
																onClick={() => onClickCheck(filter)}
															>
																<Box key={key} className={'flex sub-' + filter.key?.split(' ').join('-')}>
																	<Box className="moveable">
																		<MovableIcon />
																	</Box>
																	<Box className="flex flex-1 info">
																		<Box className={'icon ' + filter.key}>
																			<IconComponent size="14" stroke={ThemeColor('primary')} />
																		</Box>
																		<div className="flex-1 title">{filter.title}</div>
																		<Box className="checkbox">
																			{checkedFilters.indexOf(filter.key) >= 0 && <ItemCheckedIcon />}
																			{checkedFilters.indexOf(filter.key) < 0 && <ItemUncheckedIcon />}
																		</Box>
																	</Box>
																</Box>
															</div>
														);
													}}
												</Draggable>
											);
										})}
									{provided.placeholder}
								</StyledBox>
							);
						}}
					</Droppable>
				</DragDropContext>
				<Divider />
				<Box className="flex items-center justify-between p-12 space-x-8">
					<StyledButton fullWidth color="primary" variant="contained" className="btn-default" onClick={handleClose}>
						Cancel
					</StyledButton>
					<Button color="cta" variant="contained" fullWidth onClick={handleApplyShortcut}>
						Apply
					</Button>
				</Box>
			</StyledMenu>
		</Box>
	);
}
