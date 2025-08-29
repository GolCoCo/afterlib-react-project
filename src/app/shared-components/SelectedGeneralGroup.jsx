import React, {useEffect, useState} from 'react';
import {Box, styled, IconButton, Typography} from '@mui/material';
import {CloseIcon, FlagIcon, LinkIcon} from './svgs';
import StyledWebsiteGroup from 'app/shared-components/StyledWebsiteGroup';

export default function SelectedLanguageGroup({
	filter,
	advancedFilter,
	show,
	onClose = () => {},
	onClick = () => {},
	Icon,
	advancedName = 'languages',
}) {
	if (!show || (!Boolean(filter) && (!Boolean(advancedFilter) || advancedFilter[advancedName].length === 0))) {
		return <></>;
	}
	const filterLength =
		advancedFilter &&
		(advancedFilter.filterScope !== 'any_added' || advancedFilter[advancedName].filter((lang) => lang[1] == 'exclude').length > 0)
			? 0
			: filter?.length;
	const advancedFilterLength = advancedFilter
		? advancedFilter.filterScope == 'any_added' && advancedFilter[advancedName].filter((lang) => lang[1] == 'exclude').length == 0
			? 0
			: advancedFilter[advancedName]?.length
		: undefined;

	filter = filter?.map((val) => (val === 'DEU' ? 'GER' : val === 'NLD' ? 'DUT' : val));

	return (
		<StyledWebsiteGroup className="flex items-center">
			<Box className="flex items-center justify-center w-24 h-24 px-6 link-icon rounded-s-8">{Icon}</Box>

			<Box className="flex items-center h-24 pr-6 py-4 space-x-4 font-medium websites-groups rounded-e-8">
				<Box className="flex items-center" onClick={(event) => onClick(event, advancedFilterLength > 0 ? true : false)}>
					{filterLength > 0 && (
						<Typography color="text.primary" className="font-medium capitalize cursor-pointer text-12">
							{filter.filter((val, index) => index <= 2).join(', ')}
							<span className="ml-4 text-12">{filterLength > 3 ? `+${filterLength - 3}` : ''}</span>
						</Typography>
					)}
					{advancedFilterLength > 0 && (
						<Typography color="text.primary" className="font-medium capitalize cursor-pointer text-12">
							{advancedFilter[advancedName]
								.filter((val, index) => index <= 2)
								.map((val) => [val[0] === 'DEU' ? 'GER' : val[0] === 'NLD' ? 'DUT' : val[0], val[1]])
								.map((val) => `${val[0]}-${val[1] == 'include' ? 'in' : 'ex'}`)
								.join(',')}
							<span className="ml-4 text-12">{advancedFilterLength > 3 ? `+${advancedFilterLength - 3}` : ''}</span>
						</Typography>
					)}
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
