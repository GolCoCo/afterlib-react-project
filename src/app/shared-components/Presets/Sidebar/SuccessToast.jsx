import React from 'react';
import {Box, styled, Dialog, DialogContent, useTheme} from '@mui/material';
import {CheckIcon} from 'app/shared-components/svgs';

const TempStyledDialog = styled(Dialog)(({theme}) => ({
	borderRadius: 'none',

	'& .MuiDialog-paper': {
		borderRadius: '8px',
		margin: '0',
		boxShadow: 'none',
		backgroundColor: theme.palette.background.bg_color,
	},
}));

export default function SuccessToast({openToast, setOpenToast}) {
	const theme = useTheme();

	return (
		<TempStyledDialog open={openToast} onClose={() => setOpenToast(false)} sx={{position: 'fixed', top: '80%'}}>
			<DialogContent className="flex flex-row gap-8 ">
				<Box className="flex flex-row items-center gap-8">
					<CheckIcon size={16} stroke="#FFFFFF" />
					<p className="font-normal text-12" style={{color: theme.palette.secondary.main}}>
						Filter preset saved
					</p>
				</Box>
			</DialogContent>
		</TempStyledDialog>
	);
}
