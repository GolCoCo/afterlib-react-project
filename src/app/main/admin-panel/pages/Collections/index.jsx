import React, {useEffect} from 'react';
import {styled} from '@mui/material/styles';
import FusePageSimple from '@fuse/core/FusePageSimple';
import {useDispatch} from 'react-redux';
import {setBreadcrumbs} from 'app/store/fuse/breadcrumbsSlice';
import CommingSoon from '../../components/ComingSoon';
import CollectionList from './CollectionList';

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

function Collections(props) {
	const dispatch = useDispatch();
	// bread crumbs states
	const breadCrumbs = [
		{
			id: 1,
			name: 'Admin Panel / Collections',
			path: '/admin-panel/collection',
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
				<div className="px-16 md:px-32 py-16 w-full flex flex-col space-y-20">
					<CollectionList />
				</div>
			}
			scroll="content"
		/>
	);
}

export default Collections;
