import { styled } from '@mui/material';

const StyledLink = styled('a')(({theme}) => ({
	color: `${theme.palette.cta.main} !important`,
	fontSize: 16,
	fontWeight: 500,
	textDecoration: 'none !important',
}));

export default StyledLink;