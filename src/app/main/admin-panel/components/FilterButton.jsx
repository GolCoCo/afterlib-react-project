import React from 'react';
import {Button} from '@mui/material';
import {styled} from '@mui/material/styles';

export default styled(({isActive, ...rest}) => <Button {...rest} />)`
	${({theme, isActive}) => ({
		color: theme.palette.text.primary,
		boxShadow: isActive ? `1px 1px 1px 1px ${theme.palette.text.primary_10}` : 'none',
	})}
`;
