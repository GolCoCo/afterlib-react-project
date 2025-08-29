import {Box} from '@mui/material';
import {useSelector} from 'react-redux';
import {hiddenPageState} from '../store/hiddenPageSlice';
import AdsFilters from '../../ads/components/Filters';
import PageFilters from '../../pages-page/components/Filters';
import ConvertAdsPage from './ConvertAdsPage';
import CardSection from '../../ads/components/CardSection';
import PagesListing from '../../pages-page/PagesListing';

export const HiddenPageContent = ({selectedCard, setSelectedCard, affiliateLink, setAffiliateLink, dialogState, setDialogState}) => {
	const {isShowAdsOrPage} = useSelector(hiddenPageState);

	return (
		<Box className="flex flex-col gap-16 p-32">
			<p className="text-[32px] font-bold text-[#12121F]">Hidden Content</p>
			<ConvertAdsPage />
			{isShowAdsOrPage ? (
				<Box className="flex flex-col gap-16">
					<AdsFilters />
					<CardSection
						selectedCard={selectedCard}
						setSelectedCard={setSelectedCard}
						affiliateLink={affiliateLink}
						setAffiliateLink={setAffiliateLink}
						type={'hiddenContent'}
					/>
				</Box>
			) : (
				<Box className="flex flex-col gap-16">
					<PageFilters />
					<PagesListing dialogState={dialogState} setDialogState={setDialogState} type={'hiddenContent'} />
				</Box>
			)}
		</Box>
	);
};
