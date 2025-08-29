import React from 'react';
import {FacebookIconPages, RedirectIcon} from 'app/shared-components/svgs';
import {Box, useTheme} from '@mui/material';
import StyledIcon from 'app/shared-components/StyledIcon';

export default function CheckFacebookFilter() {
	const theme = useTheme();

	return (
		<Box className="flex cursor-pointer px-8 w-full h-[3.2rem] hover:bg-[#F5F5FA]" onClick={() => {
			window.open('https://www.facebook.com', '_blank');
		}}>
			<Box className="flex items-center w-full">
				<Box className="flex items-center w-full justify-between space-x-10">
					<Box className="flex gap-10 w-full">
						<span className="flex items-center justify-center w-20 h-20">
							<StyledIcon>
								<FacebookIconPages size="20" />
							</StyledIcon>
						</span>
						<span className={`font-medium text-14 text-${theme.palette.background.bg_color}`}>Check Facebook Ads Library </span>
					</Box>
					<Box className="mr-8">
						<RedirectIcon size="16" stroke="#999999" />
					</Box>
				</Box>
			</Box>
		</Box>
	);
}
