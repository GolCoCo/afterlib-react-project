import {styled, Tooltip, tooltipClasses} from '@mui/material';
import {isDarkMode} from '../utils';

const StyledHoverMenu = styled(({className, ...props}) => (
	<Tooltip {...props} classes={{popper: className}} disableFocusListener disableTouchListener />
))(({theme}) => ({
	[`& .${tooltipClasses.tooltip}`]: {
		backgroundColor: theme.palette.background.paper,
		color: isDarkMode() ? '#12121F' : theme.palette.text.secondary,
		boxShadow: '0px 0px 1px rgba(0, 0, 0, 0.5), 0px 4px 5px rgba(10, 19, 53, 0.08)',
		fontSize: 10,
		padding: 0,
		borderRadius: '8px',
		marginLeft: '4px !important',
		marginRight: '4px !important',
		marginTop: '4px !important',
		maxWidth: '600px !important',
	},
	[`& .${tooltipClasses.arrow}`]: {
		color: isDarkMode() ? '#FFF' : theme.palette.background.paper,
		marginBottom: '-0.69em !important',
		'&:before': {
			border: 'solid 1px #DCDCE5',
		},
	},

	'& .menu-card': {
		borderRadius: '8px',
		minWidth: '282px',
		padding: '0px',
		marginTop: '4px',
		left: '482px',
		zIndex: 50,
	},
	'& .menu-body': {
		paddingTop: 0,
		paddingBottom: 0,
	},
}));

export default StyledHoverMenu;
