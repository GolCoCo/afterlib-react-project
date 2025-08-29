import React, {useEffect} from 'react';
import {styled} from '@mui/material/styles';
import FusePageSimple from '@fuse/core/FusePageSimple';
import {useDispatch} from 'react-redux';
import {setBreadcrumbs} from 'app/store/fuse/breadcrumbsSlice';
import UserList from './UserList';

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

function Users(props) {
	const dispatch = useDispatch();
	// bread crumbs states
	const breadCrumbs = [
		{
			id: 1,
			name: 'Admin Panel / Users',
			path: '/admin-panel',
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
					<UserList />
				</div>
			}
			scroll="content"
		/>
	);
}

export default Users;
