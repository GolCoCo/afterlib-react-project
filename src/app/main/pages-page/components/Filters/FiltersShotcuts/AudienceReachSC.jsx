import React, {useState} from 'react';
import {Box, Button, Typography} from '@mui/material';
import {ReachIcon} from 'app/shared-components/svgs';
import {AudienceReachMenu} from '../AllFilters/AudienceReach';
import StyledIcon from 'app/shared-components/StyledIcon';
import {useTheme} from '@mui/material/styles';
import StyledTooltip, {ComingSoonTooltip} from 'app/shared-components/StyledTooltip';

export default function AudienceReachSC({active = false, disabled = true}) {
	const [anchorEl, setAnchorEl] = useState(null);
	const open = Boolean(anchorEl);
	const theme = useTheme();
	const handleClick = (event) => {
		setAnchorEl(event.currentTarget);
	};
	const handleClose = () => {
		setAnchorEl(null);
	};

	const evtProps = disabled
		? {}
		: {
				onClick: handleClick,
		  };

	return (
		<ComingSoonTooltip disabled={true}>
			<Box>
				<Button
					startIcon={
						<StyledIcon active={active}>
							<ReachIcon stroke={theme.palette.text.primary} />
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
					style={{cursor: 'default'}}
					{...evtProps}
				>
					Audience Reach
				</Button>
				<AudienceReachMenu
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
		</ComingSoonTooltip>
	);
}
