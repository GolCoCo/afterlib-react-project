import React from 'react';
import {styled, Tooltip} from '@mui/material';

const StyledTooltip = styled(({className, ...props}) => <Tooltip {...props} classes={{popper: className}} />)(({theme}) => ({
	[`& .MuiTooltip-tooltip`]: {
		border: 'solid 1px',
		borderRadius: 8,
		color: 'black',
		borderColor: '#ECEFF5',
		backgroundColor: 'white',
		fontSize: 14,
		lineHeight: '20px',
		fontWeight: 400,
	},
}));

export default StyledTooltip;
