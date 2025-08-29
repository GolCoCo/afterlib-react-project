import {Pagination, styled} from '@mui/material';

const StyledPagination = styled(Pagination)(({theme}) => ({
	// Styling for medium-sized screens (md)

	// Styling for small-sized screens (sm)
	[theme.breakpoints.down('sm')]: {
		'& .MuiButtonBase-root': {
			minWidth: 22,
			height: 22,
			fontSize: '1.2rem',
		},
		// Add your styles for small-sized screens here
		// For example:
		// backgroundColor: "green",
		// color: "white",
	},
	'& .MuiButtonBase-root': {
		border: 'solid 1px transparent',
		cursor: 'pointer',
	},
	'& .MuiButtonBase-root.Mui-disabled': {
		cursor: 'not-allowed',
	},
	'& .MuiButtonBase-root:hover': {
		border: 'solid 1px #DCDCE5',
		borderRadius: 4,
		background: 'white',
		boxShadow: '0px 4px 5px rgba(10, 19, 53, 0.08)',
	},
	zIndex: 1001,
}));

export default StyledPagination;
