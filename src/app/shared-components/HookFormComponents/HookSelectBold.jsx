import React from 'react';
import {get} from 'lodash';
import {Controller} from 'react-hook-form';
import {Box, MenuItem, Select, Typography, styled} from '@mui/material';

export const StyledSelect = styled(Select)(({theme}) => ({
	'& .MuiSelect-select': {
		background: theme.palette.background.paper,
		padding: '8px !important',
		display: 'flex',
		alignItems: 'center',
	},
	'& .MuiPopover-paper': {
		height: '220px !important',
	},
}));

export const StyledMenu = styled(MenuItem)(({}) => ({}));

export default function HookSelectBold({control, name, label, errors, options = [], ...props}) {
	return (
		<Controller
			control={control}
			name={name}
			render={({field}) => (
				<Box className="flex flex-col space-y-6 mb-16 w-full">
					<Typography color="text.secondary" className="text-14 font-bold">
						{label}
					</Typography>
					<StyledSelect
						{...field}
						className="mb-24"
						autoFocus
						error={Boolean(get(errors, name))}
						helpertext={get(errors, name)?.message}
						variant="outlined"
						fullWidth
						color="primary"
						MenuProps={{
							anchorOrigin: {
								vertical: 'bottom',
								horizontal: 'left',
							},
							transformOrigin: {
								vertical: 'top',
								horizontal: 'left',
							},
							PaperProps: {
								style: {
									maxHeight: '200px',
								},
							},
						}}
						{...props}
					>
						{options.map((option) => (
							<StyledMenu value={option.value} key={option.value}>
								{option.label}
							</StyledMenu>
						))}
					</StyledSelect>
				</Box>
			)}
		/>
	);
}

HookSelectBold.defaultProps = {
	name: 'name',
	label: '',
	errors: {},
	control: null,
};
