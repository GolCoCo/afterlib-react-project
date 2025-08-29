import { styled } from '@mui/material';
import { Link } from 'react-router-dom';

const StyledLink = styled(Link)(({theme}) => ({
	color: `${theme.palette.text.primary} !important`,
	fontSize: '1.4rem',
}));

export default StyledLink;