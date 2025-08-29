import React, {useState} from 'react';
import {Box, Button} from '@mui/material';
import {FlagIcon} from 'app/shared-components/svgs';
import {CountriesMenu} from '../AllFilters/Countries';
import StyledIcon from 'app/shared-components/StyledIcon';
import {useTheme} from '@mui/material/styles';
import {ComingSoonTooltip} from 'app/shared-components/StyledTooltip';

export default function CountriesSC({active = false, disabled = false}) {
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
		<ComingSoonTooltip disabled={false}>
			<Box>
				<Box
					className="flex items-center justify-between font-medium border text-12"
					id="countries-list-menu-sc"
					aria-controls={open ? 'countries-menu-sc' : undefined}
					aria-haspopup="true"
					aria-expanded={open ? 'true' : undefined}
					itemstate={open ? 'active' : undefined}
					style={{
						padding: '6px 10px 7px 10px',
						borderRadius: 4,
						cursor: 'pointer',
					}}
					{...evtProps}
				>
					<StyledIcon active={active}>
						<FlagIcon className="mr-8" stroke={theme.palette.text.primary} />
					</StyledIcon>
					Country
				</Box>
				<CountriesMenu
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
		</ComingSoonTooltip>
	);
}
