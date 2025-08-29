import React, {useEffect, useState} from 'react';
import {Box, styled, Typography} from '@mui/material';
import {actionsList} from 'app/main/ads/components/Filters/AllFilters/CallToAction';
import {useTheme} from '@mui/material/styles';

const StyledBox = styled(Box)(({theme}) => ({
	border: 'solid 1px ' + theme.palette.text.primary_10,
}));

export default function SelectedCTAGroupFlat({filter, show, Icon}) {
	if (!show || !Boolean(filter)) {
		return <></>;
	}
	const [filterLength, setFilterLength] = useState(0);
	const [filtersArray, setFiltersArray] = useState([]);
	const theme = useTheme();

	useEffect(() => {
		setFilterLength(filter.length);
		setFiltersArray(actionsList.filter((action) => filter.includes(action.value)));
	}, [filter]);

	return (
		<StyledBox className="flex rounded py-2 pl-2 pr-4 mr-6">
			<Box className="h-16 w-16 flex items-center justify-center px-2">
				<Icon stroke={theme.palette.text.primary} />
			</Box>
			<Box className="websites-groups flex items-center space-x-4 pl-6 h-16">
				<Typography color="text.primary" className="text-12 font-medium capitalize">
					{filtersArray
						.filter((val, index) => index <= 2)
						.map((val, key) => val.label)
						.join(', ')}

					<span className="text-12">{filterLength > 3 ? `+${filterLength - 3}` : ''}</span>
				</Typography>
			</Box>
		</StyledBox>
	);
}
