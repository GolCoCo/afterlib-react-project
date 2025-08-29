import React from 'react';
import {Input, Box, styled, FormHelperText} from '@mui/material';

const StyledInput = styled(Input)(({theme}) => ({
	background: theme.palette.background.paper,
	maxHeight: 32,
	minHeight: 32,
	borderRadius: '4px',
	border: `1px solid ${theme.palette.divider}`,
	padding: 8,
	'& ::placeholder': {
		// color: "red",
	},
}));

export default function AppInput({isError, errorMessage, fullWidth, ...props}) {
	return (
		<div className="w-full">
			<StyledInput {...props} disableUnderline fullWidth={fullWidth} />
			{isError && Boolean(errorMessage) && <FormHelperText className="text-12 font-medium text-red-600">{errorMessage}</FormHelperText>}
		</div>
	);
}
