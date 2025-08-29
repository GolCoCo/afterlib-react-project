import React from 'react';
import { Box, styled } from '@mui/material';

const StyledBox = React.useMemo(
	() =>
		styled(Box)(({theme}) => ({
			borderRadius: '4px',
			cursor: 'pointer',
			position: 'relative',
			height: 14,
			'&.grow-icon.show-inner': {
				background: `${theme.palette.text.primary_0} !important`,
				border: 'none !important',
				height: '16px',
				marginLeft: '4px',
				padding: '1px 2px 1px 4px',
			},
			'&.grow-icon.increase': {
				background: theme.palette.background.bg_history_inc,
				color: '#15B725',
				'& .down-chew': {
					marginTop: 3,
					marginLeft: 5,
					'& path': {
						stroke: '#15B725',
					},
				},
			},
			'&.grow-icon.decrease': {
				background: theme.palette.background.bg_history_dec,
				color: '#D12626',
				'& .down-chew': {
					marginTop: 3,
					marginLeft: 5,
					'& path': {
						stroke: '#D12626',
					},
				},
			},
		})),
	[],
);

export default StyledBox;