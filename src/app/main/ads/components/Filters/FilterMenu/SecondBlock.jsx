import React from 'react';
import { Box, Typography } from '@mui/material';
import {
	EuropeIconReach,
	PageDetailIcon,
} from 'app/shared-components/svgs';
import { StyledFilterMenuBox } from './AdvancedFilter';
import AudienceReach from './SubComponents/AudienceReach';
import AudienceAge from './SubComponents/AudienceAge';
import AudienceGender from './SubComponents/AudienceGender';

export default function SecondBlock({}) {

	return (
        <StyledFilterMenuBox className='border p-4 rounded-12'>
			<Box className="p-4 rounded-12" sx={{ background: "white" }}>
				<Box className="flex items-center justify-between p-8">
					<Box className="flex items-center justify-between space-x-5">
						<EuropeIconReach size={16} />
						<Typography className="font-medium text-12" color="#666666">
							EU transparency filters
						</Typography>
					</Box>
					<PageDetailIcon size='14' />
				</Box>
				<Box className="rounded-8 flex flex-col" sx={{background: "#EBEBEB"}}>
					<AudienceReach />
					<AudienceAge />
					<AudienceGender />
				</Box>
			</Box>
        </StyledFilterMenuBox>
	);
}