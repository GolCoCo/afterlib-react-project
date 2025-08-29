import {IconButton, InputAdornment} from '@mui/material';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import React from 'react';

export default function PasswordEyeButton({visible, onChange, position}) {
	return (
		<InputAdornment position={position}>
			<IconButton onClick={() => onChange(!visible)}>{visible ? <RemoveRedEyeIcon /> : <VisibilityOffIcon />}</IconButton>
		</InputAdornment>
	);
}
PasswordEyeButton.defaultProps = {
	visible: false,
	onChange: () => {},
	position: 'end',
};
