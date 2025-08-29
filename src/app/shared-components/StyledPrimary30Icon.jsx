import { styled } from '@mui/styles';

const StyledIcon = styled('span')(({theme}) => ({
	'& svg path': {
		stroke: theme.palette.text.primary_30,
	},
}));

export default StyledIcon;
