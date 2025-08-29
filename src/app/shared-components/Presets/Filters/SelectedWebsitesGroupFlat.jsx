import React, {useEffect, useState} from 'react';
import {Box, styled, Typography} from '@mui/material';
import websiteList from 'app/shared-components/static/websiteList';
import {useTheme} from '@mui/material/styles';

const StyledBox = styled(Box)(({theme}) => ({
	border: 'solid 1px ' + theme.palette.text.primary_10,
}));

export default function SelectedWebsitesGroupFlat({filter, advancedFilter, show, Icon}) {
	if (!show || (!Boolean(filter) && !Boolean(advancedFilter))) {
		return <></>;
	}
	const [filterLength, setFilterLength] = useState(0);
	const [filtersArray, setFiltersArray] = useState([]);
	const [advancedFilterLength, setAdvancedFilterLength] = useState(0);
	const theme = useTheme();

	useEffect(() => {
		const length =
			advancedFilter &&
			(advancedFilter.filterScope !== 'any_added' || advancedFilter.technologies.filter((lang) => lang[1] == 'exclude').length > 0)
				? 0
				: filter?.length;
		const advancedLength = advancedFilter
			? advancedFilter.filterScope == 'any_added' && advancedFilter.technologies.filter((lang) => lang[1] == 'exclude').length == 0
				? 0
				: advancedFilter.technologies?.length
			: undefined;

		setFilterLength(length);
		setAdvancedFilterLength(advancedLength);
		setFiltersArray(websiteList.filter((action) => filter?.includes(action.slug)));
	}, [filter]);

	return (
		<StyledBox className="flex rounded py-2 pl-2 pr-4 mr-6">
			<Box className="h-16 w-16 flex items-center justify-center px-2">
				<Icon stroke={theme.palette.text.primary} />
			</Box>
			{filterLength > 0 && (
				<Box className="flex items-center space-x-4 h-16">
					<Box className="flex space-x-4">
						{filtersArray
							.filter((val, index) => index <= 2)
							.map((val, key) => (
								<img className="w-16 h-16" src={`/assets/afterlib/images/tech-icons/${val.slug}.png`} alt={val.label} title={val.label} key={key} />
							))}
					</Box>
					<Typography color="text.primary" className="text-12 font-medium capitalize">
						<span className="text-12">{filterLength > 3 ? ` +${filterLength - 3}` : ''}</span>
					</Typography>
				</Box>
			)}
			{advancedFilterLength > 0 && (
				<Box className="flex items-center px-6 space-x-4 font-medium websites-groups rounded-e-4" sx={{height: 16}}>
					<Box className="flex space-x-4" sx={{lineHeight: '16px'}}>
						{advancedFilter?.technologies
							.filter((val, index) => index <= 2)
							.map((filter) => ({
								...websiteList.find((item) => item.slug == filter[0]),
								inc: filter[1],
							}))
							.map((val, key) => (
								<React.Fragment key={key}>
									<img className="w-16 h-16" src={`/assets/afterlib/images/tech-icons/${val.slug}.png`} alt={val.label} title={val.label} />
									{`${val.inc == 'include' ? '-in' : '-ex'}`}
								</React.Fragment>
							))}
					</Box>
					<Typography color="text.primary" className="font-medium capitalize text-12">
						<span className="ml-4 text-12">{advancedFilterLength > 3 ? ` +${advancedFilterLength - 3}` : ''}</span>
					</Typography>
				</Box>
			)}
		</StyledBox>
	);
}
