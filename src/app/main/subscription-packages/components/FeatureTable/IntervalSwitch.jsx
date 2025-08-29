import React from 'react';
import {Box, Typography} from '@mui/material';
import {CustomCheckbox} from 'app/shared-components/CustomCheckbox';

export default function IntervalSwitch({handleToggleInterval, intervalId}) {
	return (
		<Box className="w-full flex justify-center items-center mb-24">
			<Typography color="text.secondary" className="text-16 capitalize">
				Monthly
			</Typography>
			<CustomCheckbox onChange={handleToggleInterval} checked={intervalId ? true : false} />
			<Typography color="text.secondary" className="text-16 capitalize">
				Annually
			</Typography>
			<Typography className="px-4 ml-10 text-12 decrease-val bg-[#28B568] rounded-md text-black">-25%</Typography>
		</Box>
	);
}
