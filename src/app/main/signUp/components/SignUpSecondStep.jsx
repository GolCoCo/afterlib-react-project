import {yupResolver} from '@hookform/resolvers/yup';
import {useForm} from 'react-hook-form';
import {Button, InputAdornment, Typography, Box, Paper, styled} from '@mui/material';
import {Link, useNavigate} from 'react-router-dom';
import * as yup from 'yup';
import _ from '@lodash';
import {useSnackbar} from 'notistack';
import AfterlibLogo from 'app/shared-components/AfterlibLogo';
import PasswordEyeButton from 'app/shared-components/HookFormComponents/PasswordEyeButton';
import {useState, useEffect} from 'react';
import HookCheckbox from 'app/shared-components/HookFormComponents/HookCheckbox';
import HookTextFieldBold from 'app/shared-components/HookFormComponents/HookTextFieldBold';
import {openTidio} from 'app/utils/index';
import {AuthSpinner} from 'app/shared-components/svgs';
import StyledLink from "app/shared-components/StyledTextLink";
import StyledLinkTypography from "app/shared-components/StyledFontLinkTypography";

const StyledPaper = styled(Paper)(({theme}) => ({
	borderRadius: '8px',
	border: `1px solid ${theme.palette.divider}`,
	display: 'flex',
	flexDirection: 'column',
	alignItems: 'center',
	justifyContent: 'center',
	boxShadow: 'none',
	background: 'transparent',
}));
/**
 * Form Validation Schema
 */
const schema = yup.object().shape({
	firstname: yup.string().required('Please enter your first name').min(3, 'Please enter at least 3 charecters.'),
	lastname: yup.string().required('Please enter your last name').min(3, 'Please enter at least 3 charecters.'),
	email: yup.string().email('You must enter a valid email.').required('You must enter a email.'),
	password: yup.string().min(4, 'Minimum 4 symbols').required('Password is required.'),
	password_confirmation: yup
		.string()
		.oneOf([yup.ref('password'), null], 'Passwords does not match, please check again.')
		.required('Confirm Password is required.'),
	acceptTerms: yup.boolean().oneOf([true], 'The terms and conditions must be accepted.'),
});

const defaultValues = {
	email: '',
	password: '',
	password_confirmation: '',
	acceptTerms: false,
	firstname: '',
	lastname: '',
};

function SignUpSecondStep({handleDetailSave, detailLoading}) {
	const {enqueueSnackbar} = useSnackbar();
	const [visible, setVisible] = useState(false);
	const [visibleConfirmPassword, setVisibleConfirmPassword] = useState(false);
	const [showPasswordPopup, setShowPasswordPopup] = useState(false);

	const [loading, setLoading] = useState(false);
	const {control, formState, handleSubmit, reset, watch} = useForm({
		mode: 'onChange',
		criteriaMode: 'all',
		defaultValues,
		resolver: yupResolver(schema),
	});

	const {isValid, dirtyFields, errors} = formState;
	const password = watch('password');

	const navigate = useNavigate();

	useEffect(() => {
		setLoading(detailLoading);
	}, [detailLoading]);

	function onSubmit({password, email, password_confirmation, acceptTerms, firstname, lastname}) {
		const data = {
			password,
			email,
			password_confirmation,
			acceptTerms,
			firstname,
			lastname,
		};
		handleDetailSave(data);
	}

	const handlePasswordFocus = () => {
		setShowPasswordPopup(true);
	};

	const handlePasswordBlur = () => {
		setShowPasswordPopup(false);
	};

	return (
		<div className="flex items-center justify-center">
			<div className="flex flex-col justify-between px-12 md:px-0">
				<form name="registerForm" noValidate className="flex flex-col justify-center w-full mt-32" onSubmit={handleSubmit(onSubmit)}>
					<StyledPaper className="w-full p-16 md:p-40" sx={{border: 0}}>
						<Typography color="text.primary" className="text-14">
							Step 2 / 3
						</Typography>
						<Typography color="text.secondary" className="mb-24 font-bold text-center text-24">
							Create account
						</Typography>
						<Box className="flex gap-14">
							<HookTextFieldBold
								name="firstname"
								label="First Name"
								control={control}
								errors={errors}
								autoFocus={true}
								fullWidth={false}
								formState={formState}
								type="text"
							/>
							<HookTextFieldBold
								name="lastname"
								label="Last Name"
								control={control}
								errors={errors}
								fullWidth={false}
								formState={formState}
								type="text"
							/>
						</Box>

						<HookTextFieldBold name="email" label="Email" control={control} errors={errors} formState={formState} type="email" />

						<HookTextFieldBold
							name="password"
							label="Password"
							control={control}
							errors={errors}
							type={visible ? 'text' : 'password'}
							onFocus={handlePasswordFocus}
							onBlur={handlePasswordBlur}
							formState={formState}
							helpertext=""
							EndAdornment={
								<Box>
									<Box sx={{position: 'absolute', top: '50%', right: '0px'}}>
										<PasswordEyeButton visible={visible} onChange={(value) => setVisible(value)} />
									</Box>
									{/* {showPasswordPopup && (
                        <PasswordValidPopup password={password} />
                    )} */}
								</Box>
							}
						/>

						<HookTextFieldBold
							name="password_confirmation"
							label="Repeat password"
							control={control}
							errors={errors}
							formState={formState}
							type={visibleConfirmPassword ? 'text' : 'password'}
							EndAdornment={<PasswordEyeButton visible={visibleConfirmPassword} onChange={(value) => setVisibleConfirmPassword(value)} />}
						/>
						<Box className="flex flex-col mb-24 space-y-6 mt-16 w-full items-start">
							<HookCheckbox
								name="acceptTerms"
								label={
									<Typography className="text-14">
										I agree to the
										<StyledLink
											className="ml-2 cursor-pointer underline font-medium hover:opacity-80 !leading-none"
											color="text.primary_20"
											to="/terms?from=sign-up"
										>
											Terms of Service & Privacy Policy
										</StyledLink>
									</Typography>
								}
								control={control}
								errors={errors}
							/>
						</Box>
						<Button
							disabled={_.isEmpty(dirtyFields) || !isValid || loading}
							type="submit"
							variant="contained"
							color="cta"
							className="!p-24 text-14 font-bold"
							fullWidth
						>
							{loading ? (
								<Box>
									<AuthSpinner />
								</Box>
							) : (
								'Create account'
							)}
						</Button>
					</StyledPaper>
				</form>
			</div>
		</div>
	);
}

export default SignUpSecondStep;
