import { styled } from '@mui/material';

const StyledStarIcon = styled('span')(({theme}) => ({
	background: theme.palette.background.bg_5,
	width: 20,
	height: 20,
	borderRadius: 4,
	display: 'flex',
	alignItems: 'center',
	justifyContent: 'center',
	'& svg path': {
		stroke: theme.palette.text.primary,
	},
}));

export default StyledStarIcon;