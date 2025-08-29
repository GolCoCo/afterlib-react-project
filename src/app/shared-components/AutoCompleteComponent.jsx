import * as React from 'react';
import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';

export default function AutoCompleteComponent({options, label, placeholder, onChange, textFieldProps, ...rest}) {
	return (
		<Autocomplete
			multiple
			id="tags-outlined"
			className="mb-24"
			options={options}
			defaultValue={options}
			filterSelectedOptions
			onChange={onChange}
			isOptionEqualToValue={(option, value) => option.value === value.value}
			renderOption={(props, option) => {
				return (
					<li {...props} key={option.value}>
						{option.label}
					</li>
				);
			}}
			renderInput={(params) => <TextField {...params} label={label} placeholder={placeholder} {...textFieldProps} />}
			{...rest}
		/>
	);
}

AutoCompleteComponent.defaultProps = {
	options: [],
	label: 'Autocomplete',
	placeholder: 'Search',
	textFieldProps: {},
	onChange: () => {},
};
