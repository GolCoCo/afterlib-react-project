import React, {useState} from 'react';
import {Box, Divider, styled, Button, Typography} from '@mui/material';

import {toggleCountryFilter, selectKeywords, setCountryFilter} from '../../../store/keywordSlice';

import {HoverMenu, StyledMenuItem} from 'app/shared-components/StyleMenuComponents';
import keywordCountriesList from 'app/shared-components/static/countriesList';
import StyledCheckBox from 'app/shared-components/StyledCheckbox';
import {useDispatch, useSelector} from 'react-redux';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import ReactCountryFlag from 'react-country-flag';
import StyledMuiBadge from 'app/shared-components/StyledMuiBadge';
import StyledBox from 'app/shared-components/StyledPaletteBox';
import StyledButton from 'app/shared-components/StyledAdvancedFilterButton';

const KeywordCountryItem = ({country, selectedCountries, disabled}) => {
	const dispatch = useDispatch();
	return (
		<StyledMenuItem
			className={`flex items-center justify-between h-32 ${disabled ? 'opacity-80' : ''}`}
			disabled={disabled}
			onClick={() => !disabled && dispatch(setCountryFilter(country.value))}
		>
			<Box className="flex items-center space-x-12">
				<StyledMuiBadge
					color="success"
					variant="dot"
					anchorOrigin={{
						vertical: 'top',
						horizontal: 'left',
					}}
					invisible={true}
				>
					<span>
						<ReactCountryFlag
							countryCode={country.countryCode}
							aria-label={country.name.toUpperCase()}
							title={country.name}
							svg
							style={{
								width: '16px',
								height: '16px',
								marginRight: '5px',
							}}
						/>
					</span>
				</StyledMuiBadge>
				<span>{country.name}</span>
			</Box>
			<Box className={`flex justify-between`}>
				<StyledCheckBox checked={selectedCountries.indexOf(country.value) > -1} className="px-0" />
			</Box>
		</StyledMenuItem>
	);
};
const MenuCard = () => {
	const {countries: selectedCountries} = useSelector(selectKeywords);
	const dispatch = useDispatch();
	return (
		<Box>
			<StyledBox className="flex p-4 cursor-pointer">
				<StyledButton
					className="flex items-center justify-start w-full sm:h-72 border-b-1 py-6 px-8"
					startIcon={
						<FilterAltIcon>
							<FilterAltIcon />
						</FilterAltIcon>
					}
					sx={{padding: 0}}
				>
					<Typography className="font-medium text-14" color="#50CD89">
						Country
					</Typography>
				</StyledButton>
				<StyledCheckBox
					indeterminate={!!(selectedCountries && selectedCountries.length && selectedCountries.length !== keywordCountriesList.length)}
					checked={selectedCountries && selectedCountries.length === keywordCountriesList.length}
					className="px-4"
					onClick={() => dispatch(toggleCountryFilter())}
				/>
			</StyledBox>
			<Divider />
			<Box className="p-4">
				<Box className="my-6 mx-8"></Box>
				{keywordCountriesList.map((country, key) => (
					<KeywordCountryItem country={country} key={key} selectedCountries={selectedCountries} disabled={false} />
				))}
			</Box>
		</Box>
	);
};

export const KeywordCountryMenu = ({open, handleClose, anchorEl, parentMenuItemRef, ...props}) => {
	return <HoverMenu {...{open, handleClose, anchorEl, parentMenuItemRef, ...props}} MenuCard={() => <MenuCard />} />;
};
