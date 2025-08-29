import React from 'react';
import {styled, Tooltip, tooltipClasses} from '@mui/material';

const StyledTooltipBlack = styled(({className, zIndex = 999, ...props}) => (
	<Tooltip {...props} enterDelay={200} classes={{popper: className}} zIndex />
))(({theme, zIndex}) => ({
	[`& .${tooltipClasses.tooltip}`]: {
		maxWidth: 400,
		backgroundColor: theme.palette.background.bg_color,
		color: theme.palette.text.secondary,
		boxShadow: '0px 0px 1px rgba(0, 0, 0, 0.5), 0px 4px 5px rgba(10, 19, 53, 0.08)',
		fontSize: 10,
		padding: '4px 8px',
		borderRadius: '8px',
        height: 32
	},
	[`& .${tooltipClasses.arrow}`]: {
		color: theme.palette.background.bg_color,
		marginBottom: '-0.69em !important',
	},
	[`& .${tooltipClasses.arrow}::before`]: {
		boxShadow: '0px 0px 1px rgba(0, 0, 0, 0.5), 0px 4px 5px rgba(10, 19, 53, 0.08)',
	},
	zIndex: `${zIndex} !important`,
}));

export const ComingSoonTooltip = ({children, disabled, text = 'Coming Soon'}) => {
	return (
		<StyledTooltip
			title={disabled ? text : ''}
			arrow
			placement="top"
			PopperProps={{
				modifiers: [
					{
						name: 'offset',
						options: {
							offset: [0, -5],
						},
					},
				],
			}}
		>
			{children}
		</StyledTooltip>
	);
};

export default StyledTooltipBlack;
