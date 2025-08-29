import { styled, Tooltip } from '@mui/material';

const StyledTooltip = styled(({className, ...props}) => <Tooltip {...props} classes={{popper: className}} />)(({theme}) => ({
	[`& .MuiTooltip-tooltip`]: {
		color: theme.palette.text.secondary,
		backgroundColor: theme.palette.text.primary_0,
		border: `solid 1px ${theme.palette.text.primary_10}`,
		boxShadow: '0px 0px 1px rgba(0, 0, 0, 0.5), 0px 4px 5px rgba(10, 19, 53, 0.08)',
	},
	[`& .MuiTooltip-arrow:before`]: {
		backgroundColor: theme.palette.text.primary_0,
		borderBottom: `solid 1px ${theme.palette.text.primary_10}`,
		borderRight: `solid 1px ${theme.palette.text.primary_10}`,
	},
}));

export default StyledTooltip;
