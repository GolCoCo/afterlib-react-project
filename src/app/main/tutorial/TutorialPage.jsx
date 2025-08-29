import {styled} from '@mui/material/styles';
import Box from '@mui/material/Box';
import FusePageSimple from '@fuse/core/FusePageSimple';
import TutorialHomePage from './HomePage';
import {useEffect} from 'react';
import {setBreadcrumbs} from 'app/store/fuse/breadcrumbsSlice';
import {useDispatch} from 'react-redux';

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

function TutorialPage(props) {
	const dispatch = useDispatch();
	// bread crumbs states
	const breadCrumbs = [
		{
			id: 1,
			name: 'Tutorials',
			path: '/tutorials',
			type: 'redirect',
			onClick: () => {},
			isCurrentPage: true,
		},
	];

	useEffect(() => {
		dispatch(setBreadcrumbs(breadCrumbs));
	}, []);

	return (
		<Root
			content={
				<div className="pt-80 pb-32 w-full flex justify-center">
					<Box className="w-full px-10 md:w-1/2">
						<TutorialHomePage />
					</Box>
				</div>
			}
			scroll="content"
		/>
	);
}

export default TutorialPage;
