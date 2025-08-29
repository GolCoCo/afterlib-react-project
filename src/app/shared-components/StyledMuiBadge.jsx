import { styled, Badge } from '@mui/material';

const StyledMuiBadge = styled(Badge)(({theme}) => ({
	'& .MuiBadge-badge': {
		background: '#50CD89',
		minWidth: '4px',
		height: '4px',
	},
}));

export default StyledMuiBadge;