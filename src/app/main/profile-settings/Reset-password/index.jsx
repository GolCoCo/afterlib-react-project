import React from 'react';
import {Box, Button, Typography} from '@mui/material';
import {yupResolver} from '@hookform/resolvers/yup';
import {useForm} from 'react-hook-form';
import * as yup from 'yup';
import HookTextFieldBold from 'app/shared-components/HookFormComponents/HookTextFieldBold';
import _ from '@lodash';
import {ArrowBackIcon} from 'app/shared-components/svgs';
import {useNavigate} from 'react-router-dom';

const schema = yup.object().shape({
	newPassword: yup
		.string()
		.min(8, 'Minimum 8 symbols')
		.max(50, 'Maximum 50 symbols')
		.required('Password is required')
		.matches(
			/(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*\W)/,
			'Must Contain One Uppercase, One Lowercase, One Number and One Special Case Character',
		),
	confirmPassword: yup
		.string()
		.oneOf([yup.ref('newPassword'), null], 'Passwords must match with New Password')
		.required('Confirm Password is required'),
});

const defaultValues = {
	newPassword: '',
	confirmPassword: '',
};

export default function ResetPasswordPage() {
	const navigate = useNavigate();
	const {control, formState, handleSubmit} = useForm({
		resolver: yupResolver(schema),
		defaultValues: defaultValues,
		mode: 'onChange',
	});
	const {isValid, dirtyFields, errors} = formState;
	const onSubmit = (formData) => {};
	return (
		<Box className="flex items-center justify-center" style={{height: '70vh'}}>
			{/* form */}
			<form className="w-full md:w-4/12" onSubmit={handleSubmit(onSubmit)}>
				<Typography color="text.secondary" className="text-32 font-bold my-32 text-center">
					Set new password
				</Typography>
				<HookTextFieldBold name="newPassword" label="New password" type="password" control={control} errors={errors} />
				<HookTextFieldBold name="confirmPassword" label="Confirm password" type="password" control={control} errors={errors} />
				<Box className="mt-32 w-full flex justify-between">
					<Button color="primary" variant="outlined" startIcon={<ArrowBackIcon />} onClick={() => navigate('/profile-settings')}>
						Return
					</Button>
					<Button color="cta" variant="contained" disabled={_.isEmpty(dirtyFields) || !isValid} type="submit">
						Set new password
					</Button>
				</Box>
			</form>
		</Box>
	);
}
