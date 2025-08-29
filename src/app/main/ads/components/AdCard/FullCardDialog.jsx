import {Box, Dialog, IconButton, Typography} from '@mui/material';
import React, {useState} from 'react';
import {StyledIconButton} from './CardComponents';
import FullscreenIcon from '@mui/icons-material/Fullscreen';
import CloseIcon from '@mui/icons-material/Close';
import AdCard from '.';

export default function FullCardDialog({cardData, index, withoutIcon, onClose}) {
	const [anchorEl, setAnchorEl] = useState(null);
	const open = withoutIcon || Boolean(anchorEl);

	const handleClick = (event) => {
		setAnchorEl(event.currentTarget);
	};
	const handleClose = () => {
		onClose?.();
		setAnchorEl(null);
	};
	return withoutIcon ? (
		<Dialog fullWidth maxWidth="sm" onClose={handleClose} open={open}>
			<Box className="flex justify-between items-center mt-12 mx-12">
				<Typography className="flex-1 ml-16 text-18 font-medium text-center">Full view card</Typography>
				<IconButton onClick={handleClose}>
					<CloseIcon />
				</IconButton>
			</Box>
			<Box className="flex items-center justify-center">
				<Box className="max-w-480 px-24 pb-24">
					<AdCard cardData={cardData} index={index} fullView />
				</Box>
			</Box>
		</Dialog>
	) : (
		<Box>
			<StyledIconButton onClick={handleClick} className="w-20 h-20 p-0 flex items-center justify-center">
				<FullscreenIcon />
			</StyledIconButton>
			<Dialog fullWidth maxWidth="sm" onClose={handleClose} open={open}>
				<Box className="flex justify-between items-center mt-12 mx-12">
					<Typography className="flex-1 ml-16 text-18 font-medium text-center">Full view card</Typography>
					<IconButton onClick={handleClose}>
						<CloseIcon />
					</IconButton>
				</Box>
				<Box className="flex items-center justify-center">
					<Box className="max-w-480 px-24 pb-24">
						<AdCard cardData={cardData} index={index} fullView />
					</Box>
				</Box>
			</Dialog>
		</Box>
	);
}
