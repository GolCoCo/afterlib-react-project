import {useState} from 'react';
import {styled} from '@mui/material/styles';
import FusePageSimple from '@fuse/core/FusePageSimple';
import {HiddenPageContent} from './Component/HiddenPageContent';
import {hiddenPageState} from './store/hiddenPageSlice';
import PageRightBar from '../pages-page/PagesListing/PagesRightBar';
import {useSelector} from 'react-redux';
import SummaryCardRightSidebar from '../ads/components/AdCard/SummaryCardRightSidebar';

const Root = styled(FusePageSimple)(({theme}) => ({
	'& .FusePageSimple-header': {
		backgroundColor: theme.palette.background.paper,
		borderBottomWidth: 1,
		borderStyle: 'solid',
		borderColor: theme.palette.divider,
	},
	'& .FusePageSimple-toolbar': {},
	'& .FusePageSimple-content': {},
	'& .FusePageSimple-sidebarHeader': {},
	'& .FusePageSimple-sidebarContent': {},
}));

function HiddenPage(props) {
	const {isShowAdsOrPage} = useSelector(hiddenPageState);

	const [dialogState, setDialogState] = useState({
		open: false,
		data: null,
		type: 'view',
	});

	const [selectedCard, setSelectedCard] = useState(null);
	const [affiliateLink, setAffiliateLink] = useState('');
	const [sidebarWidth, setSidebarWidth] = useState(450);

	return (
		<Root
			content={
				<div className="flex flex-col justify-start w-full h-full gap-16 p-32">
					<HiddenPageContent
						selectedCard={selectedCard}
						setSelectedCard={setSelectedCard}
						affiliateLink={affiliateLink}
						setAffiliateLink={setAffiliateLink}
						state={dialogState}
						setDialogState={setDialogState}
					/>
				</div>
			}
			scroll="content"
			rightSidebarOpen={!isShowAdsOrPage ? dialogState?.open : Boolean(selectedCard)}
			rightSidebarContent={
				!isShowAdsOrPage ? (
					<PageRightBar state={dialogState} handleClose={setDialogState} />
				) : (
					<SummaryCardRightSidebar
						cardData={selectedCard}
						setSelectedCard={setSelectedCard}
						partnerLink={affiliateLink}
						sidebarWidth={sidebarWidth}
						setSidebarWidth={setSidebarWidth}
					/>
				)
			}
			rightSidebarWidth={465}
		/>
	);
}

export default HiddenPage;
