import Typography from '@mui/material/Typography';
import { styled } from '@mui/material';

const StyledLinkTypography = styled(Typography)(({theme}) => ({
	color: `${theme.palette.text.primary} !important`,
}));

export default StyledLinkTypography;