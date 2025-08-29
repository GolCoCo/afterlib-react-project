import React from 'react';
import {Typography, Box, Input, IconButton, styled} from '@mui/material';
import {MinusIcon, PlusIcon, UserIcon} from 'app/shared-components/svgs';

const SingleSlotEditBox = styled(Input)(({theme}) => ({
	minHeight: 32,
	width: '100%',
	border: `1px solid ${theme.palette.divider}`,
	borderRadius: '4px',
	padding: 4,
	fontSize: 12,
	color: theme.palette.text.primary,
	lineHeight: 16,
	fontWeight: 400,
	backgroundColor: theme.palette.background.bg_0,
	'& .MuiInputBase-input': {
		paddingLeft: 10,
	},
	'&.Mui-error': {
		border: `1px solid ${theme.palette.error.main}`,
	},
	'& ::placeholder': {
		color: theme.palette.text.primary_30,
	},
}));

const SingleSlotEditBoxWithErrorMessage = ({error, ...props}) => {
	return (
		<Box className="mb-14">
			<SingleSlotEditBox error={error ? true : false} {...props} />
			<Typography color={'error'} className="text-8 ml-8">
				{error}
			</Typography>
		</Box>
	);
};

export default function TeamMemberSlots({slots, handleChange, removeSlot, addSlot}) {
	return (
		<Box>
			<Typography color="text.secondary" className="text-32 font-bold mb-14">
				Adding team slots
			</Typography>
			<Typography color="text.secondary" className="text-14 font-bold leading-6 mb-16">
				Team member slots
			</Typography>
			{slots.map((slot, key) => (
				<SingleSlotEditBoxWithErrorMessage
					key={key}
					type="email"
					startAdornment={<UserIcon />}
					endAdornment={
						<IconButton onClick={removeSlot(key)}>
							<MinusIcon />
						</IconButton>
					}
					disableUnderline
					placeholder="Enter e-mail"
					value={slot.email}
					onChange={handleChange(key)}
					error={slot.error}
				/>
			))}
			<SingleSlotEditBox
				startAdornment={<UserIcon />}
				endAdornment={
					<IconButton onClick={addSlot}>
						<PlusIcon />
					</IconButton>
				}
				disableUnderline
				value="Add team members slot"
				disabled
			/>
		</Box>
	);
}
