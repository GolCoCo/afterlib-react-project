import React, {useEffect, useState} from 'react';
import {useForm} from 'react-hook-form';
import {yupResolver} from '@hookform/resolvers/yup';
import * as yup from 'yup';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Stack from '@mui/material/Stack';
import {Avatar, Box, Divider, IconButton, Link, Tooltip, Typography, styled} from '@mui/material';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import HookTextFieldBold from 'app/shared-components/HookFormComponents/HookTextFieldBold';
import _ from 'lodash';
import moment from 'moment';
import {BanCell, EmailActiveCell, FreeAccessCell, StatusCell} from '../../components/TableComponents';
import {useSelector} from 'react-redux';
import {selectUsers} from '../../store/userSlice';
import {
	ResetTrailButton,
	ResetCreditsButton,
	SwitchUser,
	ClearTeamButton,
	EditStripeButton,
	EditNoteButton,
	EditPartnerLinkButton,
	UsedCreditShowBoard,
	ForceLogoutUser,
	DisortedModeCheckBox,
	LoginTypeLabel,
	ApprovedAffiliateCheckBox,
} from './Components';
import {
	useChangePasswordMutation,
	useChangeEmailMutation,
	useGetRemainingCreditMutation,
	useChangeSuspiciousModeMutation,
	useChangePaymentMethodMutation,
	useGetUserLoginTypeMutation,
} from '../../api';
import {useSnackbar} from 'notistack';
import {ColorToggleButton} from './NewUserDialog';

const StyledTag = styled(Typography)(({theme}) => ({
	fontSize: 14,
	fontWeight: 500,
}));

const StyledInput = styled(HookTextFieldBold)(() => ({
	'& input': {
		padding: '0 !important',
		paddingLeft: '20px !important',
	},
}));

const StyledCheckCircleOutlineIcon = styled(CheckCircleOutlineIcon)(({theme, active}) => ({
	fill: active === 'true' ? theme.palette.cta.main : theme.palette.text.primary,
}));

const modeData = [
	{
		label: 'High',
		name: 'HIGH',
	},
	{
		label: 'Off',
		name: 'OFF',
	},
	{
		label: 'Neutral',
		name: 'NEUTRAL',
	},
];

const paymethodData = [
	{
		label: 'Stripe',
		name: 'Stripe',
	},
	{
		label: 'PayCEC',
		name: 'PayCEC'
	},
	{
		label: 'None',
		name: 'None'
	}
];

export default function UserDialogBox({state, handleClose, refetchUsers}) {
	let {open, data} = state;
	const [remainingCredits, setRemainingCredits] = useState(state.customCreditNumber);
	const [limitCredits, setLimitCredits] = useState(state.customCreditNumber);
	const [
		changePassword,
		{
			isSuccess: isChangePasswordSuccess,
			isLoading: isChangingPassword,
			isError: isChangePasswordError,
			status: changePasswordStatus,
			error: changePasswordError,
		},
	] = useChangePasswordMutation();

	const [
		changeEmail,
		{
			isSuccess: isChangeEmailSuccess,
			isLoading: isChangingEmail,
			isError: isChangeEmailError,
			status: changeEmailStatus,
			error: changeEmailError,
		},
	] = useChangeEmailMutation();

	const [
		getRemainingCredit,
		{isSuccess: isGetRemainingCreditSuccess, isLoading: isGetRemainingCreditLoading, isError: isGetRemainingCreditError, data: creditData},
	] = useGetRemainingCreditMutation();

	const [
		changeSuspiciousMode,
		{
			isSuccess: isChangeSuspiciousModeSuccess,
			isLoading: isChangeSuspiciousModeLoading,
			isError: isChangeSuspiciousModeError,
			data: changeSuspiciousModeData,
			error: changeSuspiciousModeError,
		},
	] = useChangeSuspiciousModeMutation();

	const [
		changePaymentMethod,
		{
			isSuccess: isChangePaymentMethodSuccess,
			isLoading: isChangePaymentMethodLoading,
			isError: isChangePaymentMethodError,
			data: changePaymentMethodData,
			error: changePaymentMethodError,
		},
	] = useChangePaymentMethodMutation();

	const [
		getUserLoginType,
		{
			isSuccess: isGetUserLoginTypeSuccess,
			isLoading: isGetUserLoginTypeLoading,
			isError: isGetUserLoginTypeError,
			data: userLoginTypeData,
			error: userLoginTypeLoadingError,
		},
	] = useGetUserLoginTypeMutation();

	const {enqueueSnackbar} = useSnackbar();
	const {bannedUsers, activeUsers, freeAccessUsers} = useSelector(selectUsers);
	const [avatarLiteral, setAvatarLiteral] = useState('');

	// password form

	const passwordSchema = yup.object().shape({
		password: yup
			.string()
			.min(4, 'Minimum 4 symbols')
			.required('Password is required')
			.matches(/(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*\W)/, 'Password must have uppercase, lowercase, number, and special character.'),
	});

	const emailSchema = yup.object().shape({
		email: yup.string().email().required('Email is required'),
	});

	const defaultPassword = {
		password: '',
	};

	const defaultEmail = {
		email: '',
	};

	const {
		control: passwordControl,
		formState,
		setValue,
		handleSubmit: handleChangePasswordSubmit,
	} = useForm({
		defaultValues: defaultPassword,
		mode: 'onChange',
		resolver: yupResolver(passwordSchema),
	});

	const {
		control: emailControl,
		formState: emailFormState,
		setValue: setEmailControlValue,
		handleSubmit: handleChangeEmailSubmit,
	} = useForm({
		defaultValues: defaultEmail,
		mode: 'onChange',
		resolver: yupResolver(emailSchema),
	});

	const {errors: emailErrors, dirtyFields: emailDirtyFields, isValid: emailIsValid} = emailFormState;

	const {errors: passwordErrors, dirtyFields: passwordDirtyFields, isValid: passwordIsValid} = formState;

	const PaymentMethod = ({value}) => {
		if (value) {
			return value.toLowerCase() === 'stripe' ? (
				<img alt="payment-method-logo" src="/assets/afterlib/images/payment-cards/stripe.svg" />
			) : value.toLowerCase() === 'fastspring' ? (
				<img alt="payment-method-logo" src="/assets/afterlib/images/payment-cards/fastspring.svg" />
			) : (
				value
			);
		}
		return <StatusCell variant="error">none</StatusCell>;
	};

	const onChangePasswordSubmit = (formData) => {
		changePassword({
			newPassword: formData.password,
			email: data.email,
		});
	};

	const onChangeEmailSubmit = (formData) => {
		changeEmail({
			newEmail: formData.email,
			oldEmail: data.email,
		});
	};

	const onChangeSuspiciousMode = (suspiciousMode) => {
		if (suspiciousMode) {
			changeSuspiciousMode({
				userId: data.id,
				suspiciousMode,
			});
		}
	};

	const onChangePaymentMethod = (paymentMethod) => {
		if (paymentMethod) {
			changePaymentMethod({
				userId: data.id,
				paymentMethod,
			});
		}
	};

	// life cycles
	useEffect(() => {
		if (isChangeSuspiciousModeSuccess) {
			enqueueSnackbar('Suspicious mode is changed successfully', {
				variant: 'success',
			});
			refetchUsers();
		}
		if (isChangeSuspiciousModeError) {
			enqueueSnackbar(changeSuspiciousModeError.data?.message, {
				variant: 'error',
			});
		}
	}, [isChangeSuspiciousModeSuccess, isChangeSuspiciousModeError]);

	useEffect(() => {
		if (isChangePaymentMethodSuccess) {
			enqueueSnackbar('Payment method is changed successfully', {
				variant: 'success',
			});
			refetchUsers();
		}
		if (isChangePaymentMethodError) {
			enqueueSnackbar(changePaymentMethodError.data?.message, {
				variant: 'error',
			});
		}
	}, [isChangePaymentMethodSuccess, isChangePaymentMethodError]);

	useEffect(() => {
		if (data.firstName) {
			setAvatarLiteral(data?.firstName.split('')[0]);
		} else {
			setAvatarLiteral(data?.email.split('')[0]);
		}
		if (data.id) {
			getRemainingCredit({userId: data.id});
			getUserLoginType(data);
		}
	}, [data]);

	useEffect(() => {
		if (isGetRemainingCreditSuccess) {
			setRemainingCredits(creditData.remainingCredits);
			setLimitCredits(creditData.subscriptionCredits);
		}
	}, [isGetRemainingCreditSuccess]);

	useEffect(() => {
		if (isChangePasswordSuccess && changePasswordStatus === 'fulfilled') {
			enqueueSnackbar('Password is changed successfully', {
				variant: 'success',
			});
			setValue('password', '');
		}
		if (isChangePasswordError) {
			enqueueSnackbar(changePasswordError?.message, {variant: 'error'});
		}
	}, [isChangePasswordSuccess, changePasswordStatus, isChangePasswordError, changePasswordError]);

	useEffect(() => {
		if (isChangeEmailSuccess && changeEmailStatus === 'fulfilled') {
			enqueueSnackbar('Email is changed successfully', {
				variant: 'success',
			});
			setEmailControlValue('email', '');
			refetchUsers();
		}
		if (isChangeEmailError) {
			enqueueSnackbar(changePasswordError?.message ?? 'Operation failed', {
				variant: 'error',
			});
		}
	}, [isChangeEmailSuccess, changeEmailStatus, isChangeEmailError, changePasswordError]);

	return (
		<Dialog
			open={open}
			onClose={handleClose}
			fullWidth
			maxWidth="lg"
			classes={{paper: 'rounded-8'}}
			aria-labelledby="alert-dialog-title"
			aria-describedby="alert-dialog-description"
		>
			<DialogTitle id="alert-dialog-title">
				<Box className="flex items-center space-x-14">
					<Avatar sx={{background: ''}}>{avatarLiteral.toUpperCase()}</Avatar>
					<Box className="flex flex-col items-start">
						<Typography className="text-14 font-medium">
							{data.firstName || 'No Name'} {data.lastName || ''}
						</Typography>
						<Typography className="text-12 font-medium">{data.email}</Typography>
					</Box>
				</Box>
			</DialogTitle>
			<Divider />
			<DialogContent className="!px-0 !pt-0">
				<Box className="flex items-start space-x-10">
					<Box className="w-full">
						<form className="px-24 space-x-8 flex justify-between items-center" onSubmit={handleChangeEmailSubmit(onChangeEmailSubmit)}>
							<StyledInput
								name="email"
								label="Change Email"
								disabled={isChangingEmail}
								control={emailControl}
								errors={emailErrors}
								formState={emailFormState}
							/>
							<Button color="cta" disabled={_.isEmpty(emailDirtyFields) || isChangingEmail || !emailIsValid} className="mt-32" type="submit">
								Change
							</Button>
						</form>
					</Box>
					<Box className="w-full">
						<form className="px-24 space-x-8 flex justify-between items-center" onSubmit={handleChangePasswordSubmit(onChangePasswordSubmit)}>
							<StyledInput
								name="password"
								label="Change Password"
								disabled={isChangingPassword}
								control={passwordControl}
								errors={passwordErrors}
								formState={formState}
							/>
							<Button
								color="cta"
								disabled={_.isEmpty(passwordDirtyFields) || isChangingPassword || !passwordIsValid}
								className="mt-32"
								type="submit"
							>
								Change
							</Button>
						</form>
					</Box>
				</Box>
				<Divider className="mt-10 mb-10" />
				<Box className="flex flex-wrap md:flex-nowrap items-start space-x-10">
					{/* left side */}
					<Box className="w-full">
						<Box className="border-b-1">
							<Box className="flex items-center justify-between h-52 px-24 pr-32">
								<StyledTag>Banned:</StyledTag>
								<BanCell row={data} bannedUsers={bannedUsers} />
							</Box>
						</Box>
						<Box className="border-b-1">
							<Box className="flex items-center justify-between h-52 px-24 pr-32">
								<StyledTag>Email Active:</StyledTag>
								<EmailActiveCell row={data} activeUsers={activeUsers} />
							</Box>
						</Box>
						<Box className="border-b-1">
							<Box className="flex items-center justify-between h-52 px-24 pr-32">
								<StyledTag>Free Access:</StyledTag>
								<FreeAccessCell row={data} freeAccessUsers={freeAccessUsers} />
							</Box>
						</Box>
						<Box className="border-b-1">
							<Box className="flex items-center justify-between h-52 px-24 pr-32">
								<StyledTag>Disorted Mode:</StyledTag>
								<DisortedModeCheckBox data={data} />
							</Box>
						</Box>
						{data && data.isAffiliateAccount && (
							<Box className="border-b-1">
								<Box className="flex items-center justify-between h-52 px-24 pr-32">
									<StyledTag>Aprroved Affiliate:</StyledTag>
									<ApprovedAffiliateCheckBox data={data} />
								</Box>
							</Box>
						)}

						<Box className="border-b-1">
							<Box className="flex items-center justify-between h-52 px-24 pr-32">
								<StyledTag>Joined At:</StyledTag>
								<Typography className="pr-4 text-center">{moment(data.createdAt).format('D MMM YYYY')}</Typography>
							</Box>
						</Box>
						<Box className="border-b-1">
							<Box className="flex items-center justify-between h-52 px-24 pr-32">
								<StyledTag>Login Count:</StyledTag>
								<Typography className="pr-4 text-center">{data.countLogin}</Typography>
							</Box>
						</Box>
						<Box className="border-b-1">
							<Box className="flex items-center justify-between h-52 px-24 pr-32">
								<StyledTag>Last Login:</StyledTag>
								<Typography className="pr-4 text-center">{moment(data.lastLoggedInAt).format('D MMM YYYY')}</Typography>
							</Box>
						</Box>
						<Box className="border-b-1">
							<Box className="flex items-center justify-between h-52 px-24 pr-32">
								<StyledTag>Login Type:</StyledTag>
								<Typography className="pr-4 text-center">
									<LoginTypeLabel
										isLoginTypeLoading={isGetUserLoginTypeLoading}
										isLoginTypeLoadingError={isGetUserLoginTypeError}
										data={data}
										loginType={userLoginTypeData ? userLoginTypeData.loginType : ''}
										refetchData={() => getUserLoginType(data)}
									/>
								</Typography>
							</Box>
						</Box>
					</Box>
					{/* right side */}
					<Box className="w-full">
						<Box className="border-b-1">
							<Box className="flex items-center justify-between h-52 px-24 pr-32">
								<StyledTag>Reset Credits:</StyledTag>
								<ResetCreditsButton
									data={data}
									remainingCredits={remainingCredits}
									limitCredits={limitCredits}
									isGetRemainingCreditLoading={isGetRemainingCreditLoading}
									isGetRemainingCreditError={isGetRemainingCreditError}
									handleSuccess={() => getRemainingCredit({userId: data.id})}
								/>
							</Box>
						</Box>
						<Box className="border-b-1">
							<Box className="flex items-center justify-between h-52 px-24 pr-32">
								<StyledTag>Used Credits: </StyledTag>
								<UsedCreditShowBoard
									isGetRemainingCreditLoading={isGetRemainingCreditLoading}
									isGetRemainingCreditError={isGetRemainingCreditError}
									creditData={creditData}
									userData={data}
									fetchCreditData={() => getRemainingCredit({userId: data.id})}
								></UsedCreditShowBoard>
							</Box>
						</Box>
						<Box className="border-b-1">
							<Box className="flex items-center justify-between h-52 px-24 pr-32">
								<StyledTag>Clear Team:</StyledTag>
								<ClearTeamButton userData={data} refetchData={refetchUsers} />
							</Box>
						</Box>
						<Box className="border-b-1">
							<Box className="flex items-center justify-between h-52 px-24 pr-32">
								<StyledTag>Plan:</StyledTag>
								<Typography className="pr-4">{data?.subscription?.subscriptionPlan ?? ''}</Typography>
							</Box>
						</Box>
						<Box className="border-b-1">
							<Box className="flex items-center justify-between h-52 px-24 pr-32">
								<StyledTag>Suspicious Mode:</StyledTag>
								<Stack spacing={2} alignItems="center">
									<ColorToggleButton
										toggleItems={modeData}
										changeHandler={onChangeSuspiciousMode}
										size="small"
										value={data.suspiciousMode ?? 'neutral'}
									/>
								</Stack>
							</Box>
						</Box>
						<Box className="border-b-1">
							<Box className="flex items-center justify-between h-52 px-24 pr-32">
								<StyledTag>Switch Login:</StyledTag>
								<SwitchUser email={data.email} />
							</Box>
						</Box>
						<Box className="border-b-1">
							<Box className="flex items-center justify-between h-52 px-24 pr-32">
								<StyledTag>Force Logout:</StyledTag>
								<ForceLogoutUser email={data.email} />
							</Box>
						</Box>
					</Box>

					<Box className="w-full">
						<Box className="border-b-1">
							<Box className="flex items-center justify-between h-52 px-24 pr-32">
								<StyledTag>PayMethod:</StyledTag>
								{/* <PaymentMethod value={data.subscription.paymentMethod} /> */}
								<Stack spacing={2} alignItems="center">
									<ColorToggleButton
										toggleItems={paymethodData}
										changeHandler={onChangePaymentMethod}
										size="small"
										value={data.subscription.paymentMethod ?? 'None'}
									/>
								</Stack>
							</Box>
						</Box>
						{/* <Box className="border-b-1">
              <Box className="flex items-center justify-between h-52 px-24 pr-32">
                <StyledTag>Partner Link:</StyledTag>
                <Typography>{data.affiliateLink}</Typography>
                <EditPartnerLinkButton data={data} />
              </Box>
            </Box> */}
						<Box className="border-b-1">
							<Box className="flex items-center justify-between h-52 px-24 pr-32">
								<Tooltip title="The number of times your password has been reset or changed.">
									<StyledTag>Reset Count:</StyledTag>
								</Tooltip>
								<Typography className="pr-16">{data.pwResetCount}</Typography>
							</Box>
						</Box>
						<Box className="border-b-1">
							<Box className="flex items-center justify-between h-52 px-24 pr-32">
								<Tooltip title="The most recent date when your password was changed or reset.">
									<StyledTag>Last Reset:</StyledTag>
								</Tooltip>
								<Typography className="pr-16">
									{data.lastPwResetRequestedAt ? moment(data.lastPwResetRequestedAt).format('D MMM YYYY') : '-'}
								</Typography>
							</Box>
						</Box>
						<Box className="border-b-1">
							<Box className="flex items-center justify-between h-52 px-24 pr-32">
								<StyledTag>Customer ID:</StyledTag>
								<a
									href={`https://dashboard.stripe.com/customers/${data.subscription?.stripeCustomerId}`}
									target="_blank"
									rel="noopener noreferrer"
									style={{textDecoration: 'none', color: '#15B725'}}
								>
									{data.subscription?.stripeCustomerId}
								</a>
								<EditStripeButton data={data} />
							</Box>
						</Box>
						<Box className="border-b-1">
							<Box className="flex items-center justify-between h-52 px-24 pr-32">
								<StyledTag>Sub ID:</StyledTag>
								<a
									href={`https://dashboard.stripe.com/subscriptions/${data.subscription?.stripeSubId}`}
									target="_blank"
									rel="noopener noreferrer"
									style={{textDecoration: 'none', color: '#15B725'}}
								>
									{data.subscription?.stripeSubId}
								</a>
								<EditStripeButton data={data} />
							</Box>
						</Box>
						<Box className="border-b-1">
							<Box className="flex items-center justify-between h-52 px-24 pr-32">
								<StyledTag>Note:</StyledTag>
								<Typography>{data.note ? String(data.note).substring(0, 30) + (String(data.note).length > 20 ? '...' : '') : '-'}</Typography>
								<EditNoteButton data={data} />
							</Box>
						</Box>
					</Box>
				</Box>
			</DialogContent>
			<Divider />
			<DialogActions>
				<Button variant="outlined" color="secondary" onClick={handleClose}>
					Close
				</Button>
			</DialogActions>
		</Dialog>
	);
}

UserDialogBox.defaultProps = {
	state: {
		open: false,
		handleClose: () => {},
		data: null,
	},
};
