import {Button, styled} from '@mui/material';

const StyledButton = styled(Button)(({theme}) => ({
	height: '32px',
	minHeight: '32px',
	background: 'none',
	padding: '6px 8px',
	'&:hover, &:active, &:focus': {
		background: 'none',
		boxShadow: 'none',
	},
	'&:active, &:focus': {
		boxShadow: 'none',
	},
}));

export default StyledButton;