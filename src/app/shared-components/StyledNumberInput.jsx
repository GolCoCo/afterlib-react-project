import {styled} from '@mui/material';
import InputNumber from 'rc-input-number';

const StyledNumberInput = styled(InputNumber)(({theme}) => ({
	lineHeight: '16px',
	fontSize: 12,
	fontWeight: 'normal',
	fontFamily: 'Roboto',
	padding: 8,
	color: theme.palette.text.secondary,
	border: `1px solid ${theme.palette.text.primary_10}`,
	borderRadius: 4,
	'& input': {
		width: '100%',
	},
	'&:focus': {
		boxShadow: '0px 4px 6px 0px #0A13351F',
	},
}));

export default StyledNumberInput;
