import { Box, styled } from '@mui/material';

const StyledBox = styled(Box)(({theme}) => ({
	'& > button': {
		marginRight: 8,
		marginBottom: 4,
		color: theme.palette.text.primary,
	},
	'& > div': {
		marginRight: 8,
		marginBottom: 4,
	},
	'& svg path': {
		stroke: theme.palette.text.primary,
	},
}));

export default StyledBox;