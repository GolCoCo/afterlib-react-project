import { Box, styled } from '@mui/material';

const StyledRadioButton = styled(Box)(({theme, active}) => ({
	border: `2px solid ${theme.palette.divider}`,
	padding: '6px 20px',
	borderRadius: '8px',
	cursor: 'pointer',
	...(active === 'true' && {
		border: `2px solid ${theme.palette.cta.dark}`,

		background: theme.palette.cta.light,
	}),
}));

export default StyledRadioButton;