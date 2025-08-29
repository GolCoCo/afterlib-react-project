import React from 'react';
import {Box, Typography, Button} from '@mui/material';
import {useForm} from 'react-hook-form';
import * as yup from 'yup';
import {yupResolver} from '@hookform/resolvers/yup';
import HookTextFieldBold from 'app/shared-components/HookFormComponents/HookTextFieldBold';
import {ArrowBackIcon, LockIcon} from 'app/shared-components/svgs';
import countryList from 'app/shared-components/static/countriesList';
import HookSelectBold from 'app/shared-components/HookFormComponents/HookSelectBold';
import {Link} from 'react-router-dom';

const defaultValues = {
	first_name: '',
	last_name: '',
	email: '',
	country: null,
	address: '',
	appartment: '',
	postal_code: '',
	city: '',
};

const schema = yup.object().shape({
	first_name: yup.string().required('Please enter first name'),
	last_name: yup.string().required('Please enter last name'),
	email: yup.string().email('Email is not valid!').required('Please enter your email'),
	country: yup.string().required('Please select country'),
	address: yup.string().required('Please enter your address'),
	postal_code: yup.string().required('Please enter your postal code'),
	city: yup.string().required('Please enter your city'),
});

export default function BillingInfoForm() {
	const {
		handleSubmit,
		control,
		formState: {errors},
	} = useForm({
		defaultValues,
		resolver: yupResolver(schema),
		mode: 'onChange',
	});

	const onSubmit = (data) => {};

	return (
		<Box>
			<form id="billing-info-form" onSubmit={handleSubmit(onSubmit)}>
				<Box className="flex space-x-16 w-full">
					<HookTextFieldBold name="first_name" errors={errors} control={control} autoFocus={true} label="First name" fullWidth />
					<HookTextFieldBold name="last_name" errors={errors} control={control} label="Last name" fullWidth />
				</Box>

				<HookTextFieldBold name="email" errors={errors} control={control} label="Email" />
				<HookSelectBold name="country" errors={errors} control={control} label="Country/Region" options={countryList} />
				<HookTextFieldBold name="address" errors={errors} control={control} label="Address" />
				<HookTextFieldBold name="appartment" errors={errors} control={control} label="Apartment, suit, etc. (optional)" />
				<Box className="flex space-x-16">
					<HookTextFieldBold name="postal_code" errors={errors} control={control} label="Postal code" />
					<HookTextFieldBold name="city" errors={errors} control={control} label="City" />
				</Box>
			</form>
			<Typography color="text.primary" className="flex items-center space-x-12 text-14 mt-12">
				<span>
					<LockIcon />
				</span>
				<span>Your card payments will be encrypted by 128-bit SSL</span>
			</Typography>
			<Box className="flex items-center justify-between mt-32">
				<Button color="secondary" variant="outlined" startIcon={<ArrowBackIcon />} className="w-76" LinkComponent={Link} to="/subscription">
					Return
				</Button>
				<Button type="submit" form="billing-info-form" color="cta" variant="contained" className="w-120">
					Save
				</Button>
			</Box>
		</Box>
	);
}
