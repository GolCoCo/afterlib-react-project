import {styled, Input} from '@mui/material';

const StyledSearch = styled(Input)(({theme}) => ({
	maxHeight: '32px',
	minHeight: '32px',
	width: '100%',
	border: `1px solid ${theme.palette.divider}`,
	borderRadius: '8px',
	fontSize: 12,
	color: theme.palette.text.primary,
	lineHeight: 16,
	fontWeight: 400,
	padding: "3px 8px",
	'& ::placeholder': {
		color: '#999999',
	},
	'& .MuiInputBase-input': {
		height: '32px',  // Set the desired height
		padding: '0',    // Remove padding to ensure proper height fit
		lineHeight: '32px', // Align the text vertically
	},
}));

export default StyledSearch;
