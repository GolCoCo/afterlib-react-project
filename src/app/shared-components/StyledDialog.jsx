import {
	Dialog,
	styled
} from '@mui/material';

const StyledDialog = styled(Dialog)(({theme}) => ({
	'& .MuiPaper-root': {
		borderRadius: '16px',
	},
}));

export default StyledDialog;