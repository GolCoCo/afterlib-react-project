import React from 'react';
import {Paper, Typography, Box, IconButton, Divider, Button} from '@mui/material';
import {CopyClipboardIcon} from 'app/shared-components/svgs';
import {openTidio} from 'app/utils/index';
export default function LinkPanel({statisticsInfo, partnerLink}) {
	return (
		<Paper variant="outlined" className="p-16 mt-16">
			<Box className="flex justify-between mb-16">
				<Box>
					<Typography className="font-bold">Referral link</Typography>
					<Typography color="text.primary_30">This link will be used to track referrals back to your account</Typography>
				</Box>
				<Box className="flex items-center px-8 border rounded-4">
					<Typography className="font-bold">{partnerLink}</Typography>
					<IconButton
						onClick={() => {
							navigator.clipboard.writeText(partnerLink);
						}}
					>
						<CopyClipboardIcon />
					</IconButton>
				</Box>
			</Box>
			<Divider />
			<Box className="flex mt-16 justify-between">
				<Box>
					<Typography className="text-24 font-bold">Estimated monthly earning</Typography>
					<Typography className="text-24">${statisticsInfo?.estimatedEarning} USD</Typography>
					<Typography color="text.primary_30">Earnings calculated by number of clicks, conversions, and subscription values</Typography>
				</Box>
				<Box>
					<Button color="secondary" variant="outlined" className="px-36" onClick={openTidio}>
						Request payout
					</Button>
				</Box>
			</Box>
		</Paper>
	);
}
