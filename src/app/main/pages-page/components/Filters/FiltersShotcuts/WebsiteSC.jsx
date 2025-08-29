import React, {useState} from 'react';
import {Box, Button} from '@mui/material';
import {LinkIcon} from 'app/shared-components/svgs';
import {WebsitesMenu} from '../AllFilters/Websites';
import StyledIcon from 'app/shared-components/StyledIcon';
import {useTheme} from '@mui/material/styles';

export default function WebsiteSC({active = false}) {
	const [anchorEl, setAnchorEl] = useState(null);
	const open = Boolean(anchorEl);
	const theme = useTheme();
	const handleClick = (event) => {
		setAnchorEl(event.currentTarget);
	};
	const handleClose = () => {
		setAnchorEl(null);
	};
	return (
		<Box>
			<Button
				startIcon={
					<StyledIcon active={active}>
						<LinkIcon stroke={theme.palette.text.primary} />
					</StyledIcon>
				}
				color="secondary"
				variant="outlined"
				className="flex items-center justify-between"
				id="website-list-menu-sc"
				aria-controls={open ? 'website-menu-sc' : undefined}
				aria-haspopup="true"
				aria-expanded={open ? 'true' : undefined}
				itemstate={open ? 'active' : undefined}
				onClick={handleClick}
			>
				Technology
			</Button>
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
}
