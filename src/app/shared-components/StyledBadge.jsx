import Badge from '@mui/material/Badge';
import {styled} from '@mui/styles';

const StyledBadge = styled(Badge)(({theme}) => ({
	'& .MuiBadge-badge': {
		background: '#50CD89',
		minWidth: '4px',
		height: '4px',
	},
}));
export default StyledBadge;
