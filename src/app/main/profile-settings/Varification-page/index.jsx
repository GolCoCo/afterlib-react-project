import React, {useRef} from 'react';
import {Box, Button, Typography, styled} from '@mui/material';
import _ from '@lodash';
import {ArrowBackIcon} from 'app/shared-components/svgs';
import {useNavigate} from 'react-router-dom';

const StyledInput = styled('input')(({theme}) => ({
	display: 'flex',
	alignItems: 'center',
	justifyContent: 'center',
	padding: '8px',
	width: '61px',
	height: '61px',
	background: theme.palette.background.paper,
	border: `1px solid ${theme.palette.divider}`,
	borderRadius: '4px',
	textAlign: 'center',
	fontSize: '28px',
	fontWeight: 700,
}));

export default function VarificationPage() {
	const navigate = useNavigate();
	const inputRefs = Array.from({length: 6}, () => useRef(null));

	const handleInputChange = (e, index) => {
		const {value} = e.target;
		if (value.length === 1 && index < 5) {
			inputRefs[index + 1].current.focus();
		} else if (value.length === 0 && index > 0) {
			inputRefs[index - 1].current.focus();
		}
	};
	return (
		<Box className="flex items-center justify-center" style={{height: '70vh'}}>
			{/* form */}
			<form className="w-full md:w-4/12">
				<Typography color="text.secondary" className="text-32 font-bold my-10 text-center">
					Enter verification code
				</Typography>
				<Typography color="text.secondary" className="text-14 font-medium mb-32 text-center">
					Check your e-mail agent and enter 6-digit verification code
				</Typography>
				<Box className="flex space-x-16">
					{inputRefs.map((inputRef, index) => (
						<StyledInput key={index} type="text" maxLength={1} ref={inputRef} onChange={(e) => handleInputChange(e, index)} />
					))}
				</Box>

				<Box className="mt-32 w-full flex justify-between">
					<Button color="primary" variant="outlined" startIcon={<ArrowBackIcon />} onClick={() => navigate('/profile-settings/change-password')}>
						Return
					</Button>
					<Button color="cta" variant="contained" type="submit">
						Continue
					</Button>
				</Box>
			</form>
		</Box>
	);
}
