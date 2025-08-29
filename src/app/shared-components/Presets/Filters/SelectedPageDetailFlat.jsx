import React, {useEffect, useState} from 'react';
import {Box, styled, Typography} from '@mui/material';
import {useTheme} from '@mui/material/styles';
import {makeKiroText} from 'app/utils';
import {DuplicationIcon, UniqueIcon, AverageIcon, FacebookIcon, InstagramIcon, ReachIcon, TimePeriodIcon} from 'app/shared-components/svgs';
import moment from 'moment';

const StyledBox = styled(Box)(({theme}) => ({
	border: 'solid 1px ' + theme.palette.text.primary_10,
}));

export default function SelectedPageDetailFlat({filter, show, Icon}) {
	if (!show || !Boolean(filter)) {
		return <></>;
	}

	let pageFilterFields = [
		'pageTotalAds',
		'pageUniqueAds',
		'pageAverageDuplicates',
		'pageLikes',
		'pageIGLikes',
		'pageAudienceReach',
		'pageDateRange',
	];
	const filteredField = Object.keys(filter).filter((val) => pageFilterFields.includes(val));

	if (filteredField.length === 0) return <></>;

	const theme = useTheme();

	const FilterIcon = ({field}) => {
		if (field === 'pageTotalAds') return <DuplicationIcon />;
		else if (field === 'pageUniqueAds') return <UniqueIcon />;
		else if (field === 'pageAverageDuplicates') return <AverageIcon />;
		else if (field === 'pageLikes') return <FacebookIcon />;
		else if (field === 'pageIGLikes') return <InstagramIcon />;
		else if (field === 'pageAudienceReach') return <ReachIcon />;
		else if (field === 'pageDateRange') return <TimePeriodIcon />;
	};

	return (
		<StyledBox className="flex rounded py-2 pl-2 pr-4 mr-6">
			<Box className="h-16 w-16 flex items-center justify-center px-2">
				<Icon stroke={theme.palette.text.primary} />
			</Box>
			{filteredField.map((field, index) => {
				let title = `${makeKiroText(filter[field][0])} to ${makeKiroText(filter[field][1])}`;
				if (field === 'pageDateRange') {
					if (filter['pageDatePeriod'] > 0) {
						title = `Last ${filter['pageDatePeriod']} days`;
					} else {
						title = filter['pageDateRange']?.map((date) => moment(date).format('D MMM YYYY')).join(', ');
					}
				}
				return (
					<Box className="flex items-center h-16 px-6 py-4 space-x-4 font-medium websites-groups rounded-e-4" key={index}>
						<FilterIcon field={field} />
						<Typography color="text.primary" className="font-medium capitalize cursor-pointer text-12 whitespace-nowrap">
							{title}
						</Typography>
					</Box>
				);
			})}
		</StyledBox>
	);
}
