import {Box, styled} from '@mui/material';

const StarterCard = styled(Box)(({theme}) => ({
	borderRadius: 12,
	background:
		'radial-gradient(63.94% 63.94% at 50% 0%, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0.00) 100%), linear-gradient(0deg, rgba(1, 4, 24, 0.70) 0%, rgba(1, 4, 24, 0.70) 100%), rgba(255, 255, 255, 0.04);',
	boxShadow: '0px 0.5px 0.8px 0px #08112B, 0px 0px 1px 0px rgba(255, 255, 255, 0.40), 0px 0px 0.5px 0px #FFF;',
	backdropFilter: 'blur(6px);',
}));

export default StarterCard;
