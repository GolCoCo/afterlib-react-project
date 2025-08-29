import React, {useEffect, useState} from 'react';
import {Box, styled, IconButton, Typography} from '@mui/material';
import {CloseIcon, DownArrowIcon, UpArrowIcon} from './svgs';
import StyledTooltip from './StyledTooltip';
import StyledWebsiteGroup from 'app/shared-components/StyledWebsiteGroup';

const sortLabels = [
	{value: 'pageName', label: 'Page'},
	{value: 'trendFactor', label: 'Trend'},
	{value: 'performance', label: 'Performance'},
	{value: 'audienceReach', label: 'Reach'},
	{value: 'audienceReachChange7', label: 'Reach change'},
	{value: 'adsTotalDuplicates', label: 'Active ads'},
	{value: 'totalAdsChange7', label: 'Ads change'},
	{value: 'adsAmount', label: 'Unique ads'},
	{value: 'uniqueAdsChange7', label: 'Unique change'},
	{value: 'averageDuplicates', label: 'Average duplicates'},
	{value: 'pageLikes', label: 'Page Likes'},
	{value: 'pageIgFollowers', label: 'Page Followers'},
	{value: 'pageCreatedAt', label: 'Creation date'},
];
export default function SelectedSortGroup({show, sortBy, sortDirection, onClick}) {
	if (!show) {
		return <></>;
	}
	const [sortLabel, setSortLabel] = useState(sortBy);
	useEffect(() => {
		let label = sortLabels.find((item) => item.value == sortBy);
		if (label) setSortLabel(label.label);
	}, [sortBy]);
	return (
		<StyledWebsiteGroup className="flex items-center">
			<Box className="flex items-center h-24 px-6 py-4 space-x-4 font-medium websites-groups rounded-8" onClick={() => onClick()}>
				<Typography color="text.primary" className="font-medium capitalize cursor-pointer text-12">
					Sort by {sortLabel}
				</Typography>
				{sortDirection == 'asc' ? <UpArrowIcon size="16" /> : <DownArrowIcon size="16" />}
			</Box>
		</StyledWebsiteGroup>
	);
}
