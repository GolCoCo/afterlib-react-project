import {yupResolver} from '@hookform/resolvers/yup';
import {useForm} from 'react-hook-form';
import * as yup from 'yup';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import {Link, useNavigate} from 'react-router-dom';
import _ from '@lodash';
import {useSnackbar} from 'notistack';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import {styled} from '@mui/material';
import {useEffect, useState} from 'react';
import {useDispatch} from 'react-redux';
import jwtService from '../../auth/services/jwtService';
import PasswordEyeButton from 'app/shared-components/HookFormComponents/PasswordEyeButton';
import AfterlibLogo from 'app/shared-components/AfterlibLogo';
import HookTextFieldBold from 'app/shared-components/HookFormComponents/HookTextFieldBold';
import HookCheckbox from 'app/shared-components/HookFormComponents/HookCheckbox';
import {openTidio, resetPageLastFilter, showTidio, generateLoginInfo} from 'app/utils/index';
import {useTheme} from '@mui/material/styles';
import {AuthSpinner} from 'app/shared-components/svgs';
import {resetFilters as resetFiltersAds} from '../ads/store/filterSlice';
import {resetFilters as resetFiltersPages} from '../pages-page/store/filterSlice';
import {setFirstSetDatePeriod as setFirstSetDatePeriodAds} from '../ads/store/adsSlice';
import {setFirstSetDatePeriod as setFirstSetDatePeriodPages} from '../pages-page/store/pagesSlice';
import {setDefaultOptions} from 'date-fns';
import {openTopbarNotification} from 'app/store/fuse/topbarNotificationSlice';
import StyledPaper from "app/shared-components/StyledPaper";
import { borderRadius } from '@mui/system';

const StyledLinkTypography = styled(Link)(({theme}) => ({
	color: `${theme.palette.text.primary} !important`,
	fontSize: '1.4rem',
}));

/**
 * Form Validation Schema
 */

const schema = yup.object().shape({
	email: yup.string().required('Email is required').min(3, 'Minimum 3 symbols').email('Wrong email format').max(50, 'Maximum 50 symbols'),
	password: yup
		.string()
		//.min(8, "Minimum 8 symbols")
		.max(50, 'Maximum 50 symbols')
		.required('Password is required'),
	// .matches(
	//   /(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*\W)/,
	//   "Must Contain One Uppercase, One Lowercase, One Number and One Special Case Character"
	// ),
});

const defaultValues = {
	email: '',
	password: '',
};

function SignInPage() {
	const {enqueueSnackbar} = useSnackbar();
	const [visible, setVisible] = useState(false);
	const [loading, setLoading] = useState(false);
	const [deviceInfo, setDeviceInfo] = useState([]);
	const [wrongEmail, setWrongEmail] = useState(false);
	const [wrongPassword, setWrongPassword] = useState(false);
	const dispatch = useDispatch();
	const navigate = useNavigate();
	const {control, formState, handleSubmit, setError, setValue} = useForm({
		mode: 'onChange',
		defaultValues,
		resolver: yupResolver(schema),
	});

	const {isValid, dirtyFields, errors} = formState;

	function onSubmit({email, password}) {
		setLoading(true);
		setWrongEmail(false);
		setWrongPassword(false);
		const email_discount = localStorage.getItem('email_discount');
		let fromEmail = false;
		if (email_discount) {
			localStorage.removeItem('email_discount');
			fromEmail = true;
		}
		const loginInfo = generateLoginInfo(deviceInfo, email);
		localStorage.setItem('loginInfo', JSON.stringify(deviceInfo));
		jwtService
			.signInWithEmailAndPassword(email, password, fromEmail, loginInfo)
			.then((response) => {
				localStorage.removeItem('afterlib_popup');
				enqueueSnackbar(response?.message, {variant: 'success'});
				navigate('/home');
			})
			.catch((response) => {
				console.error('Login Error in SigninPage', response);
				// enqueueSnackbar(response?.message, {variant: 'error'});
				if(response?.message == 'Passwords do not match.'){
					setWrongPassword(true);
				}else{
					setWrongEmail(true);
				}

			})
			.finally(() => {
				setLoading(false);
			});
	}

	function getDeviceInfo() {
		window._fmOpt = {
			success: function (result) {
				console.log(result)
				setDeviceInfo(result);
			},
		};
		var fm = document.createElement('script');
		fm.type = 'text/javascript';
		fm.async = true;
		fm.src = './assets/trustdevice-js.js?t=' + (new Date().getTime() / 3600000).toFixed(0);
		var s = document.getElementsByTagName('script')[0];
		s.parentNode.insertBefore(fm, s);
	}

	useEffect(() => {
		showTidio();
		getDeviceInfo();
		// dispatch(
		//   openTopbarNotification({
		//     message:
		//       'Scheduled server upgrade maintenance today, from approx. 1:00 PM to 3:00 PM UTC',
		//     autoClose: false,
		//     variant: 'warning',
		//   })
		// )
		dispatch(resetFiltersAds());
		dispatch(resetFiltersPages());
		dispatch(setFirstSetDatePeriodAds(true));
		dispatch(setFirstSetDatePeriodPages());
		resetPageLastFilter();
	}, []);

	return (
		<div className="flex items-center justify-center">
			<Button className='bg-black absolute right-16 top-16 text-white rounded-lg hover:text-black'>See Afterlib's Demo</Button>
			<div className="flex flex-col justify-between h-screen px-12 md:px-0">
				{/* logo */}
				<div className="flex justify-center">
					<AfterlibLogo />
				</div>
				{/* centeral content */}
				<div>
					<form name="loginForm" noValidate className="flex flex-col justify-center w-full" onSubmit={handleSubmit(onSubmit)}>
						<StyledPaper className="w-full p-16 md:w-400 md:p-24 items-start">
							<Typography color="text.secondary" className="mb-24 font-bold text-24">
								Log in to AfterLib
							</Typography>
							<HookTextFieldBold name="email" label="Email" isErrorInput={wrongEmail} control={control} errors={errors} autoFocus={true} type="email" placeHolder='Email' />
							{
								wrongEmail &&
								<Typography className='text-12 text-red mt-2 font-medium'>We can't find this email</Typography>
							}
							<HookTextFieldBold
								name="password"
								label="Password"
								isErrorInput={wrongPassword} 
								control={control}
								errors={errors}
								type={visible ? 'text' : 'password'}
								placeHolder="Password"
								// hidePassword={true}
							/>
							{
								wrongPassword &&
								<Typography className='text-12 text-red mt-2 font-medium'>Password doesn't match</Typography>
							}
							<Box className="flex flex-col space-y-6 mt-16">
								<HookCheckbox
									name="acceptTerms"
									label={
										<Typography className="text-14">
											Keep me logged in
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
								className="!p-24 text-14 font-bold mb-8 mt-16 rounded-xl text-white bg-[#242424] hover:rounded-xl hover:text-[#242424]"
								fullWidth
							>
								{loading ? (
									<Box>
										<AuthSpinner />
									</Box>
								) : (
									'Continue'
								)}
							</Button>
							<Box className="w-full flex items-center justify-center my-24">
								<StyledLinkTypography
									className="mx-8 font-bold cursor-pointer text-center text-14 hover:opacity-80"
									style={{ textDecoration : 'none' }}
									color="text.secondary"
									component="a"
									to="/forgot-password"
								>
									I forgot my password
								</StyledLinkTypography>
							</Box>
							
						</StyledPaper>
						<div className="flex justify-center mt-24">
							<Button
								type="submit"
								variant="contained"
								color="cta"
								className="!p-24 text-14 font-bold mb-8 rounded-xl hover:rounded-xl"
								fullWidth
								href="/sign-up"
							>
								Don't have an account yet? Join now
							</Button>
						</div>
						<div className="flex justify-center">
							<StyledLinkTypography
								className="font-bold cursor-pointer text-center text-14 hover:opacity-80 mt-14"
								style={{ textDecoration : 'none' }}
								color="text.secondary"
								onClick={openTidio}
							>
								Can't login? Contact our help center
							</StyledLinkTypography>
						</div>
					</form>
				</div>
				{/* footer */}
				<div className="flex items-center justify-center mb-40">
					<Typography className="font-medium text-center text-14" color="text.primary">
						By continuing, you agree to the
						<StyledLinkTypography
							className="mx-2 cursor-pointer underline font-medium hover:opacity-80 !leading-none"
							color="text.primary_20"
							to="/terms"
						>
							Terms and conditions
						</StyledLinkTypography>
					</Typography>
				</div>
			</div>
		</div>
	);
}

export default SignInPage;
