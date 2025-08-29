import React, {useState} from 'react';
import { Box, Button } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import StyledIcon from 'app/shared-components/StyledIcon';

const PagesFilterShortcut = ({ active, FilterComponent, IconComponent, displayName, id, controlName }) => {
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
						<IconComponent stroke={theme.palette.text.primary} />
					</StyledIcon>
				}
				color="secondary"
				variant="outlined"
				className="flex items-center justify-between"
				id={id}
				aria-controls={open ? controlName : undefined}
				aria-haspopup="true"
				aria-expanded={open ? 'true' : undefined}
				itemstate={open ? 'active' : undefined}
				onClick={handleClick}
			>
				{displayName}
			</Button>
			<FilterComponent
				open={open}
				anchorEl={anchorEl}
				handleClose={handleClose}
				className="!max-h-512"
				anchorOrigin={{
					horizontal: 16,
					vertical: 30,
				}}
			/>
		</Box>
	);
}

export default PagesFilterShortcut;