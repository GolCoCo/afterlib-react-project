import Icon from '@mui/material/Icon';
import {styled} from '@mui/styles';
const StyledIcon = styled(({active = false, ...props}) => <span {...props} />)(({active, theme}) => ({
	position: 'relative',
	'&::before': active
		? {
				content: '""',
				position: 'absolute',
				width: '4px',
				height: '4px',
				backgroundColor: '#50CD89',
				top: '-2px',
				left: '-2px',
				borderRadius: '50%',
		  }
		: {},
}));
export default StyledIcon;
