import { Box, styled } from '@mui/material';

const StyledBox = styled(Box)(({theme}) => ({
	color: theme.palette.cta.main,
}));

export default StyledBox;