import { Box, styled } from '@mui/material';

const StyledChangeBox = styled(Box)(({theme}) => ({
	borderRadius: '4px',
	marginLeft: 4,
	padding: 0,
	height: 16,

	cursor: 'pointer',
	'&.grow-icon.show-outer:hover': {
		borderColor: '#DDD !important',
	},
	'&.grow-icon.show-inner': {
		background: `${theme.palette.text.primary_0} !important`,
		border: 'none !important',
		height: '16px',
		marginLeft: '4px',
		padding: '1px 2px 1px 4px',
	},
	'&.grow-icon.increase': {
		background: theme.palette.background.paper,
		color: '#15B725',
		'& svg': {
			marginTop: 3,
		},
		'& .down-chew': {
			marginTop: 5,
			marginLeft: 5,
			'& path': {
				stroke: '#15B725',
			},
		},
	},
	'&.grow-icon.decrease': {
		background: theme.palette.background.bg_history_dec,
		color: '#D12626',
		'& svg': {
			marginTop: 3,
		},
		'& .down-chew': {
			marginTop: 5,
			marginLeft: 5,
			'& path': {
				stroke: '#D12626',
			},
		},
	},
}));

export default StyledChangeBox;