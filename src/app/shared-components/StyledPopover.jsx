import React, {useEffect, useState} from 'react';
import {Popover} from '@mui/material';

const StyledPopover = ({closePopover, title, body, popoverClassName, popoverStyle, handleClosePopover, anchorOrigin, transformOrigin}) => {
	const [anchorEl, setAnchorEl] = useState(null);

	const handleClick = (event) => {
		event.stopPropagation();
		setAnchorEl(event.currentTarget);
	};

	const handleClose = () => {
		setAnchorEl(null);
		handleClosePopover && handleClosePopover();
	};

	useEffect(() => {
		setAnchorEl(null);
	}, [closePopover]);

	const open = Boolean(anchorEl);
	const id = open ? 'simple-popover-' + Math.random() : undefined;

	return (
		<>
			<div className="title" aria-describedby={id} variant="contained" onClick={handleClick}>
				{title}
			</div>
			<Popover
				id={id}
				open={open}
				anchorEl={anchorEl}
				onClose={handleClose}
				anchorOrigin={
					anchorOrigin
						? anchorOrigin
						: {
								vertical: 'bottom',
								horizontal: 'center',
						  }
				}
				transformOrigin={
					transformOrigin
						? transformOrigin
						: {
								vertical: 'top',
								horizontal: 'center',
						  }
				}
				className={popoverClassName}
				style={popoverStyle}
			>
				{body}
			</Popover>
		</>
	);
};

export default StyledPopover;
