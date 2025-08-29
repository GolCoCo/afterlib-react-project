import React, {useEffect, useState} from 'react';
import {Box, styled, IconButton, Typography} from '@mui/material';
import {
	AverageIcon,
	CloseIcon,
	DuplicationIcon,
	FacebookIconAds,
	FlagIcon,
	InstagramIcon,
	LinkIcon,
	ReachIcon,
	UniqueIcon,
	TimePeriodIcon,
} from './svgs';
import {makeKiroText} from '../utils';
import {adsFilterInitialState} from '../main/ads/store/filterSlice';
import moment from 'moment';
import StyledWebsiteGroup from 'app/shared-components/StyledWebsiteGroup';

export default function SelectedPageDetailGroup({
	filter,
	show,
	onClose = () => {},
	onClick = () => {},
	onAdvancedClose = () => {},
	adsFilters,
	Icon,
}) {
	if (!show) {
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

	const FilterIcon = ({field}) => {
		if (field === 'pageTotalAds') return <DuplicationIcon />;
		else if (field === 'pageUniqueAds') return <UniqueIcon />;
		else if (field === 'pageAverageDuplicates') return <AverageIcon />;
		else if (field === 'pageLikes') return <FacebookIconAds size={16} />;
		else if (field === 'pageIGLikes') return <InstagramIcon />;
		else if (field === 'pageAudienceReach') return <ReachIcon />;
		else if (field === 'pageDateRange') return <TimePeriodIcon />;
	};

	return (
		<StyledWebsiteGroup className="flex items-center">
			<Box className="flex items-center justify-center w-24 h-24 px-6 link-icon rounded-s-8">{Icon}</Box>
			{filteredField.map((field, index) => {
				let title = `${makeKiroText(filter[field][0])} to ${makeKiroText(filter[field][1])}`;
				if (filter[field][1] === adsFilterInitialState[field][1]) {
					title += '+';
				}
				if (field === 'pageDateRange') {
					if (adsFilters && adsFilters['pageDatePeriod'] > 0) {
						title = `Last ${adsFilters['pageDatePeriod']} days`;
					} else {
						title = filter['pageDateRange']?.map((date) => moment(date).format('D MMM YYYY')).join(', ');
					}
				}
				return (
					<Box className="flex items-center h-24 px-6 py-4 space-x-4 font-medium websites-groups rounded-e-8" key={index}>
						<FilterIcon field={field} />
						<Typography color="text.primary" className="font-medium capitalize cursor-pointer text-12 whitespace-nowrap" onClick={onClick}>
							{title}
						</Typography>
						<IconButton
							className="w-14 h-14 flex items-center px-3 !mr-0"
							onClick={(evt) => {
								evt.stopPropagation();
								evt.preventDefault();
								onClose(field);
							}}
						>
							<CloseIcon />
						</IconButton>
					</Box>
				);
			})}
		</StyledWebsiteGroup>
	);
}
