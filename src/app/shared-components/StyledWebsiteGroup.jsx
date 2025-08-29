import {Box, styled} from '@mui/material';

const StyledWebsiteGroup = styled(Box)(({theme}) => ({
	'.link-icon': {
		background: theme.palette.background.paper,
		// marginRight: 1,
	},
	'.websites-groups': {
		background: theme.palette.background.paper,
	},
	borderRadius: 8,
	border: '0.5px solid #DADADA',
}));

export default StyledWebsiteGroup;
