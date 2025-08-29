import {styled} from '@mui/material/styles';
import FusePageSimple from '@fuse/core/FusePageSimple';
import AddStorePage from './pages/AddStorePage';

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

function StorePage(props) {
	return (
		<Root
			content={
				<div className="px-16 md:px-24 py-16 w-full">
					<AddStorePage />
				</div>
			}
			scroll="content"
		/>
	);
}

export default StorePage;
