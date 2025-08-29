import React from 'react';
import {get} from 'lodash';
import {Controller} from 'react-hook-form';
import {Box, TextField, Typography, styled} from '@mui/material';
import { borderRadius } from '@mui/system';

export const StyledInput = styled(TextField)(({theme, isErrorInput}) => ({
	'& .MuiInputBase-adornedStart': {
		background: theme.palette.background.paper,
	},
	'& .MuiInputBase-root': {
		paddingRight: 0,
		borderRadius : '12px'
	},
	'& .MuiOutlinedInput-notchedOutline': {
		borderColor: isErrorInput ? 'red !important' : theme.palette.text.primary_10 + ' !important',
		borderWidth: '1px !important',
	},
	input: {
		background: theme.palette.background.paper,
		fontWeight: 400,
		fontSize: '14px',
		lineHeight: '20px',
		height: '16px',
		letterSpacing: '0.1px',
		color: theme.palette.text.secondary,
		borderRadius : '12px',
		padding: '16px !important',
		'&:focus-visible': {
			outline: 'none',
		}
	}
}));

export default function HookTextFieldBold({
	isErrorInput = false,
	control,
	name,
	label,
	placeHolder,
	errors,
	EndAdornment,
	StartAdornment,
	fullWidth = true,
	isTextArea = false,
	formState,
	...props
}) {
	return (
		<Controller
			control={control}
			name={name}
			render={({field}) => (
				<Box className={`flex flex-col ${fullWidth ? 'w-full' : 'w-1/2'}`}>
					<Typography color="text.secondary" className="font-bold text-sm mt-16 mb-6">
						{label}
					</Typography>

					<StyledInput
						{...field}
						isErrorInput={isErrorInput}
						className=""
						multiline={isTextArea}
						minRows={isTextArea ? 15 : undefined}
						maxRows={isTextArea ? 30 : undefined}
						error={Boolean(get(errors, name))}
						helpertext={get(errors, name)?.message}
						variant="outlined"
						placeholder={placeHolder}
						fullWidth
						color={'primary'}
						InputProps={{
							endAdornment: EndAdornment,
							startAdornment: StartAdornment,
						}}
						{...props}
					/>
					{formState && formState.errors[name] && (
						<Typography color="error.main" className="text-12">
							{formState.errors[name].message}
						</Typography>
					)}
				</Box>
			)}
		/>
	);
}

HookTextFieldBold.defaultProps = {
	name: 'name',
	label: 'Text Field Label',
	errors: {},
	control: null,
};
