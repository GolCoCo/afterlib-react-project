import React, { useEffect, useState } from 'react';
import {useDispatch, useSelector} from 'react-redux';
import { Box, Typography, Popover, styled, Divider, useMediaQuery, useTheme, InputAdornment } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import {
    CountryIcon,
    ResetIcon,
    ConfirmIcon,
} from 'app/shared-components/svgs';
import {selectAdsFilters, setCountriesFilter, setNewCountriesFilter, setAdvancedFilter, setAdvancedScopeFilter} from '../../../../store/filterSlice';
import FilterSubMenuItem from 'app/shared-components/Filters/FilterSubMenuItem';
import {selectUserProps} from 'app/store/userSlice';
import {selectAdsState, setShowUpgradePlanModal} from '../../../../store/adsSlice';
import {ComingSoonTooltip} from 'app/shared-components/StyledTooltip';
import {isLimitedAdvancedFilter, isV1User} from 'app/utils/index';
import StyledIcon from 'app/shared-components/StyledIcon';
import StyledBackIcon from 'app/shared-components/StyledBackIcon';
import StyledButton from 'app/shared-components/StyledPaddingAdvancedFilterButton';
import StyledBox from 'app/shared-components/StyledPaletteBox';
import btnStyle from 'app/shared-components/PrimaryButtonStyle';
import StyledSearch from 'app/shared-components/StyledSearch';
import CountryMenuSubItem from 'app/shared-components/Filters/CountryMenuSubItem';
import {StyledMenuItem} from 'app/shared-components/StyleMenuComponents';

const CountryMenuItem = ({country, disabled, countries, isAdvanced, advancedCountries, isComingSoon = false, dispatchScope, updateList}) => {
	return (
		<CountryMenuSubItem
			countryName={country.label}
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
            updateList={updateList}
		></CountryMenuSubItem>
	);
};

export default function Country({ is_advanced = false }) {
    const dispatch = useDispatch();
    const theme = useTheme();
    const [anchorEl, setAnchorEl] = useState(null);
    const open = Boolean(anchorEl);
    const [menuText, setMenuText] = useState("Country");

    const [search, setSearch] = useState('');
	const {countryList} = useSelector(selectAdsState);
	const {countries, advancedCountries} = useSelector(selectAdsFilters);
	const [filteredCountries, setFilteredCountries] = useState([...countryList]);
	const [isAdvanced, setIsAdvanced] = useState(is_advanced);
	const [isShowHint, setIsShowHint] = useState(true);
	const [isAnySel, setIsAnySel] = useState(advancedCountries?.filterScope === 'any_added');
	const [isAllSel, setIsAllSel] = useState(advancedCountries?.filterScope === 'all_added');
	const [isOnlySel, setIsOnlySel] = useState(advancedCountries?.filterScope === 'only_added');
    const {subModel} = useSelector(selectUserProps);
    
    const [states, setStates] = useState(countries);

    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
	const style = {
        maxHeight: isMobile ? 'calc(50vh)' : 'calc(100vh - 150px)',
        overflowX: 'hidden',
        overflowY: 'auto',
    };
          
    const handlePopoverOpen = (event) => {
        setStates(countries);
        setAnchorEl(event.currentTarget);
    };

    const handlePopoverClose = () => {
        setAnchorEl(null);
    };

    const handleReset = () => {
        dispatch(setNewCountriesFilter([]));
        handlePopoverClose();
    };

    const handleConfirm = () => {
        dispatch(setNewCountriesFilter(states));
        handlePopoverClose();
    };

    const updateList = (item) => {
        let temp = [...states];
        const index = temp.indexOf(item);
        if (index === -1) {
            temp.push(item);
        } else {
            temp.splice(index, 1);
        }
        setStates(temp);
    };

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

    const handleShowAlert = () => {
		dispatch(setShowUpgradePlanModal(true));
	};

    useEffect(() => {
        if(countries.length > 0) {
            setMenuText(`Country (${countries.length})`);
        } else {
            setMenuText(`Country`);
        }
    }, [countries]);

    useEffect(() => {
		if (search === '') {
			setFilteredCountries(countryList);
			return;
		}
		const filterdList = countryList.filter((country) =>
			country.label.replace(/\s/g, '').toLowerCase().includes(search.replace(/\s/g, '').toLowerCase()),
		);
		setFilteredCountries(filterdList);
	}, [search]);

	return (
        <>
            <Box
                aria-owns={open ? 'mouse-over-popover' : undefined}
                aria-haspopup="true"
                onMouseEnter={handlePopoverOpen}
                onMouseLeave={handlePopoverClose}
            >
                <FilterSubMenuItem IconComponent={CountryIcon} text={menuText} isPopover={open} />
            </Box>
            <Popover
                id="mouse-over-popover"
                open={open}
                anchorEl={anchorEl}
                anchorOrigin={{
                    vertical: 'top',
                    horizontal: 'right',
                }}
                className='cursor-pointer'
                onClose={handlePopoverClose}
                sx={{
                    '& .MuiPaper-elevation': {
                        position: "relative !important",
                        maxWidth: "unset",
                        marginLeft: "15px"
                    }
                }}
            >
                <Box className="p-4">
                    <Box style={{...style}}>
                        <Box className="p-4">
                            <Box className="mx-8 my-6">
                                <StyledSearch
                                    placeholder="Search country"
                                    disableUnderline
                                    className="w-full"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    onKeyDown={(e) => e.stopPropagation()}
                                    startAdornment={
                                        <InputAdornment position="start">
                                            <SearchIcon sx={{
                                                stroke: '#999999',
                                                width: "16px !important"
                                            }} />
                                        </InputAdornment>
                                    }
                                />
                            </Box>
                            <Box className="p-4">
                                {
                                    filteredCountries
                                    .filter((country) => country.status === 'top5')
                                    .length > 0 &&
                                    <>
                                        <Typography className='font-400 text-10 my-2' color="#3D3D3D">Top 5</Typography>
                                        {filteredCountries
                                        .filter((country) => country.status === 'top5')
                                        .map((country, key) => (
                                            <CountryMenuItem country={country} key={key} countries={states} disabled={false} updateList={updateList} />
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
                                        <Typography className='font-400 text-10 my-2' color="#3D3D3D">Europe</Typography>
                                        {filteredCountries
                                        .filter((country) => country.status === 'european')
                                        .map((country, key) => (
                                            <CountryMenuItem country={country} key={key} countries={states} disabled={false} updateList={updateList} />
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
                                        <Typography className='font-400 text-10 my-2' color="#3D3D3D">Asia</Typography>
                                        {filteredCountries
                                        .filter((country) => country.status === 'asian')
                                        .map((country, key) => (
                                            <CountryMenuItem country={country} key={key} countries={states} disabled={false} updateList={updateList} />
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
                                        <Typography className='font-400 text-10 my-2' color="#3D3D3D">South America</Typography>
                                        {filteredCountries
                                        .filter((country) => country.status === 'southAmerican')
                                        .map((country, key) => (
                                            <CountryMenuItem country={country} key={key} countries={states} disabled={false} updateList={updateList} />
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
                                        <Typography className='font-400 text-10 my-2' color="#3D3D3D">Africa</Typography>
                                        {filteredCountries
                                        .filter((country) => country.status === 'african')
                                        .map((country, key) => (
                                            <CountryMenuItem country={country} key={key} countries={states} disabled={false} updateList={updateList} />
                                        ))}
                                    </>
                                }
                            </Box>
                        </Box>
                        
                        <Box className="p-4">
                            {filteredCountries.filter((country) => country.status === 'upcoming').length !== 0 && (
                                <StyledMenuItem className="disabled">
                                    <ComingSoonTooltip disabled={true}>
                                        <Typography className="font-normal text-14">Upcoming countries</Typography>
                                    </ComingSoonTooltip>
                                </StyledMenuItem>
                            )}
                            {filteredCountries
                                .filter((country) => country.status === 'upcoming')
                                .map((country, key) => (
                                    <CountryMenuItem country={country} key={key} disabled={true} isComingSoon={true} countries={countries} />
                                ))}
                            {filteredCountries.length === 0 && countryList.length > 0 && (
                                <Box className="flex items-center justify-center">
                                    <Typography className="py-10 font-medium text-center font-14">This country doesn't exist.</Typography>
                                </Box>
                            )}
                        </Box>
                    </Box>
                </Box>
                <Divider />
                <Box className="flex items-center justify-between p-6" sx={{ background: "#F5F5F5" }}>
                    <Box 
                        className="flex items-center space-x-4 p-4" 
                        sx={{
                            '&:hover': {
                                background: "white",
                                borderRadius: "4px",
                                border: "1px solid #BFBFBF"
                            }
                        }}
                        onClick={handleReset}
                    >
                        <ResetIcon stroke='#242424' width='10' height='12' />
                        <Typography className='text-10 font-medium' color="#3D3D3D">
                            Reset
                        </Typography>
                    </Box>
                    <Box 
                        className="flex items-center space-x-4 p-4" 
                        sx={{
                            '&:hover': {
                                background: "white",
                                borderRadius: "4px",
                                border: "1px solid #BFBFBF"
                            }
                        }}
                        onClick={handleConfirm}
                    >
                        <ConfirmIcon stroke='#242424' width='9' height='10' />
                        <Typography className='text-10 font-medium' color="#3D3D3D">
                            ConfirmIcon
                        </Typography>
                    </Box>
                </Box>
            </Popover>
        </>
	);
}