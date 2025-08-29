import React from 'react';
import {get} from 'lodash';
import {Controller} from 'react-hook-form';
import {Checkbox, FormControl, FormControlLabel, FormHelperText} from '@mui/material';

export default function HookCheckbox({control, errors, label, name, ...props}) {
	const CustomCheckedIcon = () => (
		<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
			<path d="M0 4C0 1.79086 1.79086 0 4 0H16C18.2091 0 20 1.79086 20 4V16C20 18.2091 18.2091 20 16 20H4C1.79086 20 0 18.2091 0 16V4Z" fill="#242424"/>
			<path d="M7.08334 10.3333L9.02779 12.3333L12.9167 7.66667" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
		</svg>
	);
	const CustomCheckboxIcon = () => ( 
		<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
			<path d="M0 4C0 1.79086 1.79086 0 4 0H16C18.2091 0 20 1.79086 20 4V16C20 18.2091 18.2091 20 16 20H4C1.79086 20 0 18.2091 0 16V4Z" fill="#DADADA"/>
		</svg>
	);
	return (
		<Controller
			name={name}
			control={control}
			render={({field}) => (
				<FormControl className="items-center" error={Boolean(get(errors, name))}>
					<FormControlLabel
						label={label}
						control={<Checkbox size="small" color="cta" icon={<CustomCheckboxIcon />} checkedIcon={<CustomCheckedIcon />}  {...field} {...props} style={{padding: 0, marginRight: 5}} />}
						style={{marginLeft: 0, marginRight: 0}}
					/>
					<FormHelperText>{get(errors, name)?.message}</FormHelperText>
				</FormControl>
			)}
		/>
	);
}

HookCheckbox.defaultProps = {
	label: 'Checkbox Label...',
	name: 'checkbox',
	errors: {},
};
