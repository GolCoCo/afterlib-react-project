import React from 'react';
import {get} from 'lodash';
import {Controller} from 'react-hook-form';
import {TextField} from '@mui/material';

export default function HookTextField({control, name, label, errors, EndAdornment, ...props}) {
	return (
		<Controller
			control={control}
			name={name}
			render={({field}) => (
				<TextField
					{...field}
					className="mb-24"
					label={label}
					autoFocus
					error={Boolean(get(errors, name))}
					helpertext={get(errors, name)?.message}
					variant="outlined"
					color="cta"
					fullWidth
					InputProps={{
						endAdornment: EndAdornment,
					}}
					{...props}
				/>
			)}
		/>
	);
}

HookTextField.defaultProps = {
	name: 'name',
	label: 'Text Field Label',
	errors: {},
	control: null,
};
