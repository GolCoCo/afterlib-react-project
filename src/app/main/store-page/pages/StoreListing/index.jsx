import React, {useEffect} from 'react';
import {styled} from '@mui/material/styles';
import FusePageSimple from '@fuse/core/FusePageSimple';
import AddStoreToolbar from './AddStoreToolbar';
import StoresTable from './StoresTable';
import {useDispatch, useSelector} from 'react-redux';
import {setBreadcrumbs} from 'app/store/fuse/breadcrumbsSlice';
import {closeTopbarNotification, openTopbarNotification} from 'app/store/fuse/topbarNotificationSlice';
import {selectUserProps} from 'app/store/userSlice';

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

export default function StoreListing() {
	const dispatch = useDispatch();
	const {membership} = useSelector(selectUserProps);
	// bread crumbs states
	const breadCrumbs = [
		{
			id: 1,
			name: 'Stores Library',
			path: '/stores',
			type: 'redirect',
			onClick: () => {},
			isCurrentPage: true,
		},
	];

	useEffect(() => {
		dispatch(setBreadcrumbs(breadCrumbs));
		if (membership === 2) {
			dispatch(
				openTopbarNotification({
					message: 'You can create new store in trial version',
					autoClose: false,
					variant: 'warning',
				}),
			);
		}
		return () => {
			dispatch(closeTopbarNotification());
		};
	}, []);

	return (
		<Root
			content={
				<div className="px-16 md:px-24 py-16 w-full">
					{!(membership === 2) && <AddStoreToolbar />}
					<StoresTable />
				</div>
			}
			scroll="content"
		/>
	);
}
