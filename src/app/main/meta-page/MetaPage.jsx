import {useSelector} from 'react-redux';
import {styled, Box} from '@mui/material';
import FusePageSimple from '@fuse/core/FusePageSimple';
import {selectPagesData} from '../pages-page/store/pagesSlice';
import MetaPageContent from './component/metaPageContent';
import HiddenSuccessToast from 'app/shared-components/HiddenSuccessToast';
import CollectionNew from 'app/shared-components/collectionPageComponents/CollectionNew';
import FilterMenu from '../ads/components/Filters/FilterMenu';
import { useState } from 'react';

const Root = styled(FusePageSimple)(({theme}) => ({
	'& .FusePageSimple-header': {
		backgroundColor: theme.palette.background.paper,
		borderBottomWidth: 0,
		borderStyle: 'solid',
		borderColor: theme.palette.divider,
	},
	'& .FusePageSimple-toolbar': {},
	'& .FusePageSimple-content': {
		maxWidth: 'none !important',
	},
	'& .FusePageSimple-sidebarHeader': {},
	'& .FusePageSimple-sidebarContent': {},
}));

const MetaPage = () => {
	const {cardData} = useSelector(selectPagesData);
	const [isFilterMenuShow, setIsFilterMenuShow] = useState(false);

	return (
		<Root
			id="scrollableDiv"
			content={
				<Box className="w-full h-full">
					<MetaPageContent state={cardData} isFilterMenuShow={isFilterMenuShow} setIsFilterMenuShow={setIsFilterMenuShow} />
					<HiddenSuccessToast type="metapage" />
					<CollectionNew />
				</Box>
			}
			scroll="content"
			leftSidebarOpen={isFilterMenuShow}
			leftSidebarContent={<FilterMenu setIsFilterMenuShow={setIsFilterMenuShow} />}
			leftSidebarWidth={260}
		/>
	);
};

export default MetaPage;
