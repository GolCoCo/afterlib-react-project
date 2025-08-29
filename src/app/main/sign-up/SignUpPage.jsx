import {yupResolver} from '@hookform/resolvers/yup';
import {useForm} from 'react-hook-form';
import {Button, InputAdornment, Typography, Box, Paper, styled} from '@mui/material';
import {Link, useNavigate} from 'react-router-dom';
import * as yup from 'yup';
import _ from '@lodash';
import {useSnackbar} from 'notistack';
import jwtService from '../../auth/services/jwtService';
import AfterlibLogo from 'app/shared-components/AfterlibLogo';
import PasswordEyeButton from 'app/shared-components/HookFormComponents/PasswordEyeButton';
import {useState, useEffect} from 'react';
import HookCheckbox from 'app/shared-components/HookFormComponents/HookCheckbox';
import HookTextFieldBold from 'app/shared-components/HookFormComponents/HookTextFieldBold';
import {openTidio} from 'app/utils/index';
import PasswordValidPopup from './PasswordValidPopup';
import {AuthSpinner} from 'app/shared-components/svgs';
import StyledLink from "app/shared-components/StyledTextLink";
import StyledLinkTypography from "app/shared-components/StyledFontLinkTypography";
import StyledPaper from "app/shared-components/StyledPaper";
import { ArrowBackIcon } from 'app/shared-components/svgs';

/**
 * Form Validation Schema
 */
const schema = yup.object().shape({
	firstname: yup.string().required('Please enter your first name').min(3, 'Please enter at least 3 charecters.'),
	lastname: yup.string().required('Please enter your last name').min(3, 'Please enter at least 3 charecters.'),
	email: yup.string().email('You must enter a valid email.').required('You must enter a email.'),
	password: yup.string().min(4, '').required(''),
	password_confirmation: yup
		.string()
		.oneOf([yup.ref('password'), null], "Password isn't matching.")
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

function SignUpPage(props) {
	const {enqueueSnackbar} = useSnackbar();
	const [visible, setVisible] = useState(false);
	const [visibleConfirmPassword, setVisibleConfirmPassword] = useState(false);
	const [showPasswordPopup, setShowPasswordPopup] = useState(false);
	const [validPassword, setValidPassword] = useState({ validLength : false, letters : false, numbers : false, specialCharacters : false });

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
		setValidPassword({
			validLength: password.length >= 8,
			letters: /[a-zA-Z]/.test(password),
			numbers: /\d/.test(password),
			specialCharacters: /[!@#$%^&*(),.?":{}|<>]/.test(password),
		});
	}, [password]);

	function getCookieItem(cookieName) {
		const name = cookieName + '=';
		const decodedCookie = decodeURIComponent(document.cookie);
		const cookieArray = decodedCookie.split(';');
		for (let i = 0; i < cookieArray.length; i++) {
			let cookie = cookieArray[i];
			while (cookie.charAt(0) === ' ') {
				cookie = cookie.substring(1);
			}
			if (cookie.indexOf(name) === 0) {
				return cookie.substring(name.length, cookie.length);
			}
		}
		return '';
	}

	function deleteCookieItem(name) {
		document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:01 GMT; path=/';
	}

	function onSubmit({password, email, password_confirmation, acceptTerms, firstname, lastname}) {
		setLoading(true);

		const referralName = getCookieItem('partner');

		const data = {
			password,
			email,
			password_confirmation,
			acceptTerms,
			firstname,
			lastname,
		};

		if (referralName) data.affiliateLink = referralName;

		jwtService
			.createUser(data)
			.then((responseData) => {
				// No need to do anything, registered user data will be set at app/auth/AuthContext
				deleteCookieItem('partner');
				enqueueSnackbar(responseData.message, {variant: 'success'});
				// const {securityToken, userId, code} = responseData.data;
				// navigate("/confirm-email?param1=" + userId + "&param2=" + securityToken + "&param3=" + code);
				dataLayer.push({
					event: 'signup',
					signup: {
						method: 'Email',
						firstname: firstname,
						lastname: lastname,
						email: email,
						created_on: new Date(),
					},
				});

				navigate('/confirm-email');
			})
			.catch((error) => {
				enqueueSnackbar(error?.message, {variant: 'error'});
			})
			.finally(() => {
				setLoading(false);
			});
	}

	const handlePasswordFocus = () => {
		setShowPasswordPopup(true);
	};

	const handlePasswordBlur = () => {
		setShowPasswordPopup(false);
	};

	return (
		<div className="flex items-center justify-center">
			<Button className='bg-white absolute left-16 top-16' href="/sign-in"><ArrowBackIcon className="mr-5"></ArrowBackIcon>Return</Button>
			<div className="flex flex-col justify-between h-screen px-12 md:px-0">
				{/* logo */}
				<div className="flex justify-center">
					<AfterlibLogo />
				</div>

				{/* centeral content */}
				<form name="registerForm" noValidate className="flex flex-col justify-center w-full mt-32" onSubmit={handleSubmit(onSubmit)}>
					<StyledPaper className="w-full p-16 md:w-400 md:p-24 items-start">
						<Typography color="text.secondary" className="font-bold text-24">
							Create your account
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
								placeHolder="John"
							/>
							<HookTextFieldBold
								name="lastname"
								label="Last Name"
								control={control}
								errors={errors}
								fullWidth={false}
								formState={formState}
								type="text"
								placeHolder="Doe"
							/>
						</Box>

						<HookTextFieldBold name="email" label="Email" control={control} errors={errors} formState={formState} type="email" placeHolder="Email" />

						<HookTextFieldBold
							name="password"
							label="Password"
							control={control}
							errors={errors}
							type={visible ? 'text' : 'password'}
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
							placeHolder="Password"
						/>
						<Typography className='text-12 font-bold'>Use <span className={`${ validPassword.validLength ? 'text-[#15B725]' : `` }`} >8 or more characters</span> wtih <span className={`${ validPassword.letters ? 'text-[#15B725]' : `` }`}>letters</span>, <span className={`${ validPassword.numbers ? 'text-[#15B725]' : `` }`}>numbers</span> & <span className={`${ validPassword.specialCharacters ? 'text-[#15B725]' : `` }`}>special symbol</span></Typography>
						<HookTextFieldBold
							name="password_confirmation"
							label="Repeat password"
							control={control}
							errors={errors}
							formState={formState}
							type={visibleConfirmPassword ? 'text' : 'password'}
							EndAdornment={<PasswordEyeButton visible={visibleConfirmPassword} onChange={(value) => setVisibleConfirmPassword(value)} />}
							placeHolder="Password"
						/>
						<Box className="flex flex-col mb-24 space-y-6 mt-16">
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
				{/* footer */}
				<div className="flex justify-center mb-40">
					<Typography className="text-center text-14" color="text.primary">
						By continuing, you agree to the
					</Typography>
					<StyledLink className="mx-2 font-medium underline cursor-pointer hover:opacity-80" color="text.primary_20" to="/terms?from=sign-up">
						Terms and conditions
					</StyledLink>
				</div>
			</div>
		</div>
	);
}

export default SignUpPage;
