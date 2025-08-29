import React from 'react';
import { Box, Typography } from '@mui/material';
import {
	CountryIcon
} from 'app/shared-components/svgs';
import ReactCountryFlag from 'react-country-flag';
import countryCodeLookup from 'country-code-lookup';

export const CountrySection = ({ cardData, theme }) => {	
    const countriesList =
    cardData.country == null
        ? []
        : cardData.country
                .filter((countryCode) => countryCode && (countryCode.length == 2 || countryCode.length === 3))
                .map((countryCode) => countryCodeLookup.byIso(countryCode))
                .filter((countryCode) => countryCode != null);

    return (
        <Box
            className="border cursor-pointer p-12 mt-8 rounded-12"
            sx={{ background: theme.palette.background.paper}}
        >
            <Box className='flex items-center space-x-4'>
                <CountryIcon stroke={theme.palette.background.bg_color} width={12} height={16} />
                <Typography className="text-12 font-500" color="background.bg_color">
                    Active in
                </Typography>
            </Box>
            <Box className="flex items-center flex-wrap space-x-4 font-medium country-count text-12 mt-4">
                {countriesList[0] !== 'ALL' &&
                    countriesList.map((country, index) => (
                        <Box className="flex justify-center">
                            <ReactCountryFlag
                                countryCode={country?.iso2}
                                aria-label={country?.iso2}
                                title={country?.country}
                                svg
                                style={{
                                    width: '16px',
                                    height: '16px',
                                    marginRight: '6px',
                                }}
                            />
                            <Typography className="text-12 font-medium" color={theme.palette.background.bg_color}>{country?.country}{index == countriesList.length - 1 ? '' : ' / '}</Typography>
                        </Box>
                    ))}
            </Box>
        </Box>
    );
};