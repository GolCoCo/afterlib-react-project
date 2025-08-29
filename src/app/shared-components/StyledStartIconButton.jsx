import { Button, styled } from '@mui/material';

const StyledButton = styled(Button)(({theme}) => ({
	height: '24px',
	width: '70px',
	minHeight: '24px',
	padding: '6px 10px',
	'& .MuiButton-startIcon': {
		width: '10px',
		height: '10px',
	},
	'&:hover, &:active, &:focus': {
		height: '24px',
		minHeight: '24px',
		boxShadow: 'none',
		background: theme.palette.background.bg_5,
	},
}));

export default StyledButton;
