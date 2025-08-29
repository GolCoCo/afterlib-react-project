import React from 'react';
import {Box, Typography} from '@mui/material';

export default function CommingSoon({message}) {
	return (
		<Box style={{height: '85vh'}} className="flex items-center justify-center">
			<Typography className="text-18">{message}</Typography>
		</Box>
	);
}
