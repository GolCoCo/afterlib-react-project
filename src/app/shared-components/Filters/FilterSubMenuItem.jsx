import { Box, Typography, styled } from '@mui/material';
import {
	ArrowForwardIcon,
} from 'app/shared-components/svgs';

export default function FilterSubMenuItem({IconComponent, text, isPopover = false, isBeta = false}) {
    const StyledBox = styled(Box)(({theme}) => ({
        '&:hover': {
            background: "#FFFFFF",
            borderRadius: "8px",
        },
        ...(isPopover && {
            background: "#FFFFFF",
            borderRadius: "8px",
            border: "1px solid #D0D0D0"
        }),
    }));

	return (
        <StyledBox className="flex items-center justify-between w-full cursor-pointer p-8">
            <Box className="flex items-center space-x-6">
                <IconComponent size="16" stroke="#242424" />
                <Typography 
                    className='font-medium text-14' 
                    color="background.bg_color"
                    sx={{
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        maxWidth: "160px"
                    }}
                >
                    {text}
                </Typography>
                {
                    isBeta &&
                    <Box className="border px-4 py-2 rounded-4 font-medium text-12" color="#242424" bgcolor="white" sx={{marginLeft: "1.5rem !important"}}>
                        Beta
                    </Box>
                }
            </Box>
            <Box>
                <ArrowForwardIcon stroke='#999999' />
            </Box>
        </StyledBox>
	);
}