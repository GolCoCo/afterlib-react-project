import Box from '@mui/material/Box';
import _ from '@lodash';
import SettingsPage from './Settings-Page';
import {useDispatch} from 'react-redux';
import {setBreadcrumbs} from 'app/store/fuse/breadcrumbsSlice';
import {useEffect} from 'react';

function ProfileSettingsPage() {
	const dispatch = useDispatch();
	// bread crumbs states
	const breadCrumbs = [
		{
			id: 1,
			name: 'Profile Settings',
			path: '/profile-settings',
			type: 'redirect',
			onClick: () => {},
			isCurrentPage: true,
		},
	];

	useEffect(() => {
		dispatch(setBreadcrumbs(breadCrumbs));
	}, []);
	return (
		<Box className="flex justify-center">
			<SettingsPage />
		</Box>
	);
}

export default ProfileSettingsPage;
