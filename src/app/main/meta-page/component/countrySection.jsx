import {Box, Typography} from '@mui/material';
import ReactCountryFlag from 'react-country-flag';
import countryCodeLookup from 'country-code-lookup';

export const CountrySection = ({cardData}) => {
	const countriesList =
		cardData.countries == null
			? []
			: cardData.countries
					.filter((countryCode) => countryCode && (countryCode.length == 2 || countryCode.length === 3))
					.map((countryCode) => countryCodeLookup.byIso(countryCode))
					.filter((countryCode) => countryCode != null);

	return (
		<Box className="flex flex-col items-start justify-center border-[0.5px] border-[#D0D0D0] cursor-pointer p-12 rounded-12 bg-[#FFFFFF]">
			<Box className="flex flex-col items-start justify-center gap-6">
				<p className="text-12 text-[#242424]">Countries</p>
				<Box className="flex items-center flex-wrap space-x-4 font-medium country-count text-12">
					{countriesList[0] !== 'ALL' &&
						countriesList.map((country, index) => (
							<Box className="flex justify-center" key={index}>
								<ReactCountryFlag
									countryCode={country?.iso2}
									aria-label={country?.iso2}
									title={country?.country}
									svg
									style={{
										width: '16px',
										height: '16px',
										marginRight: '5px',
									}}
								/>
								<Typography className="text-12">
									{country?.country}
									{index == countriesList.length - 1 ? '' : ' , '}
								</Typography>
							</Box>
						))}
				</Box>
			</Box>
		</Box>
	);
};
