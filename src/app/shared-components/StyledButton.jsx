import {Button, styled} from '@mui/material';

const StyledButton = styled(Button)(({theme}) => ({
	'&.btn-default': {
		background: theme.palette.text.primary_0,
		border: '1px solid ' + theme.palette.text.primary_10,
	},
}));

export default StyledButton;
