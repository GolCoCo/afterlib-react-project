import { Box, styled } from '@mui/material';

const StyledUrlBox = styled(Box)(({theme}) => ({
    border: `solid 1px ${theme.palette.text.primary_10}`,
}));

export default StyledUrlBox;