import React from 'react';
import {Typography} from '@mui/material';

export default function NoPresets() {
	return (
		<>
			<Typography color="text.secondary" className="font-medium" style={{paddingTop: 40}}>
				You dont have presets yet
			</Typography>
			<Typography color="text.primary_30" style={{paddingTop: 5, paddingBottom: 40}}>
				After you select your favourite filters you can save them into the presets and use them later on
			</Typography>
		</>
	);
}
