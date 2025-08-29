import { Box, styled } from '@mui/material';

const StyledLogoContainer = styled(Box)(({theme}) => ({
	border: `1px solid ${theme.palette.divider}`,
	width: '42px',
	minWidth: '42px',
	maxWidth: '42px',
	height: '42px',
	minHeight: '42px',
	maxHeight: '42px',
	'& img': {
		width: '100%',
		height: '100%',
		objectFit: 'cover',
	},
}));

export default StyledLogoContainer;