import { styled, Link } from '@mui/material';

const StyledLinkTypography = styled(Link)(({theme}) => ({
	color: `${theme.palette.text.primary} !important`,
	fontSize: '1.4rem',
}));

export default StyledLinkTypography;