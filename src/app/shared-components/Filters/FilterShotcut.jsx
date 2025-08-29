import React, {useState} from 'react';
import { Box } from '@mui/material';

const FilterShotcut = ({ FilterComponent, IconComponent, displayName, id, controlName, ThemeColor, iconSize = 16 }) => {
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
				id={id}
				aria-controls={open ? controlName : undefined}
				aria-haspopup="true"
				aria-expanded={open ? 'true' : undefined}
				itemstate={open ? 'active' : undefined}
				onClick={handleClick}
				style={{borderRadius: 4, marginRight: 6}}
			>
				<IconComponent className="mr-8" stroke={ThemeColor('primary')} size={iconSize} />
				{displayName}
			</Box>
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

export default FilterShotcut;