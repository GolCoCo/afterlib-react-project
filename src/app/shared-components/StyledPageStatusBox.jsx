import { Box, styled } from '@mui/material';

const StyledPageStatusBox = styled(Box)(({theme}) => ({
	height: 24,
	marginBottom: 6,
	'& .icon, .count': {
		background: theme.palette.background.bg_5,
	},
	'& .count': {
		color: theme.palette.text.primary,
	},
	'& svg path': {
		stroke: theme.palette.text.primary,
	},
}));

export default StyledPageStatusBox;