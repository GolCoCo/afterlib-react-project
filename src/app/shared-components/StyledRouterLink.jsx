import { styled } from '@mui/material';
import { Link } from 'react-router-dom';

const StyledRouterLink = styled(Link)(({theme}) => ({
	color: `${theme.palette.cta.main} !important`,
	fontWeight: 500,
	fontSize: 16,
}));

export default StyledRouterLink;