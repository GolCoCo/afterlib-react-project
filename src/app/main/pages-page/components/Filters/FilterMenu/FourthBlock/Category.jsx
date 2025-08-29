import {Box, Typography, styled} from '@mui/material';
import {ArrowForwardIcon, CategoryIcon} from 'app/shared-components/svgs';

export default function Category() {
	const StyledBox = styled(Box)(({theme}) => ({
		'&:hover': {
			background: '#FFFFFF',
			borderRadius: '8px',
		},
	}));

	return (
		<StyledBox className="flex items-center justify-between w-full cursor-pointer p-8">
			<Box className="flex items-center space-x-6 gap-6">
				<CategoryIcon size="16" stroke="#242424" />
				<Typography className="font-medium text-14" color="background.bg_color">
					Category
				</Typography>
			</Box>
			<Box>
				<ArrowForwardIcon stroke="#999999" />
			</Box>
		</StyledBox>
	);
}
