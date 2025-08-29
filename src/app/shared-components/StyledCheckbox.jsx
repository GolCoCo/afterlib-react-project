import {styled, Checkbox} from '@mui/material';

const CheckboxIcon = styled('span')(({theme}) => ({
	borderRadius: 4,
	width: 14,
	height: 14,
	backgroundColor: '#DCDCE6',
	'input:hover ~ &': {
		backgroundColor: '#9696B2',
	},
}));

const CheckedIcon = () => (
	<svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
		<rect width="14" height="14" rx="4" fill="#242424" />
		<path d="M4 7.35714L6 9.5L10 4.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
	</svg>
);

const IndeterminateIcon = () => (
	<svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
		<rect width="14" height="14" rx="4" fill="#3E3E66" />
		<rect x="3" y="6" width="8" height="2" fill="white" />
	</svg>
);

const StyledCheckBox = styled((props) => (
	<Checkbox
		icon={<CheckboxIcon />}
		checkedIcon={<CheckedIcon />}
		indeterminateIcon={<IndeterminateIcon />}
		sx={{
			'&:hover': {
				bgcolor: 'transparent',
			},
		}}
		{...props}
	/>
))({});

export default StyledCheckBox;
