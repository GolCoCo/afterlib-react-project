import React, {useEffect} from 'react';
import {PageDetailsIcon, PlusIcon} from 'app/shared-components/svgs';
import {Box, useTheme} from '@mui/material';
import StyledIcon from 'app/shared-components/StyledIcon';

export default function PagesDetailsFilter({...rest}) {
	const theme = useTheme();

	return (
		<Box className="flex cursor-pointer px-8 w-full h-[3.2rem] hover:bg-[#F5F5FA]" {...rest}>
			<Box className="flex items-center w-full">
				<Box className="flex items-center w-full justify-between space-x-10">
					<Box className="flex gap-10 w-full">
						<span className="flex items-center justify-center w-20 h-20">
							<StyledIcon>
								<PageDetailsIcon />
							</StyledIcon>
						</span>
						<span className={`font-medium text-14 text-${theme.palette.background.bg_color}`}>Page details</span>
					</Box>
					<Box className="mr-8">
						<PlusIcon stroke="#999999" />
					</Box>
				</Box>
			</Box>
		</Box>
	);
}
