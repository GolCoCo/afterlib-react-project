import {Box, Typography} from '@mui/material';
import React from 'react';
import ProfileDetails from './ProfileDetails';

export default function SettingsPage() {
	return (
		<Box className="w-full md:w-6/12">
			<Typography color="text.secondary" className="text-32 font-bold my-32 text-center">
				Profile settings
			</Typography>
			<ProfileDetails />
		</Box>
	);
}
