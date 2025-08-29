import React, {useEffect, useState} from 'react';
import {Box, styled} from '@mui/material';
import ReactCountryFlag from 'react-country-flag';
import {FlagIcon} from 'app/shared-components/svgs';
import {useTheme} from '@mui/material/styles';
import {countryList} from 'app/shared-components/static/cardsList';

const StyledBox = styled(Box)(({theme}) => ({
	border: 'solid 1px ' + theme.palette.text.primary_10,
}));

export default function SelectedCountriesGroupFlat({filter, advancedFilter, show}) {
	if (!show || (!Boolean(filter) && !Boolean(advancedFilter))) {
		return <></>;
	}
	const [filterLength, setFilterLength] = useState(0);
	const [advancedFilterLength, setAdvancedFilterLength] = useState(0);
	const theme = useTheme();

	useEffect(() => {
		const length =
			advancedFilter &&
			(advancedFilter.filterScope !== 'any_added' || advancedFilter.countries.filter((lang) => lang[1] == 'exclude').length > 0)
				? 0
				: filter?.length;
		const advancedLength = advancedFilter
			? advancedFilter.filterScope == 'any_added' && advancedFilter.countries.filter((lang) => lang[1] == 'exclude').length == 0
				? 0
				: advancedFilter.countries?.length
			: undefined;

		setFilterLength(length);
		setAdvancedFilterLength(advancedLength);
	}, [filter]);

	return (
		<StyledBox className="flex rounded py-2 pl-2 pr-4 mr-6">
			<Box className="h-16 w-16 flex items-center justify-center px-2">
				<FlagIcon stroke={theme.palette.text.primary} />
			</Box>
			{filterLength > 0 && (
				<Box className="websites-groups flex items-center space-x-4 pl-6">
					{filter
						?.filter((val, index) => index <= 2)
						.map((flag, key) => (
							<ReactCountryFlag
								countryCode={flag}
								aria-label={flag}
								title={flag}
								key={key}
								svg
								style={{
									width: '16px',
									height: '16px',
									marginRight: '5px',
								}}
							/>
						))}
					<span className="text-12">{filterLength > 3 ? `+${filterLength - 3}` : ''}</span>
				</Box>
			)}
			{advancedFilterLength > 0 && (
				<Box className="flex items-center px-6 space-x-4 font-medium websites-groups rounded-e-4" sx={{height: 16}}>
					{advancedFilter?.countries
						?.filter((val, index) => index <= 2)
						.map((flag, key) => (
							<React.Fragment key={key}>
								<ReactCountryFlag
									countryCode={flag[0]}
									aria-label={flag[0]}
									title={`${flag[0]}-${flag[1] == 'include' ? 'in' : 'ex'}`}
									svg
									style={{
										width: '16px',
										height: '16px',
										marginRight: '5px',
									}}
								/>
								{`${flag[1] == 'include' ? '-in' : '-ex'}`}
							</React.Fragment>
						))}
					<span className="ml-4 text-12">{advancedFilterLength > 3 ? `+${advancedFilterLength - 3}` : ''}</span>
				</Box>
			)}
		</StyledBox>
	);
}
