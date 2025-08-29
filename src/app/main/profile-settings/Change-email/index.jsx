import React, {useEffect, useRef, useState} from 'react';
import {Box, Button, Divider, Typography, styled} from '@mui/material';
import {yupResolver} from '@hookform/resolvers/yup';
import {useForm} from 'react-hook-form';
import * as yup from 'yup';
import HookTextFieldBold from 'app/shared-components/HookFormComponents/HookTextFieldBold';
import {ArrowBackIcon} from 'app/shared-components/svgs';
import _ from '@lodash';
import {useNavigate} from 'react-router-dom';
import {useInitiateUserEmailUpdateMutation, useUserVerifyEmailMutation} from '../api';
import {useSnackbar} from 'notistack';
import JwtService from 'app/auth/services/jwtService';
import {selectUserProps} from 'app/store/userSlice';
import {useSelector} from 'react-redux';

const schema = yup.object().shape({
	email: yup.string().email('You must enter a valid email').required('You must enter a email'),
});

const OTPSchema = yup.object().shape({});

const defaultValues = {
	email: '',
	oldEmail: '',
};

const defaultOTPValues = {
	currentEmail: '',
	newEmail: '',
	currentEmailCode: '',
	newEmailCode: '',
};

const StyledInput = styled('input')(({theme}) => ({
	display: 'flex',
	alignItems: 'center',
	justifyContent: 'center',
	padding: '8px',
	width: '50px',
	height: '50px',
	background: theme.palette.background.paper,
	border: `1px solid ${theme.palette.divider}`,
	borderRadius: '4px',
	textAlign: 'center',
	fontSize: '24px',
	fontWeight: 700,
}));

export default function ChangeEmailPage() {
	const navigate = useNavigate();
	const user = useSelector(selectUserProps);
	const currentOTPRefs = Array.from({length: 6}, () => useRef(null));
	const newOTPRefs = Array.from({length: 6}, () => useRef(null));
	const [OTPForm, setOPTForm] = useState(false);
	const [loading, setLoading] = useState(false);
	const [isBtnDisabled, setIsBtnDisabled] = useState(true);
	const {enqueueSnackbar} = useSnackbar();
	const [initiateUserEmailUpdate, {data, isSuccess, isError, error}] = useInitiateUserEmailUpdateMutation();
	const [userVerifyEmail, {data: verifyResponseData, isSuccess: isVerifySuccess, isError: isVerifyError, error: verifyError}] =
		useUserVerifyEmailMutation();

	const handleInputChange = (e, index, inputName) => {
		const {value} = e.target;
		if (value.length === 1 && index < 5) {
			inputName == 'current' ? currentOTPRefs[index + 1].current.focus() : newOTPRefs[index + 1].current.focus();
		} else if (value.length === 0 && index > 0) {
			inputName == 'current' ? currentOTPRefs[index - 1].current.focus() : newOTPRefs[index - 1].current.focus();
		}
		const otpCurrentValue = currentOTPRefs.map((ref) => ref.current.value).join('');
		const otpNewValue = newOTPRefs.map((ref) => ref.current.value).join('');
		inputName == 'current' ? OTPSetValue('currentEmailCode', otpCurrentValue) : OTPSetValue('newEmailCode', otpNewValue);
		if (otpCurrentValue.length >= 6 && otpNewValue.length >= 6) setIsBtnDisabled(false);
		else setIsBtnDisabled(true);
	};

	const {control, formState, handleSubmit, setValue} = useForm({
		resolver: yupResolver(schema),
		defaultValues: defaultValues,
		mode: 'onChange',
	});
	const {
		control: OTPControl,
		formState: OTPFormState,
		handleSubmit: OTPHandleSubmit,
		setValue: OTPSetValue,
	} = useForm({
		resolver: yupResolver(OTPSchema),
		defaultValues: defaultOTPValues,
		mode: 'onChange',
	});
	const {isValid, dirtyFields, errors} = formState;

	useEffect(() => {
		OTPSetValue('currentEmail', user.email);
		setValue('oldEmail', user.email);
	}, []);

	const onSubmit = (data) => {
		setLoading(true);
		OTPSetValue('newEmail', data.email);
		initiateUserEmailUpdate(data.email);
	};

	const changeEmailOTP = async (data) => {
		setLoading(true);
		userVerifyEmail(data);
	};

	useEffect(() => {
		if (isSuccess) {
			data?.message &&
				enqueueSnackbar(data?.message, {
					variant: 'success',
				});
			setOPTForm(true);
		} else if (isError) {
			error?.data &&
				enqueueSnackbar(error?.data?.message, {
					variant: 'error',
				});
		}
	}, [isSuccess, isError]);

	useEffect(() => {
		if (isVerifySuccess) {
			verifyResponseData?.message &&
				enqueueSnackbar(verifyResponseData?.message, {
					variant: 'success',
				});
			setTimeout(() => {
				JwtService.logout();
			}, [2000]);
		} else if (isVerifyError) {
			verifyError?.data &&
				enqueueSnackbar(verifyError?.data?.message, {
					variant: 'error',
				});
		}
	}, [isVerifySuccess, isVerifyError]);

	return (
		<Box className="flex items-center flex-col justify-center h-auto">
			{/* form */}
			<form className="w-full md:w-4/12" onSubmit={handleSubmit(onSubmit)}>
				<Typography color="text.secondary" className="text-32 font-bold my-32 text-center">
					Change Email
				</Typography>

				<HookTextFieldBold
					name="oldEmail"
					label="Current Email"
					type="email"
					autoFocus={true}
					disabled={true}
					control={control}
					errors={errors}
				/>
				<HookTextFieldBold name="email" label="New Email" type="email" control={control} errors={errors} />
				<Box className="mt-32 w-full flex justify-between">
					<Button color="primary" variant="outlined" startIcon={<ArrowBackIcon />} onClick={() => navigate('/profile-settings')}>
						Return
					</Button>
					<Button color="cta" variant="contained" disabled={_.isEmpty(dirtyFields) || !isValid || OTPForm} type="submit">
						Continue
					</Button>
				</Box>
			</form>
			{OTPForm && (
				<>
					<form className="w-full md:w-4/12" onSubmit={OTPHandleSubmit(changeEmailOTP)}>
						<Divider className="mt-32" />
						<Typography color="text.secondary" className="text-24 font-bold my-10 text-center">
							Enter Current Email OTP
						</Typography>
						<Typography color="text.secondary" className="text-14 font-medium mb-16 text-center">
							Check your current e-mail and enter 6-digit verification code
						</Typography>
						<Box className="flex justify-center items-center space-x-8">
							{currentOTPRefs.map((inputRef, index) => (
								<StyledInput
									key={index}
									type="text"
									maxLength={1}
									name="currentEmailCode"
									control={OTPControl}
									ref={inputRef}
									onChange={(e) => handleInputChange(e, index, 'current')}
								/>
							))}
						</Box>
						<Typography color="text.secondary" className="text-24 mt-24 font-bold my-10 text-center">
							Enter New Email OTP
						</Typography>
						<Typography color="text.secondary" className="text-14 font-medium mb-16 text-center">
							Check your new e-mail and enter 6-digit verification code
						</Typography>
						<Box className="flex justify-center items-center space-x-8">
							{newOTPRefs.map((inputRef, index) => (
								<StyledInput
									key={index}
									type="text"
									maxLength={1}
									name="newEmailCode"
									control={OTPControl}
									ref={inputRef}
									onChange={(e) => handleInputChange(e, index, 'new')}
								/>
							))}
						</Box>

						<Box className="my-32 w-full flex justify-center">
							<Button color="cta" variant="contained" disabled={isBtnDisabled} type="submit">
								Change Email
							</Button>
						</Box>
					</form>
				</>
			)}
		</Box>
	);
}
