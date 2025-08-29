import { styled, IconButton } from '@mui/material';

const StyledIconButton = styled(IconButton)(({theme}) => ({
	padding: '8px',
	borderRadius: '8px',
	background: theme.palette.background.bg_5,
	display: 'flex',
	justifyContent: 'center',
	alignItems: 'center',
	width: '40px',
	height: '40px',
}));

export default StyledIconButton;