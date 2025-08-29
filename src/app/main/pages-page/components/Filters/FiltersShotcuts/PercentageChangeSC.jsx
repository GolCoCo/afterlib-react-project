import React, {useState} from 'react';
import {Box, Button} from '@mui/material';
import {useTheme} from '@mui/material/styles';
import {CurrentProgressionIcon} from 'app/shared-components/svgs';
import {PercentageChangeMenu} from '../AllFilters/PercentageChange';
import StyledIcon from 'app/shared-components/StyledIcon';

export default function PercentageChangeSC({active = false, disabledSub = true}) {
	const [anchorEl, setAnchorEl] = useState(null);
	const theme = useTheme();
	const open = Boolean(anchorEl);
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
						<CurrentProgressionIcon stroke={theme.palette.text.primary} />
					</StyledIcon>
				}
				color="secondary"
				variant="outlined"
				className="flex items-center justify-between"
				id="trend-factor-list-menu-sc"
				aria-controls={open ? 'trend-factor-menu-sc' : undefined}
				aria-haspopup="true"
				aria-expanded={open ? 'true' : undefined}
				itemstate={open ? 'active' : undefined}
				onClick={handleClick}
			>
				Percentage Change
			</Button>
			<PercentageChangeMenu
				open={open}
				anchorEl={anchorEl}
				handleClose={handleClose}
				className="!max-h-512"
				anchorOrigin={{
					horizontal: 16,
					vertical: 30,
				}}
				disabledSub={disabledSub}
			/>
		</Box>
	);
}
