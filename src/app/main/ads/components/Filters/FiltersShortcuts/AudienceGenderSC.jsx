import React, {useState} from 'react';
import {Box, Button, Typography} from '@mui/material';
import {AudienceGenderIcon} from 'app/shared-components/svgs';
import {AudienceGenderMenu} from '../AllFilters/AudienceGender';
import {ThemeColor} from '../util';
import StyledTooltip, {ComingSoonTooltip} from 'app/shared-components/StyledTooltip';

export default function AudienceGenderSC({disabled = false}) {
	const [anchorEl, setAnchorEl] = useState(null);
	const open = Boolean(anchorEl);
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
		<ComingSoonTooltip disabled={disabled}>
			<Box>
				<Box
					className={
						'flex items-center justify-between border text-12 font-medium px-10 py-7 ' + (disabled ? 'cursor-default' : 'cursor-pointer')
					}
					id="pp-list-menu-sc"
					aria-controls={open ? 'pp-menu-sc' : undefined}
					aria-haspopup="true"
					aria-expanded={open ? 'true' : undefined}
					itemstate={open ? 'active' : undefined}
					{...evtProps}
					style={{borderRadius: 4, marginRight: 6}}
				>
					<AudienceGenderIcon className="mr-8" stroke={ThemeColor('primary')} />
					Audience Gender
				</Box>
				<AudienceGenderMenu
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
