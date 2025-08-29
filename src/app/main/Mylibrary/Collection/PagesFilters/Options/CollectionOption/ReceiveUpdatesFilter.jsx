import React from 'react';
import {ReceiveUpdateIcon} from 'app/shared-components/svgs';
import {Box, useTheme} from '@mui/material';
import StyledIcon from 'app/shared-components/StyledIcon';

export default function ReceiveUpdatesFilter() {
	const theme = useTheme();

	return (
		<Box className="flex cursor-pointer px-8 w-full h-[3.2rem] hover:bg-[#F5F5FA]">
			<Box className="flex items-center w-full">
				<Box className="flex items-center space-x-10">
					<span className="flex items-center justify-center w-20 h-20">
						<StyledIcon>
							<ReceiveUpdateIcon stroke="#242424" />
						</StyledIcon>
					</span>
					<span className={`font-medium text-14 text-${theme.palette.background.bg_color}`}>Receive updates</span>
				</Box>
			</Box>
		</Box>
	);
}
