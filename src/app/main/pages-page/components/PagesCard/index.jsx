import {Card, CardActions, styled} from '@mui/material';
import React from 'react';
import {PagesCardFooter, IconWithCount} from './CardComponents';
import {
	RocketIcon,
	PerformanceIcon,
	CurrentProgressionIcon,
	FacebookIconAds,
	InstagramIcon,
	TimePeriodIcon,
	UniqueIcon,
	DuplicationIcon,
} from 'app/shared-components/svgs';
import PagesCardHeader from './PagesCardHeader';
import moment from 'moment';
import {SocialButton} from 'app/main/ads/components/AdCard/CardComponents';
import {PageActionCell} from '../../PagesListing/TableComponents';
import websiteList from 'app/shared-components/static/websiteList';

const StyledCard = styled(Card)(({theme}) => ({
	borderRadius: '8px',
	border: `1px solid ${theme.palette.divider}`,
	boxShadow: 'none',
}));

export default function PagesCard({cardData, handleClickOnSaveAds, savedPages, hiddenPages}) {
	return (
		<StyledCard sx={{maxWidth: '100%'}}>
			<div className="flex px-12 py-16 space-x-4 border-b-1">
				<PagesCardHeader cardData={cardData} />
			</div>
			<div className="flex flex-wrap px-12 py-16 border-b-1">
				{cardData?.technologySlugs?.length > 0 &&
					websiteList.filter((website) => cardData?.technologySlugs.includes(website.slug)).length > 0 && (
						<SocialButton technologies={websiteList.filter((website) => cardData?.technologySlugs.includes(website.slug))} />
					)}
				{cardData?.trendFactor > 0 && <IconWithCount icon={<RocketIcon />} count={cardData?.trendFactor} />}
				{cardData?.performance !== 0 && <IconWithCount icon={<PerformanceIcon />} count={cardData?.performance} />}
				{cardData?.adsAmount !== 0 && <IconWithCount icon={<UniqueIcon />} count={cardData?.adsAmount} />}
				{cardData?.adsTotalDuplicates !== 0 && <IconWithCount icon={<DuplicationIcon />} count={cardData?.adsTotalDuplicates} />}
				{cardData?.averageDuplicates && <IconWithCount icon={<CurrentProgressionIcon />} count={cardData?.averageDuplicates} />}
				{cardData?.pageLikes > 0 && <IconWithCount icon={<FacebookIconAds />} count={cardData?.pageLikes} />}
				{cardData?.pageIgFollowers > 0 && <IconWithCount icon={<InstagramIcon />} count={cardData?.pageIgFollowers} />}
				{cardData?.createdAt && <IconWithCount icon={<TimePeriodIcon />} count={moment(cardData?.createdAt).format('MMM DD, YYYY')} />}
			</div>
			<CardActions className="my-8">
				{/* <PagesCardFooter
          cardData={cardData}
          handleClickOnSaveAds={handleClickOnSaveAds}
        /> */}
				<PageActionCell pageData={cardData} savedPages={savedPages} hiddenPages={hiddenPages} />
			</CardActions>
		</StyledCard>
	);
}
