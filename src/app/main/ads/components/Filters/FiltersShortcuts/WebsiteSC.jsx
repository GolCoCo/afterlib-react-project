import React, {useState} from 'react';
import {Box, Button} from '@mui/material';
import {LinkIcon} from 'app/shared-components/svgs';
import {WebsitesMenu} from '../AllFilters/Websites';
import {ThemeColor} from '../util';

const WebsiteSC = React.memo(() => {
	const [anchorEl, setAnchorEl] = useState(null);
	const open = Boolean(anchorEl);
	const handleClick = (event) => {
		setAnchorEl(event.currentTarget);
	};
	const handleClose = () => {
		setAnchorEl(null);
	};
	return (
		<Box>
			<Box
				className="flex items-center justify-between border text-12 font-medium cursor-pointer px-10 py-7"
				id="website-list-menu-sc"
				aria-controls={open ? 'website-menu-sc' : undefined}
				aria-haspopup="true"
				aria-expanded={open ? 'true' : undefined}
				itemstate={open ? 'active' : undefined}
				onClick={handleClick}
				style={{borderRadius: 4, marginRight: 6}}
			>
				<LinkIcon className="mr-8" stroke={ThemeColor('primary')} />
				Technology
			</Box>
			<WebsitesMenu
				open={open}
				anchorEl={anchorEl}
				handleClose={handleClose}
				className="!max-h-512"
				anchorOrigin={{
					horizontal: 16,
					vertical: 30,
				}}
				is_shortcut={true}
			/>
		</Box>
	);
});

export default WebsiteSC;
