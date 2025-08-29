import React, {useEffect, useState, useRef} from 'react';
import {Box, styled, Divider, Button, Typography, useMediaQuery} from '@mui/material';
import StyledSearch from 'app/shared-components/StyledSearch';
import {ArrowForwardIcon, LanguageIcon, GoBackIcon, TeamIcon, InfoIcon, CloseIcon} from 'app/shared-components/svgs';
import {HoverMenu, StyledMenuItem, StyledScrollBox} from 'app/shared-components/StyleMenuComponents';
import languagesList from 'app/shared-components/static/languagesList';
import StyledCheckBox from 'app/shared-components/StyledCheckbox';
import {useDispatch, useSelector} from 'react-redux';
import {selectPagesFilter, setAdvancedFilter, setAdvancedScopeFilter, setMultiSelectFilter} from '../../../store/filterSlice';
import StyledIcon from 'app/shared-components/StyledIcon';
import {useTheme} from '@mui/material/styles';
import {selectUserProps} from 'app/store/userSlice';
import {setShowUpgradePlanModal} from '../../../store/pagesSlice';
import StyledHoverMenu from 'app/shared-components/StyledHoverMenu';
import {isLimitedAdvancedFilter, isV1User} from 'app/utils/index';
import StyledTooltip, {ComingSoonTooltip} from 'app/shared-components/StyledTooltip';
import StyledNewBadge from 'app/shared-components/StyledNewBadge';
import StyledBackIcon from 'app/shared-components/StyledBackIcon';
import StyledButton from 'app/shared-components/StyledPaddingAdvancedFilterButton';
import StyledBox from 'app/shared-components/StyledPaletteBox';
import btnStyle from 'app/shared-components/PrimaryButtonStyle';
import LanguageMenuSubItem from 'app/shared-components/Filters/LanguageMenuSubItem';

const LanguageMenuItem = ({language, disabled, languages, isAdvanced, advancedLanguages, dispatchScope}) => {
	return (
		<LanguageMenuSubItem
			language={language}
			disabled={disabled}
			languages={languages}
			isAdvanced={isAdvanced}
			advancedLanguages={advancedLanguages}
			dispatchScope={dispatchScope}
			setFilter={setMultiSelectFilter}
			setAdvancedFilter={setAdvancedFilter}
			isNameFilter={true}
			filterName='languages'
		></LanguageMenuSubItem>
	);
};

const MenuCard = ({is_advanced = false, is_shortcut = false}) => {
	const dispatch = useDispatch();

	const {languages, advancedLanguages} = useSelector(selectPagesFilter);
	const [search, setSearch] = useState('');
	const [filteredList, setFilteredList] = useState([...languagesList]);

	const [isAdvanced, setIsAdvanced] = useState(is_advanced);
	const [isShowHint, setIsShowHint] = useState(true);
	const [isAnySel, setIsAnySel] = useState(advancedLanguages?.filterScope === 'any_added');
	const [isAllSel, setIsAllSel] = useState(advancedLanguages?.filterScope === 'all_added');
	const [isOnlySel, setIsOnlySel] = useState(advancedLanguages?.filterScope === 'only_added');

	const dispatchScope = () => {
		let value = 'any_added';
		if (isAllSel) value = 'all_added';
		if (isOnlySel) value = 'only_added';
		dispatch(
			setAdvancedScopeFilter({
				name: 'advancedLanguages',
				value: value,
			}),
		);
	};

	const theme = useTheme();

	useEffect(() => {
		const filterdList = languagesList.filter((language) =>
			language.label.replace(/\s/g, '').toLocaleUpperCase().includes(search.toLocaleUpperCase()),
		);
		setFilteredList(filterdList);
	}, [search]);

	const handleShowAlert = () => {
		dispatch(setShowUpgradePlanModal(true));
	};

	const {subModel} = useSelector(selectUserProps);

	const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
	const style = is_shortcut
		? {}
		: {
				maxHeight: isMobile ? 'calc(50vh)' : 'calc(100vh - 150px)',
				overflowX: 'hidden',
				overflowY: 'auto',
		  };

	return isAdvanced ? (
		<Box style={{maxWidth: 336, ...style}}>
			<StyledBox className="flex px-8 cursor-pointer">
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
					sx={{padding: 0}}
				>
					<Typography className="font-medium text-14" color="text.primary_30">
						Back to simple filters
					</Typography>
				</StyledButton>
			</StyledBox>
			<Divider />
			<Box className={`flex items-center justify-between h-20 px-8`}>
				<Typography className="text-10" color="text.secondary">
					<span>Matching criteria of</span>
				</Typography>
			</Box>
			<Box className="flex items-center justify-between px-8 my-8">
				<Box className="flex items-center justify-center ">
					<Button
						variant="contained"
						className="mr-4"
						sx={btnStyle(isAnySel, theme)}
						onClick={() => {
							if (isLimitedAdvancedFilter(subModel)) {
								handleShowAlert();
								return;
							}
							setIsAllSel(false);
							setIsOnlySel(false);
							setIsAnySel(true);
							if (advancedLanguages.languages?.length > 0) {
								dispatch(
									setAdvancedScopeFilter({
										name: 'advancedLanguages',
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
							if (isLimitedAdvancedFilter(subModel)) {
								handleShowAlert();
								return;
							}
							setIsAnySel(false);
							setIsOnlySel(false);
							setIsAllSel(true);
							if (advancedLanguages.languages?.length > 0) {
								dispatch(
									setAdvancedScopeFilter({
										name: 'advancedLanguages',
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
							if (isLimitedAdvancedFilter(subModel)) {
								handleShowAlert();
								return;
							}
							setIsAnySel(false);
							setIsAllSel(false);
							setIsOnlySel(true);
							if (advancedLanguages.languages?.length > 0) {
								dispatch(
									setAdvancedScopeFilter({
										name: 'advancedLanguages',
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
			<Box className={`flex items-center justify-between h-20 px-8`}>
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
			<Box className="mx-6 mt-4 mb-6">
				<StyledSearch
					placeholder="Search Languages"
					disableUnderline
					className="w-full"
					value={search}
					onChange={(e) => {
						!isLimitedAdvancedFilter(subModel) && setSearch(e.target.value);
					}}
					onKeyDown={(e) => e.stopPropagation()}
					onClick={() => isLimitedAdvancedFilter(subModel) && handleShowAlert()}
				/>
			</Box>
			<Box onClick={() => isAdvanced && isLimitedAdvancedFilter(subModel) && dispatch(setShowUpgradePlanModal(true))}>
				{filteredList.filter(language => language.isHidden != true).map((language, key) => (
					<LanguageMenuItem
						language={language}
						key={key}
						languages={languages}
						isAdvanced={isAdvanced}
						advancedLanguages={advancedLanguages.languages}
						disabled={isLimitedAdvancedFilter(subModel)}
						dispatchScope={dispatchScope}
					/>
				))}
			</Box>
		</Box>
	) : (
		<Box style={{...style}}>
			<StyledBox className="flex px-8 cursor-pointer">
				<StyledButton
					className="flex items-center justify-start w-full sm:h-72 border-b-1"
					startIcon={
						<StyledBackIcon>
							<TeamIcon />
						</StyledBackIcon>
					}
					onClick={() => setIsAdvanced((prev) => !prev)}
					sx={{padding: 0}}
				>
					<Typography className="font-medium text-14" color="#50CD89">
						Go to Advanced filters
					</Typography>
				</StyledButton>
			</StyledBox>
			<Divider />
			<Box className="mx-6 mt-4 mb-6">
				<StyledSearch
					placeholder="Search Languages"
					disableUnderline
					className="w-full"
					value={search}
					onChange={(e) => setSearch(e.target.value)}
					onKeyDown={(e) => e.stopPropagation()}
				/>
			</Box>
			{filteredList.filter(language => language.isHidden != true).map((language, key) => (
				<LanguageMenuItem
					language={language}
					key={key}
					languages={languages}
					isAdvanced={isAdvanced}
					advancedLanguages={advancedLanguages.languages}
					disabled={false}
				/>
			))}
		</Box>
	);
};

export const LanguagesMenu = ({open, handleClose, anchorEl, parentMenuItemRef, is_advanced = false, is_shortcut = false, ...props}) => {
	return (
		<HoverMenu
			{...{open, handleClose, anchorEl, parentMenuItemRef, ...props}}
			MenuCard={() => <MenuCard is_advanced={is_advanced} is_shortcut={is_shortcut} />}
		/>
	);
};

export default function LanguageFilter({active = false, disabled = false}) {
	const {languages} = useSelector(selectPagesFilter);
	const theme = useTheme();
	const [open, setOpen] = useState(false);
	const [languageStyle, setLanguageStyle] = useState('left-[-16px] sm:left-[286px]');
	const [top, setTop] = useState(null);

	const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
	const languageFilterRef = useRef(null);

	const handleTooltipOpen = () => {
		setOpen(true);
	};

	const handleTooltipClose = () => {
		setOpen(false);
	};

	const handleHover = () => {
		const languageFilterRect = languageFilterRef.current.getBoundingClientRect();
		const windowWidth = window.innerWidth;

		setTop(isMobile ? 32 : 0 - languageFilterRect.top);

		if (windowWidth - languageFilterRect.right < 300 && languageFilterRect.left > 300) {
			setLanguageStyle('right-[-16px] sm:right-[286px]');
			// setTop(isMobile ? 32 : 0 - languageFilterRect.top);
		} else {
			setLanguageStyle('left-[-16px] sm:left-[286px]');
		}
	};

	return (
		<Box className="group" ref={languageFilterRef}>
			<StyledMenuItem
				className={'flex items-center justify-between ' + (disabled ? 'disabled' : '')}
				id="language-list-menu"
				aria-haspopup="true"
				onClick={handleTooltipOpen}
				onMouseEnter={handleHover}
			>
				<ComingSoonTooltip disabled={disabled}>
					<Box className="flex items-center justify-between w-full">
						<Box className="flex items-center space-x-10">
							<span className="flex items-center justify-center w-20 h-20">
								<StyledIcon active={active}>
									<LanguageIcon stroke={theme.palette.text.primary} />
								</StyledIcon>
							</span>
							<span>Language {languages.length > 0 && `(${languages.length})`}</span>
						</Box>
						<Box>
							<ArrowForwardIcon />
						</Box>
					</Box>
				</ComingSoonTooltip>
				{disabled ? (
					''
				) : (
					<StyledScrollBox
						className={`${languageStyle} pt-[4px] w-0 group-hover:w-max scale-95 group-hover:scale-100 opacity-0 group-hover:opacity-100 transition-all overflow-hidden`}
						style={{top: `${top}px`}}
					>
						<Box className="menu-card group-hover:p-[4px_8px] group-hover:m-[4px_4px_2px] border dark:border-transparent min-w-[298px] min-h-[330px]">
							<Box className="menu-body">
								<MenuCard />
							</Box>
						</Box>
					</StyledScrollBox>
				)}
			</StyledMenuItem>
		</Box>
	);
}
