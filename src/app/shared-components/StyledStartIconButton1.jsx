import { Button, styled } from '@mui/material';

const StyledButton = styled(Button)(({theme}) => ({
	height: '20px',
	minHeight: '20px',
	padding: '6px 10px',
	'& .MuiButton-startIcon': {
		width: '12px',
		height: '12px',
	},
	'&:hover, &:active, &:focus': {
		height: '20px',
		minHeight: '20px',
		boxShadow: 'none',
		background: theme.palette.background.bg_5,
	},
}));

export default StyledButton;
