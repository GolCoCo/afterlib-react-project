import React, {useState} from 'react';
import {ArrowForwardIcon, SquareBoxIcon} from 'app/shared-components/svgs';
import {Box, useTheme, Popover} from '@mui/material';
import StyledIcon from 'app/shared-components/StyledIcon';
import { SaveToCollectionPopover } from 'app/shared-components/SaveToCollectionPopover';

export default function SaveToCollectionFilter({adId}) {
	const theme = useTheme();
	const [anchorEl, setAnchorEl] = useState(null);
	const open = Boolean(anchorEl);

	const handleClose = () => {
		setAnchorEl(null);
	};

	const handleClick = (event) => {
		setAnchorEl(event.currentTarget);
	};

	return (
		<>
			<Box className="flex cursor-pointer px-8 w-full h-[3.2rem] hover:bg-[#F5F5FA]" onClick={handleClick}>
				<Box className="flex items-center w-full justify-between">
					<Box className="flex items-center space-x-10">
						<span className="flex items-center justify-center w-20 h-20">
							<StyledIcon>
								<SquareBoxIcon stroke="#242424" size={20} />
							</StyledIcon>
						</span>
						<span className={`font-medium text-14 text-${theme.palette.background.bg_color}`}>Save to Collection</span>
					</Box>
					<ArrowForwardIcon className="mr-4" />
				</Box>
			</Box>

			<Popover
				id="popover"
				anchorEl={anchorEl}
				open={open}
				onClose={handleClose}
				anchorOrigin={{
					vertical: 'top',
					horizontal: 'right',
				}}
				disableAutoFocus
				PaperProps={{
					style: {
						width: 282,
						marginLeft: 6,
						marginTop: 0,
					},
				}}
			>
				<SaveToCollectionPopover type="ads" activeId={adId} handleClose={handleClose} />
			</Popover>
		</>
	);
}