import { styled } from '@mui/material';

const StyledList = styled('ul')(({theme}) => ({
	marginTop: '8px',
	'& li': {
		color: theme.palette.text.primary,
		fontWeight: 500,
		fontSize: 12,
	},
}));

export default StyledList;