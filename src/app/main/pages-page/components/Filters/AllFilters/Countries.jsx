import React, {useEffect, useState, useRef} from 'react';
import {Box, Typography, Badge, Button, Divider, useMediaQuery} from '@mui/material';
import {AdvancedFilterIcon, ArrowForwardIcon, CountryIcon, GoBackIcon, TeamIcon, InfoIcon, CloseIcon} from 'app/shared-components/svgs';
import {HoverMenu, StyledMenuItem, StyledScrollBox} from 'app/shared-components/StyleMenuComponents';
import StyledSearch from 'app/shared-components/StyledSearch';
import countriesList from 'app/shared-components/static/countriesList';
import StyledCheckBox from 'app/shared-components/StyledCheckbox';
import {styled} from '@mui/styles';
import ReactCountryFlag from 'react-country-flag';
import {useDispatch, useSelector} from 'react-redux';
import {selectUserProps} from 'app/store/userSlice';
import {selectPagesFilter, setCountriesFilter, setAdvancedFilter, setAdvancedScopeFilter} from '../../../store/filterSlice';
import {isDarkMode, isLimitedAdvancedFilter, isV1User} from 'app/utils/index';
import {darkPaletteText, lightPaletteText} from 'app/configs/themesConfig';
import {useTheme} from '@mui/material/styles';
import StyledIcon from 'app/shared-components/StyledIcon';
import {setShowUpgradePlanModal} from '../../../store/pagesSlice';
import StyledHoverMenu from 'app/shared-components/StyledHoverMenu';
import StyledTooltip, {ComingSoonTooltip} from 'app/shared-components/StyledTooltip';
import StyledMuiBadge from 'app/shared-components/StyledMuiBadge';
import StyledNewBadge from 'app/shared-components/StyledNewBadge';
import StyledBackIcon from 'app/shared-components/StyledBackIcon';
import StyledBox from 'app/shared-components/StyledPaletteBox';
import btnStyle from 'app/shared-components/PrimaryButtonStyle';
import CountryMenuSubItem from 'app/shared-components/Filters/CountryMenuSubItem';

const StyledButton = styled(Button)(({theme}) => ({
	height: '32px',
	minHeight: '32px',
	padding: '6px 8px',
	'&:hover, &:active, &:focus': {
		background: 'none',
		boxShadow: 'none',
	},
	'&:active, &:focus': {
		boxShadow: 'none',
	},
}));

const CountryMenuItem = ({country, disabled, countries, isAdvanced, advancedCountries, isComingSoon = false, dispatchScope}) => {
	return (
		<CountryMenuSubItem
			countryName={country.name}
			countryCode={country.value}
			isNewBadge={country.newBadge}
			disabled={disabled}
			countries={countries}
			isAdvanced={isAdvanced}
			advancedCountries={advancedCountries}
			isComingSoon={isComingSoon}
			dispatchScope={dispatchScope}
			setCountriesFilter={setCountriesFilter}
			setAdvancedFilter={setAdvancedFilter}
		></CountryMenuSubItem>
	);
};

const MenuCard = ({is_advanced = false, is_shortcut = false}) => {
	const dispatch = useDispatch();
	const [search, setSearch] = useState('');
	const {countries, advancedCountries} = useSelector(selectPagesFilter);
	const [filteredCountries, setFilteredCountries] = useState([...countriesList]);
	const [isAdvanced, setIsAdvanced] = useState(is_advanced);
	const [isShowHint, setIsShowHint] = useState(true);
	const [isAnySel, setIsAnySel] = useState(advancedCountries?.filterScope === 'any_added');
	const [isAllSel, setIsAllSel] = useState(advancedCountries?.filterScope === 'all_added');
	const [isOnlySel, setIsOnlySel] = useState(advancedCountries?.filterScope === 'only_added');

	const dispatchScope = () => {
		let value = 'any_added';
		if (isAllSel) value = 'all_added';
		if (isOnlySel) value = 'only_added';
		dispatch(
			setAdvancedScopeFilter({
				name: 'advancedCountries',
				value: value,
			}),
		);
	};

	const [availableCount, setAvailableCount] = useState(0);
	const [recentCount, setRecentCount] = useState(0);
	const [upComingCount, setUpComingCount] = useState(0);

	const theme = useTheme();

	useEffect(() => {
		const filterdList = countriesList.filter((country) =>
			country.name.replace(/\s/g, '').toLowerCase().includes(search.replace(/\s/g, '').toLowerCase()),
		);
		setAvailableCount(filterdList.filter((country) => country.status)?.length);
		setRecentCount(filterdList.filter((country) => country.status == 'recent')?.length);
		setUpComingCount(filterdList.filter((country) => country.status == 'upcoming')?.length);
		setFilteredCountries(filterdList);
	}, [search]);

	const handleShowAlert = () => {
		dispatch(setShowUpgradePlanModal(true));
	};
	const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
	const style = is_shortcut
		? {}
		: {
				maxHeight: isMobile ? 'calc(50vh)' : 'calc(100vh - 150px)',
				overflowX: 'hidden',
				overflowY: 'auto',
		  };

	const {subModel} = useSelector(selectUserProps);
	return isAdvanced ? (
		<Box style={{maxWidth: 336, ...style}}>
			<StyledBox className="flex cursor-pointer">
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
							if (advancedCountries.countries?.length > 0) {
								dispatch(
									setAdvancedScopeFilter({
										name: 'advancedCountries',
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
							if (advancedCountries.countries?.length > 0) {
								dispatch(
									setAdvancedScopeFilter({
										name: 'advancedCountries',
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
							if (advancedCountries.countries?.length > 0) {
								dispatch(
									setAdvancedScopeFilter({
										name: 'advancedCountries',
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
			<Box className="mx-6 mt-4 mb-6">
				<StyledSearch
					placeholder="Search Countries"
					disableUnderline
					className="w-full"
					value={search}
					onChange={(e) => !isLimitedAdvancedFilter(subModel) && setSearch(e.target.value)}
					onKeyDown={(e) => e.stopPropagation()}
					onClick={() => isLimitedAdvancedFilter(subModel) && handleShowAlert()}
				/>
			</Box>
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
			<Box onClick={() => isAdvanced && isLimitedAdvancedFilter(subModel) && dispatch(setShowUpgradePlanModal(true))}>
			<Box className="p-4">
					{
						filteredCountries
						.filter((country) => country.status === 'top5')
						.length > 0 &&
						<>
							<Typography className='font-bold text-16 my-2'>Top 5:</Typography>
							{filteredCountries
							.filter((country) => country.status === 'top5')
							.map((country, key) => (
								<CountryMenuItem
									country={country}
									key={key}
									countries={countries}
									isAdvanced={isAdvanced}
									advancedCountries={advancedCountries.countries}
									disabled={isLimitedAdvancedFilter(subModel)}
									dispatchScope={dispatchScope}
								/>
							))}
							<Divider />
						</>
					}
				</Box>
				
				<Box className="p-4">
					{
						filteredCountries
						.filter((country) => country.status === 'european')
						.length > 0 &&
						<>
							<Typography className='font-bold text-16 my-2'>Europe:</Typography>
							{filteredCountries
							.filter((country) => country.status === 'european')
							.map((country, key) => (
								<CountryMenuItem
									country={country}
									key={key}
									countries={countries}
									isAdvanced={isAdvanced}
									advancedCountries={advancedCountries.countries}
									disabled={isLimitedAdvancedFilter(subModel)}
									dispatchScope={dispatchScope}
								/>
							))}
							<Divider />
						</>
					}
				</Box>

				<Box className="p-4">
					{
						filteredCountries
						.filter((country) => country.status === 'asian')
						.length > 0 &&
						<>
							<Typography className='font-bold text-16 my-2'>Asia:</Typography>
							{filteredCountries
							.filter((country) => country.status === 'asian')
							.map((country, key) => (
								<CountryMenuItem
									country={country}
									key={key}
									countries={countries}
									isAdvanced={isAdvanced}
									advancedCountries={advancedCountries.countries}
									disabled={isLimitedAdvancedFilter(subModel)}
									dispatchScope={dispatchScope}
								/>
							))}
							<Divider />
						</>
					}
				</Box>

				<Box className="p-4">
					{
						filteredCountries
						.filter((country) => country.status === 'southAmerican')
						.length > 0 &&
						<>
							<Typography className='font-bold text-16 my-2'>South America:</Typography>
							{filteredCountries
							.filter((country) => country.status === 'southAmerican')
							.map((country, key) => (
								<CountryMenuItem
									country={country}
									key={key}
									countries={countries}
									isAdvanced={isAdvanced}
									advancedCountries={advancedCountries.countries}
									disabled={isLimitedAdvancedFilter(subModel)}
									dispatchScope={dispatchScope}
								/>
							))}
							<Divider />
						</>
					}
				</Box>

				<Box className="p-4">
					{
						filteredCountries
						.filter((country) => country.status === 'african')
						.length > 0 &&
						<>
							<Typography className='font-bold text-16 my-2'>Africa:</Typography>
							{filteredCountries
							.filter((country) => country.status === 'african')
							.map((country, key) => (
								<CountryMenuItem
									country={country}
									key={key}
									countries={countries}
									isAdvanced={isAdvanced}
									advancedCountries={advancedCountries.countries}
									disabled={isLimitedAdvancedFilter(subModel)}
									dispatchScope={dispatchScope}
								/>
							))}
							<Divider />
						</>
					}
				</Box>
				{filteredCountries.filter((country) => country.status === 'upcoming').length !== 0 && (
					<StyledMenuItem className="disabled">
						<ComingSoonTooltip disabled={true}>
							<Typography className="font-normal text-14" color="text.">
								Upcoming countries
							</Typography>
						</ComingSoonTooltip>
					</StyledMenuItem>
				)}
				{filteredCountries
					.filter((country) => country.status === 'upcoming')
					.map((country, key) => (
						<CountryMenuItem
							country={country}
							key={key}
							countries={countries}
							isAdvanced={isAdvanced}
							advancedCountries={advancedCountries.countries}
							disabled={true}
							isComingSoon={true}
							dispatchScope={dispatchScope}
						/>
					))}
				{filteredCountries.length === 0 && (
					<Box className="flex items-center justify-center">
						<Typography className="py-10 font-medium text-center font-14">This country doesn't exist.</Typography>
					</Box>
				)}
			</Box>
		</Box>
	) : (
		<Box style={{...style}}>
			<StyledBox className="flex cursor-pointer">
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
					placeholder="Search Countries"
					disableUnderline
					className="w-full"
					value={search}
					onChange={(e) => setSearch(e.target.value)}
					onKeyDown={(e) => e.stopPropagation()}
				/>
			</Box>
			<Box className="p-4">
					{
						filteredCountries
						.filter((country) => country.status === 'top5')
						.length > 0 &&
						<>
							<Typography className='font-bold text-16 my-2'>Top 5:</Typography>
							{filteredCountries
							.filter((country) => country.status === 'top5')
							.map((country, key) => (
								<CountryMenuItem country={country} key={key} countries={countries} disabled={false} />
							))}
							<Divider />
						</>
					}
				</Box>
				
				<Box className="p-4">
					{
						filteredCountries
						.filter((country) => country.status === 'european')
						.length > 0 &&
						<>
							<Typography className='font-bold text-16 my-2'>Europe:</Typography>
							{filteredCountries
							.filter((country) => country.status === 'european')
							.map((country, key) => (
								<CountryMenuItem country={country} key={key} countries={countries} disabled={false} />
							))}
							<Divider />
						</>
					}
				</Box>

				<Box className="p-4">
					{
						filteredCountries
						.filter((country) => country.status === 'asian')
						.length > 0 &&
						<>
							<Typography className='font-bold text-16 my-2'>Asia:</Typography>
							{filteredCountries
							.filter((country) => country.status === 'asian')
							.map((country, key) => (
								<CountryMenuItem country={country} key={key} countries={countries} disabled={false} />
							))}
							<Divider />
						</>
					}
				</Box>

				<Box className="p-4">
					{
						filteredCountries
						.filter((country) => country.status === 'southAmerican')
						.length > 0 &&
						<>
							<Typography className='font-bold text-16 my-2'>South America:</Typography>
							{filteredCountries
							.filter((country) => country.status === 'southAmerican')
							.map((country, key) => (
								<CountryMenuItem country={country} key={key} countries={countries} disabled={false} />
							))}
							<Divider />
						</>
					}
				</Box>

				<Box className="p-4">
					{
						filteredCountries
						.filter((country) => country.status === 'african')
						.length > 0 &&
						<>
							<Typography className='font-bold text-16 my-2'>Africa:</Typography>
							{filteredCountries
							.filter((country) => country.status === 'african')
							.map((country, key) => (
								<CountryMenuItem country={country} key={key} countries={countries} disabled={false} />
							))}
							<Divider />
						</>
					}
				</Box>
			{filteredCountries.filter((country) => country.status === 'upcoming').length !== 0 && (
				<StyledMenuItem className="disabled">
					<ComingSoonTooltip disabled={true}>
						<Typography className="font-normal text-14" color="text.">
							Upcoming countries
						</Typography>
					</ComingSoonTooltip>
				</StyledMenuItem>
			)}
			{filteredCountries
				.filter((country) => country.status === 'upcoming')
				.map((country, key) => (
					<CountryMenuItem country={country} key={key} countries={countries} disabled={true} isComingSoon={true} />
				))}
			{filteredCountries.length === 0 && (
				<Box className="flex items-center justify-center">
					<Typography className="py-10 font-medium text-center font-14">This country doesn't exist.</Typography>
				</Box>
			)}
		</Box>
	);
};

export const CountriesMenu = ({open, anchorEl, handleClose, parentMenuItemRef, is_advanced = false, is_shortcut = false, ...props}) => {
	return (
		<HoverMenu
			{...{open, handleClose, anchorEl, parentMenuItemRef, ...props}}
			MenuCard={() => <MenuCard is_advanced={is_advanced} is_shortcut={is_shortcut} />}
		/>
	);
};

export default function CountriesFilters({active = false, disabled = false}) {
	const theme = useTheme();
	const [open, setOpen] = useState(false);
	const [countryStyle, setCountryStyle] = useState('left-[-16px] sm:left-[286px]');
	const [top, setTop] = useState(null);

	const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
	const countryFilterRef = useRef(null);

	const handleTooltipOpen = () => {
		setOpen(true);
	};

	const handleTooltipClose = () => {
		setOpen(false);
	};

	const handleHover = () => {
		const countryFilterRect = countryFilterRef.current.getBoundingClientRect();
		const windowWidth = window.innerWidth;

		setTop(isMobile ? 32 : 0 - countryFilterRect.top);

		if (windowWidth - countryFilterRect.right < 300 && countryFilterRect.left > 300) {
			setCountryStyle('right-[-16px] sm:right-[266px]');
		} else {
			setCountryStyle('left-[-16px] sm:left-[286px]');
		}
	};

	return (
		<Box className="group" ref={countryFilterRef}>
			<StyledMenuItem
				className={'flex items-center justify-between ' + (disabled ? 'disabled' : '')}
				id="countries-list-menu"
				aria-haspopup="true"
				onClick={handleTooltipOpen}
				onMouseEnter={handleHover}
			>
				<ComingSoonTooltip disabled={disabled}>
					<Box className="flex items-center justify-between w-full">
						<Box className="flex items-center space-x-10 font-medium">
							<span className="flex items-center justify-center w-20 h-20">
								<StyledIcon active={active}>
									<CountryIcon stroke={theme.palette.text.primary} />
								</StyledIcon>
							</span>
							<span>Country</span>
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
						className={`${countryStyle} top-[32px] sm:top-[-12px] pt-[4px] w-0 group-hover:w-max scale-95 group-hover:scale-100 opacity-0 group-hover:opacity-100 transition-all overflow-hidden`}
						style={{top: `${top}px`}}
					>
						<Box className="menu-card group-hover:p-[4px_8px] group-hover:m-[4px_4px_2px] min-w-[298px] border dark:border-transparent min-h-[300px]">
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
