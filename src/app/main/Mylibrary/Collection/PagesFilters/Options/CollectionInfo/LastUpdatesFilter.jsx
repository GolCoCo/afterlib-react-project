import React from 'react';
import {CollectionsOptionInfoUpdateIcon} from 'app/shared-components/svgs';
import {Box, useTheme} from '@mui/material';
import StyledIcon from 'app/shared-components/StyledIcon';

export default function LastUpdatesFilter({lastUpdates}) {
	const convertTimestampToDate = (timestamp) => {
		const date = new Date(timestamp);
		const day = String(date.getDate()).padStart(2, '0');
		const month = String(date.getMonth() + 1).padStart(2, '0');
		const year = date.getFullYear();
		return `${day}.${month}.${year}`;
	};
	const convertLastUpdates = convertTimestampToDate(lastUpdates);
	const theme = useTheme();
	return (
		<Box className="group">
			<Box className="flex items-center justify-between w-full">
				<Box className="flex items-center space-x-10">
					<span className="flex items-center justify-center w-20 h-20">
						<StyledIcon>
							<CollectionsOptionInfoUpdateIcon />
						</StyledIcon>
					</span>
					<span className="text-12 font-medium">Last updates {convertLastUpdates}</span>
				</Box>
			</Box>
		</Box>
	);
}
