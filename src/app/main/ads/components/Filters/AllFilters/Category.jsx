import React, {useState, useEffect, useRef} from 'react';
import {Box, Button, Divider, styled, Typography, useMediaQuery, useTheme} from '@mui/material';
import {ArrowForwardIcon, CursorFilterIcon, CursorIcon, GoBackIcon, TeamIcon, InfoIcon, CloseIcon} from 'app/shared-components/svgs';
import {HoverMenu, StyledMenuItem, StyledScrollBox} from 'app/shared-components/StyleMenuComponents';
import {ThemeColor, categoryList} from '../util';
import StyledCheckBox from 'app/shared-components/StyledCheckbox';
import {useDispatch, useSelector} from 'react-redux';
import StyledSearch from 'app/shared-components/StyledSearch';
import {selectAdsFilters, setCategoryFilter, setAdvancedFilter, setAdvancedScopeFilter} from '../../../store/filterSlice';

import StyledHoverMenu from 'app/shared-components/StyledHoverMenu';
import jwtDecode from 'jwt-decode';
import StyledIcon from 'app/shared-components/StyledIcon';
import {selectUser} from 'app/store/userSlice';
import {setShowUpgradePlanModal} from '../../../store/adsSlice';
import {maxWidth} from '@mui/system';

import {isV1User} from 'app/utils/index';
import {ComingSoonTooltip} from 'app/shared-components/StyledTooltip';
import {useNavigate} from 'react-router-dom';
import StyledBackIcon from 'app/shared-components/StyledBackIcon';
import StyledButton from 'app/shared-components/StyledPaddingAdvancedFilterButton';
import StyledBox from 'app/shared-components/StyledPaletteBox';
import btnStyle from 'app/shared-components/PrimaryButtonStyle';

const CategoryMenuItem = ({category, disabled, category_values, isAdvanced, advancedCategories, dispatchScope}) => {
	const {plan} = useSelector(selectUser);
	const [showUpgrade, setShowUpgrade] = useState(false);

	const dispatch = useDispatch();
	const them = useTheme();
	const navigate = useNavigate();

	const handleClickItem = () => {
		if (isAdvanced || disabled) return;
		dispatch(setCategoryFilter(category.value));
	};

	return (
		<StyledMenuItem
			className={`flex items-center justify-between h-32 mx-0 ${disabled ? 'opacity-80' : ''}`}
			disabled={isAdvanced && disabled}
			onClick={handleClickItem}
		>
			<Box className="flex items-center space-x-12">
				<span>{category.label}</span>
			</Box>
			{isAdvanced && (
				<Box className={`flex justify-between`}>
					<StyledCheckBox
						checked={advancedCategories.some((val) => val[0] === category.value && val[1] === 'include')}
						onChange={() => {
							{
								if (!disabled) {
									dispatch(
										setAdvancedFilter({
											name: 'advancedCategories',
											subname: 'categories',
											value: [category.value, 'include'],
										}),
									);
									dispatchScope();
								}
							}
						}}
						className="px-0 min-w-40"
					/>

					<StyledCheckBox
						checked={advancedCategories.some((val) => val[0] === category.value && val[1] === 'exclude')}
						onChange={() => {
							{
								if (!disabled) {
									dispatch(
										setAdvancedFilter({
											name: 'advancedCategories',
											subname: 'categories',
											value: [category.value, 'exclude'],
										}),
									);
									dispatchScope();
								}
							}
						}}
						className="px-0 min-w-40"
					/>
				</Box>
			)}
			{!isAdvanced && (
				<Box className={`flex justify-between`}>
					<StyledCheckBox checked={category_values.some((val) => val === category.value)} className="px-0" />
				</Box>
			)}
		</StyledMenuItem>
	);
};

let tempSearch;
const MenuCard = ({is_advanced = false, is_shortcut = false}) => {
	const dispatch = useDispatch();

	const {category_values, advancedCategories} = useSelector(selectAdsFilters);

	const [search, setSearch] = useState('');
	const [categoryFilteredList, setCategoryFilterList] = useState([...categoryList]);

	const [isAdvanced, setIsAdvanced] = useState(is_advanced);
	const [isShowHint, setIsShowHint] = useState(true);
	const [isAnySel, setIsAnySel] = useState(advancedCategories?.filterScope === 'any_added');
	const [isAllSel, setIsAllSel] = useState(advancedCategories?.filterScope === 'all_added');
	const [isOnlySel, setIsOnlySel] = useState(advancedCategories?.filterScope === 'only_added');

	const dispatchScope = () => {
		let value = 'any_added';
		if (isAllSel) value = 'all_added';
		if (isOnlySel) value = 'only_added';
		dispatch(
			setAdvancedScopeFilter({
				name: 'addvancedCategories',
				value: value,
			}),
		);
	};

	const theme = useTheme();
	const {plan} = useSelector(selectUser);

	useEffect(() => {
		if (tempSearch != search) {
			let unpermitCount = 0;
			const filterdList = categoryList.filter((category) => {
				let searchFilter = category.label.replace(/\s/g, '').toLocaleUpperCase().includes(search.toLocaleUpperCase());
				if (!searchFilter) return false;

				return true;
			});
			setCategoryFilterList(filterdList);
			tempSearch = search;
		}
	}, [search]);

	const handleShowAlert = () => {
		dispatch(setShowUpgradePlanModal(true));
	};

	//----------------------------

	let isAdmin = false;
	const accessToken = localStorage.getItem('jwt_access_token');
	const parsedToken = jwtDecode(accessToken);
	isAdmin = parsedToken.isAdmin;
	const drawCategoryList = isAdmin
		? categoryList
		: categoryList.filter(
				(item) =>
					item.value.toLowerCase() !== 'music' && item.value.toLowerCase() !== 'books_media' && item.value.toLowerCase() !== 'food_beverages',
		  );
	const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
	const style = is_shortcut
		? {}
		: {
				maxHeight: isMobile ? 'calc(50vh)' : 'calc(100vh - 150px)',
				overflowX: 'hidden',
				overflowY: 'auto',
		  };
	return isAdvanced ? (
		//---------------------------------
		<Box style={{maxWidth: 336, ...style}}>
			<StyledBox className="flex p-4 cursor-pointer">
				<StyledButton
					className="flex items-center justify-start w-full sm:h-72 border-b-1"
					startIcon={
						<StyledBackIcon>
							<GoBackIcon />
						</StyledBackIcon>
					}
					endIcon={
						isV1User() ? (
							<ComingSoonTooltip disabled={isV1User()} text="Exclusive to the pro plan, but as a veteran user, it's available to you.">
								<StyledBackIcon>
									<InfoIcon />
								</StyledBackIcon>
							</ComingSoonTooltip>
						) : null
					}
					onClick={() => setIsAdvanced((prev) => !prev)}
				>
					<Typography className="font-medium text-14" color="text.primary_30">
						Back to simple filters
					</Typography>
				</StyledButton>
			</StyledBox>
			<Divider />
			<Box className="p-12">
				<Box className={`flex items-center justify-between`}>
					<Typography className="text-10" color="text.secondary">
						<span>Matching criteria of</span>
					</Typography>
				</Box>
				<Box className="flex items-center justify-between mt-4">
					<Box className="flex items-center justify-center ">
						<Button
							variant="contained"
							className="mr-4"
							sx={btnStyle(isAnySel, theme)}
							onClick={() => {
								setIsAllSel(false);
								setIsOnlySel(false);
								setIsAnySel(true);
								if (advancedCategories.categories?.length > 0) {
									dispatch(
										setAdvancedScopeFilter({
											name: 'advancedCategories',
											value: 'any_added',
										}),
									);
								}
							}}
						>
							Any selection
						</Button>
						<Button
							variant="contained"
							className="mr-8"
							sx={btnStyle(isAllSel, theme)}
							onClick={() => {
								setIsAnySel(false);
								setIsOnlySel(false);
								setIsAllSel(true);
								if (advancedCategories.categories?.length > 0) {
									dispatch(
										setAdvancedScopeFilter({
											name: 'advancedCategories',
											value: 'all_added',
										}),
									);
								}
							}}
						>
							All selection
						</Button>
						<Button
							variant="contained"
							className="mr-8"
							sx={btnStyle(isOnlySel, theme)}
							onClick={() => {
								setIsAnySel(false);
								setIsAllSel(false);
								setIsOnlySel(true);
								if (advancedCategories.categories?.length > 0) {
									dispatch(
										setAdvancedScopeFilter({
											name: 'advancedCategories',
											value: 'only_added',
										}),
									);
								}
							}}
						>
							Only selection
						</Button>
					</Box>
				</Box>
			</Box>

			{isShowHint && (
				<Box
					className="flex items-start justify-between px-12 py-8 whitespace-normal"
					sx={{
						backgroundColor: theme.palette.primary.main,
						marginLeft: '-4px',
						marginRight: '-4px',
					}}
				>
					<Box className="flex items-start mr-8">
						<Box>
							<InfoIcon size="15" stroke={theme.palette.text.primary_30} />
						</Box>
						<Box className="pl-4">
							<Typography className="text-12" color="text.secondary">
								Choose Include to display selected values in results, or Exclude to hide them from results
							</Typography>
						</Box>
					</Box>
					<Box onClick={() => setIsShowHint(false)} className="cursor-pointer">
						<CloseIcon stroke={theme.palette.text.primary_30} />
					</Box>
				</Box>
			)}
			<Box className="p-4">
				<Box className="mx-8 my-6">
					<StyledSearch
						placeholder="Search Category"
						disableUnderline
						className="w-full"
						value={search}
						onChange={(e) => setSearch(e.target.value)}
						onKeyDown={(e) => e.stopPropagation()}
					/>
				</Box>
				<Box className={`flex items-center justify-between h-20 px-8 pt-8 pb-4`}>
					<Box>
						<Typography className="text-10" color="text.secondary">
							<span>Advanced filters</span>
						</Typography>
					</Box>
					<Box className="flex justify-between">
						<Typography className="px-4 text-10" color="text.secondary">
							<span>Include</span>
						</Typography>
						<Typography className="px-4 text-10" color="text.secondary">
							<span>Exclude</span>
						</Typography>
					</Box>
				</Box>
				<Box>
					{categoryFilteredList.map((category, key) => (
						<CategoryMenuItem
							category={category}
							key={key}
							category_values={category_values}
							isAdvanced={isAdvanced}
							advancedCategories={advancedCategories.categories}
							disabled={false}
							dispatchScope={dispatchScope}
						/>
					))}
				</Box>
				{categoryFilteredList.length === 0 && (
					<Box className="flex items-center justify-center">
						<Typography className="py-10 font-medium text-center font-14">This category doesn’t exist.</Typography>
					</Box>
				)}
			</Box>
		</Box>
	) : (
		<Box style={{...style}}>
			{/* <StyledBox className="flex p-4 cursor-pointer">
          <StyledButton
            className="flex items-center justify-start w-full sm:h-72 border-b-1"
            startIcon={
              <StyledBackIcon>
                <TeamIcon />
              </StyledBackIcon>
            }
            onClick={() => setIsAdvanced((prev) => !prev)}
          >
            <Typography className="font-medium text-14" color="#50CD89">
              Go to Advanced filters
            </Typography>
          </StyledButton>
        </StyledBox>
        <Divider /> */}
			<Box className="p-4">
				<Box className="mx-8 my-6">
					<StyledSearch
						placeholder="Search Technology"
						disableUnderline
						className="w-full"
						value={search}
						onChange={(e) => setSearch(e.target.value)}
						onKeyDown={(e) => e.stopPropagation()}
					/>
				</Box>
				{categoryFilteredList.map((category, key) => (
					<CategoryMenuItem category={category} key={key} category_values={category_values} disabled={false} />
				))}
				{categoryFilteredList.length === 0 && (
					<Box className="flex items-center justify-center">
						<Typography className="py-10 font-medium text-center font-14">This category doesn’t exist.</Typography>
					</Box>
				)}
			</Box>
		</Box>
	);
};

export const CategoryMenu = ({open, anchorEl, handleClose, parentMenuItemRef, is_advanced = false, is_shortcut = false, ...props}) => {
	return (
		<HoverMenu
			{...{open, handleClose, overFlow: 'none', anchorEl, parentMenuItemRef, ...props}}
			MenuCard={() => <MenuCard is_advanced={is_advanced} is_shortcut={is_shortcut} />}
		/>
	);
};

const CategoryFilter = React.memo(({active = false}) => {
	const {category} = useSelector(selectAdsFilters);
	const theme = useTheme();
	const [open, setOpen] = useState(false);
	const [categoryStyle, setCategoryStyle] = useState('left-[-16px] sm:left-[266px]');

	const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
	const categoryFilterRef = useRef(null);

	const handleTooltipOpen = () => {
		setOpen(true);
	};

	const handleTooltipClose = () => {
		setOpen(false);
	};

	const handleHover = () => {
		const categoryFilterRect = categoryFilterRef.current.getBoundingClientRect();
		const windowWidth = window.innerWidth;

		if (windowWidth - categoryFilterRect.right < 300) {
			setCategoryStyle('right-[-16px] sm:right-[266px]');
		} else {
			setCategoryStyle('left-[-16px] sm:left-[266px]');
		}
	};

	return (
		<Box className="group" ref={categoryFilterRef}>
			<StyledMenuItem
				className="flex items-center justify-between"
				id="format-list-menu"
				aria-haspopup="true"
				onClick={handleTooltipOpen}
				onMouseEnter={handleHover}
			>
				<Box className="flex items-center justify-between w-full">
					<Box className="flex items-center space-x-10 font-medium">
						<span className="relative flex items-center justify-center w-20 h-20">
							<StyledIcon active={active}>
								<CursorFilterIcon stroke={ThemeColor('primary')} />
							</StyledIcon>
						</span>
						<span>Category</span>
					</Box>
					<Box className="mx-8">
						<ArrowForwardIcon />
					</Box>
				</Box>
				<StyledScrollBox
					className={`${categoryStyle} top-[32px] sm:top-[-12px] pt-[4px] w-0 group-hover:w-max scale-95 group-hover:scale-100 opacity-0 group-hover:opacity-100 transition-all overflow-hidden`}
				>
					<Box className="menu-card group-hover:p-[4px_8px] group-hover:m-[4px_4px_2px] border dark:border-transparent min-w-[298px]">
						<Box className="menu-body">
							<MenuCard />
						</Box>
					</Box>
				</StyledScrollBox>
			</StyledMenuItem>
		</Box>
	);
});

export default CategoryFilter;
