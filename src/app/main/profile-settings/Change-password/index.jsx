import React, {useEffect, useState} from 'react';
import {Box, Button, Typography} from '@mui/material';
import {yupResolver} from '@hookform/resolvers/yup';
import {useForm} from 'react-hook-form';
import * as yup from 'yup';
import HookTextFieldBold from 'app/shared-components/HookFormComponents/HookTextFieldBold';
import {ArrowBackIcon} from 'app/shared-components/svgs';
import _ from '@lodash';
import {useNavigate} from 'react-router-dom';
import {useChangePasswordMutation} from '../api';
import JwtService from 'app/auth/services/jwtService';
import {useSnackbar} from 'notistack';
import PasswordEyeButton from 'app/shared-components/HookFormComponents/PasswordEyeButton';

const schema = yup.object().shape({
	oldPassword: yup.string().required('Please enter your current password'),
	newPassword: yup.string().min(4, 'Minimum 4 symbols').max(50, 'Maximum 50 symbols').required('Password is required'),
	// .matches(
	//   /(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*\W)/,
	//   "Must Contain One Uppercase, One Lowercase, One Number and One Special Case Character"
	// ),
	confirmPassword: yup
		.string()
		.oneOf([yup.ref('newPassword'), null], 'Passwords must match with New Password')
		.required('Confirm Password is required'),
});

const defaultValues = {
	oldPassword: '',
	newPassword: '',
	confirmPassword: '',
};

export default function ChangePasswordPage() {
	const navigate = useNavigate();
	const [currentPassVisible, setCurrentPassVisible] = useState(false);
	const [newPassVisible, setNewPassVisible] = useState(false);
	const [confirmPassVisible, setConfirmPassVisible] = useState(false);
	const {enqueueSnackbar} = useSnackbar();
	const [changePassword, {data, isSuccess, isError, error}] = useChangePasswordMutation();
	const {control, formState, handleSubmit} = useForm({
		resolver: yupResolver(schema),
		defaultValues: defaultValues,
		mode: 'onChange',
	});
	const {isValid, dirtyFields, errors} = formState;

	useEffect(() => {
		if (isSuccess) {
			data?.message &&
				enqueueSnackbar(data?.message, {
					variant: 'success',
				});
			setTimeout(() => {
				JwtService.logout();
			}, [2000]);
		} else if (isError) {
			error?.data &&
				enqueueSnackbar(error?.data?.message, {
					variant: 'error',
				});
		}
	}, [isSuccess, isError]);

	const onSubmit = (formData) => {
		changePassword(formData);
	};
	return (
		<Box className="flex items-center justify-center h-screen">
			{/* form */}
			<form className="w-full md:w-4/12" onSubmit={handleSubmit(onSubmit)}>
				<Typography color="text.secondary" className="text-32 font-bold my-32 text-center">
					Change password
				</Typography>
				<HookTextFieldBold
					name="oldPassword"
					label="Current Password"
					control={control}
					errors={errors}
					autoFocus={true}
					formState={formState}
					type={currentPassVisible ? 'text' : 'password'}
					EndAdornment={<PasswordEyeButton visible={currentPassVisible} onChange={setCurrentPassVisible} />}
				/>
				<HookTextFieldBold
					name="newPassword"
					label="New Password"
					control={control}
					formState={formState}
					errors={errors}
					type={newPassVisible ? 'text' : 'password'}
					EndAdornment={<PasswordEyeButton visible={newPassVisible} onChange={setNewPassVisible} />}
				/>
				<HookTextFieldBold
					name="confirmPassword"
					label="Confirm Password"
					control={control}
					errors={errors}
					formState={formState}
					type={confirmPassVisible ? 'text' : 'password'}
					EndAdornment={<PasswordEyeButton visible={confirmPassVisible} onChange={setConfirmPassVisible} />}
				/>
				<Box className="mt-32 w-full flex justify-between">
					<Button color="primary" variant="outlined" startIcon={<ArrowBackIcon />} onClick={() => navigate('/profile-settings')}>
						Return
					</Button>
					<Button color="cta" variant="contained" disabled={_.isEmpty(dirtyFields) || !isValid} type="submit">
						Change password
					</Button>
				</Box>
			</form>
		</Box>
	);
}
