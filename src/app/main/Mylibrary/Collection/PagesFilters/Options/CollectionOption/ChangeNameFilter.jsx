import React from 'react';
import {EditIcon} from 'app/shared-components/svgs';
import {Box, useTheme} from '@mui/material';
import StyledIcon from 'app/shared-components/StyledIcon';

export default function ChangeNameFilter({...rest}) {
	const theme = useTheme();
	return (
		<Box className="flex cursor-pointer px-8 w-full h-[3.2rem] rounded-4 hover:bg-[#F5F5FA]" {...rest}>
			<Box className="flex items-center w-full">
				<Box className="flex items-center space-x-10">
					<span className="flex items-center justify-center w-20 h-20">
						<StyledIcon>
							<EditIcon />
						</StyledIcon>
					</span>
					<span className={`font-medium text-14 text-${theme.palette.background.bg_color}`}>Change name</span>
				</Box>
			</Box>
		</Box>
	);
}
