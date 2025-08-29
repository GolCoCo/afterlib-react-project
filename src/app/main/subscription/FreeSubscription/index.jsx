import React from 'react';
import {Box, Button, Paper, Typography} from '@mui/material';
import {useSelector} from 'react-redux';
import {selectUser, selectUserProps} from 'app/store/userSlice';
import {Link} from 'react-router-dom';

export default function FreeSubscription() {
	const {freeAccess, isAdmin} = useSelector(selectUserProps);
	const {role} = useSelector(selectUser);
	if (freeAccess === 'true' || isAdmin === 'true') {
		return (
			<Box>
				<Paper className="rounded-8 shadow-0 border-1 p-16 my-32 flex items-center w-full">
					<Box className="w-10/12">
						<Typography className="text-20 font-medium">You have free access</Typography>
						<Typography className="text-12 capitalize">
							Role: {role[0] || 'User'} | Free Access: {freeAccess === 'true' ? 'Yes' : 'No'}
						</Typography>
					</Box>
					{isAdmin !== 'true' && (
						<Button color="cta" variant="contained" className="px-36" LinkComponent={Link} to="/subscription-packages">
							Upgrade plan
						</Button>
					)}
				</Paper>
			</Box>
		);
	}

	return <div></div>;
}
