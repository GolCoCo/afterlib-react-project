import { Paper, styled } from '@mui/material';

const StyledPaper = styled(Paper)(({theme}) => ({
	borderRadius: '12px',
	border: `1px solid ${theme.palette.divider}`,
	display: 'flex',
	flexDirection: 'column',
	alignItems: 'center',
	justifyContent: 'center',
	boxShadow: 'none',
}));

export default StyledPaper;