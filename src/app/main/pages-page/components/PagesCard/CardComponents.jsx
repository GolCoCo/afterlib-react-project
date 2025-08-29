import React from 'react';
import {styled, Button} from '@mui/material';
import {Box} from '@mui/system';

export function IconWithCount({icon, count}) {
	const StyledActiveAdsCount = styled('div')(({theme}) => ({
		'& .active-ads-icon, .active-ads-count': {
			background: theme.palette.background.bg_5,
		},
		'& .active-ads-count': {
			color: theme.palette.text.primary,
		},
	}));

	return (
		<StyledActiveAdsCount className={`flex items-center space-x-1 rounded-4 overflow-hidden my-3 mr-3`}>
			<div className="active-ads-icon min-w-24 min-h-24 px-4 flex items-center justify-center">{icon}</div>
			<div className="active-ads-count w-full h-24 min-w-32 min-h-24 px-10 flex items-center justify-center text-10 font-medium rounded-e-4">
				{count}
			</div>
		</StyledActiveAdsCount>
	);
}

export function PagesCardFooter({cardData, handleClickOnSaveAds}) {
	const StyledPerformanceAdsCount = styled('div')(({theme}) => ({
		'& .performance-ads-icon, .performance-ads-count': {
			background: theme.palette.background.bg_5,
		},
		'& .performance-ads-count': {
			color: theme.palette.text.primary,
		},
	}));

	return (
		<StyledPerformanceAdsCount className={`flex items-center w-full`}>
			<Box className="flex items-center justify-center w-full">
				<Button
					className="mr-8"
					id="all-filters-button"
					onClick={() =>
						window.open(
							`https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=ALL&view_all_page_id=${cardData?.pageId}&search_type=page&media_type=all`,
							'_blank',
							'noreferrer,nofollow,noopener',
						)
					}
					color="secondary"
					variant="outlined"
				>
					Facebook Page
				</Button>
				<Button id="all-filters-button" onClick={(e) => handleClickOnSaveAds(e, cardData)} color="secondary" variant="outlined">
					Saved Ads
				</Button>
			</Box>
		</StyledPerformanceAdsCount>
	);
}
