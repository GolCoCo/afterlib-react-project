import React, {useEffect, useState} from 'react';
import {Box, styled, Typography} from '@mui/material';
import {useTheme} from '@mui/material/styles';

const StyledBox = styled(Box)(({theme}) => ({
	border: 'solid 1px ' + theme.palette.text.primary_10,
}));

export default function SelectedGeneralGroupFlat({filter, advancedFilter, show, Icon, subname = 'languages'}) {
	if (!show || (!Boolean(filter) && !Boolean(advancedFilter))) {
		return <></>;
	}
	const [filterLength, setFilterLength] = useState(0);
	const [advancedFilterLength, setAdvancedFilterLength] = useState(0);
	const theme = useTheme();

	useEffect(() => {
		const length =
			advancedFilter &&
			(advancedFilter.filterScope !== 'any_added' || advancedFilter[subname].filter((lang) => lang[1] == 'exclude').length > 0)
				? 0
				: filter?.length;
		const advancedLength = advancedFilter
			? advancedFilter.filterScope == 'any_added' && advancedFilter[subname].filter((lang) => lang[1] == 'exclude').length == 0
				? 0
				: advancedFilter[subname]?.length
			: undefined;

		setFilterLength(length);
		setAdvancedFilterLength(advancedLength);
	}, [filter]);

	return (
		<StyledBox className="flex rounded py-2 pl-2 pr-4 mr-6">
			<Box className="h-16 w-16 flex items-center justify-center px-2">
				<Icon stroke={theme.palette.text.primary} />
			</Box>
			{filterLength > 0 && (
				<Box className="flex items-center h-16">
					<Typography color="text.primary" className="text-12 font-medium capitalize" style={{lineHeight: '24px'}}>
						{filter?.filter((val, index) => index <= 2).join(', ')}
						<span className="text-12">{filterLength > 3 ? `+${filterLength - 3}` : ''}</span>
					</Typography>
				</Box>
			)}
			{advancedFilterLength > 0 && (
				<Box className="flex items-center px-6 space-x-4 font-medium websites-groups rounded-e-4" sx={{height: 16}}>
					<Typography color="text.primary" className="font-medium capitalize text-12">
						{advancedFilter && advancedFilter[subname]
							? advancedFilter[subname]
									.filter((val, index) => index <= 2)
									.map((val) => [val[0] === 'DEU' ? 'GER' : val[0] === 'NLD' ? 'DUT' : val[0], val[1]])
									.map((val) => `${val[0]}-${val[1] == 'include' ? 'in' : 'ex'}`)
									.join(',')
							: ''}
						<span className="ml-4 text-12">{advancedFilterLength > 3 ? `+${advancedFilterLength - 3}` : ''}</span>
					</Typography>
				</Box>
			)}
		</StyledBox>
	);
}
