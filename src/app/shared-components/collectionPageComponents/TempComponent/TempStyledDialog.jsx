import {styled, Dialog} from '@mui/material';

const TempStyledDialog = styled(Dialog)(({theme}) => ({
	borderRadius: 'none',

	'& .MuiDialog-paper': {
		borderRadius: '8px',
		margin: '0',
		boxShadow: 'none',
		backgroundColor: theme.palette.background.bg_color,
	},
}));

export default TempStyledDialog;
