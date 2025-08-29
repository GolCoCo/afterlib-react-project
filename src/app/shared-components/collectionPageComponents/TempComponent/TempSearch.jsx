import {styled, Input} from '@mui/material';

const TempSearch = styled(Input)(({theme}) => ({
	maxHeight: 32,
	minHeight: 32,
	width: 258,
	border: `1px solid ${theme.palette.divider}`,
	borderRadius: '4px',
	fontSize: 12,
	color: theme.palette.text.primary,
	lineHeight: 16,
	fontWeight: 400,
	padding: 8,
	gap: 6,
	'& ::placeholder': {
		color: theme.palette.text.primary_30,
	},
}));

export default TempSearch;
