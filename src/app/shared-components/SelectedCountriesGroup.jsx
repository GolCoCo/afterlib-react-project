import React, {useEffect, useState} from 'react';
import {Box, styled, IconButton} from '@mui/material';
import ReactCountryFlag from 'react-country-flag';
import {CloseIcon, FlagIcon} from './svgs';
import {useTheme} from '@mui/material/styles';
import StyledWebsiteGroup from 'app/shared-components/StyledWebsiteGroup';

export default function SelectedCountriesGroup({filter, advancedFilter, show, onClose = () => {}, onClick = () => {}}) {
	if (!show || (!Boolean(filter) && (!Boolean(advancedFilter) || advancedFilter.countries.length === 0))) {
		return <></>;
	}

	const theme = useTheme();

	const filterLength =
		advancedFilter &&
		(advancedFilter.filterScope !== 'any_added' || advancedFilter.countries.filter((lang) => lang[1] == 'exclude').length > 0)
			? 0
			: filter?.length;
	const advancedFilterLength = advancedFilter
		? advancedFilter.filterScope == 'any_added' && advancedFilter.countries.filter((lang) => lang[1] == 'exclude').length == 0
			? 0
			: advancedFilter.countries?.length
		: undefined;
	return (
		<StyledWebsiteGroup className="flex items-center">
			<Box className="flex items-center justify-center w-24 h-24 px-6 link-icon rounded-s-8 cursor-pointer">
				<FlagIcon stroke={theme.palette.text.primary} strokeWidth={2} />
			</Box>

			<Box className="flex items-center h-24 px-6 py-4 space-x-4 font-medium websites-groups rounded-e-8">
				<Box className="flex items-center" onClick={(event) => onClick(event, advancedFilterLength > 0 ? true : false)}>
					{filterLength > 0 && (
						<Box className="flex space-x-4 cursor-pointer">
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
						</Box>
					)}
					{filterLength > 0 && <span className="ml-4 text-12">{filterLength > 3 ? `+${filterLength - 3}` : ''}</span>}

					{advancedFilterLength > 0 &&
						advancedFilter?.countries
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
					{advancedFilterLength > 0 && <span className="ml-4 text-12">{advancedFilterLength > 3 ? `+${advancedFilterLength - 3}` : ''}</span>}
				</Box>
				<IconButton
					className="w-14 h-14 flex items-center px-3 !mr-0"
					onClick={(evt) => {
						evt.stopPropagation();
						evt.preventDefault();
						onClose();
					}}
				>
					<CloseIcon />
				</IconButton>
			</Box>
		</StyledWebsiteGroup>
	);
}
