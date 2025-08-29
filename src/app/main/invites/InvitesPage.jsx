import {useEffect} from 'react';
import FuseLoading from '@fuse/core/FuseLoading/FuseLoading';
import {yupResolver} from '@hookform/resolvers/yup';
import {useForm} from 'react-hook-form';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import {Link, useNavigate, useParams} from 'react-router-dom';
import * as yup from 'yup';
import _ from '@lodash';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import {useSnackbar} from 'notistack';
import jwtService from '../../auth/services/jwtService';
import AfterlibLogo from 'app/shared-components/AfterlibLogo';
import PasswordEyeButton from 'app/shared-components/HookFormComponents/PasswordEyeButton';
import {useState} from 'react';
import HookCheckbox from 'app/shared-components/HookFormComponents/HookCheckbox';
import HookTextFieldBold from 'app/shared-components/HookFormComponents/HookTextFieldBold';
import {styled} from '@mui/material';
import {sleep} from 'app/utils/index';
import StyledLinkTypography from 'app/shared-components/StyledLinkTypography';
import StyledPaper from "app/shared-components/StyledPaper";

/**
 * Form Validation Schema
 */
const schema = yup.object().shape({
	firstname: yup.string().required('Please enter your first name').min(3, 'First name can not be less then 3 charecters'),
	lastname: yup.string().required('Please enter your last name').min(3, 'Last name can not be less then 3 charecters'),
	password: yup.string().min(4, 'Minimum 4 symbols').required('Password is required.'),
	password_confirmation: yup
		.string()
		.oneOf([yup.ref('password'), null], 'Passwords does not match, please check again.')
		.required('Confirm Password is required'),
	acceptTerms: yup.boolean().oneOf([true], 'The terms and conditions must be accepted.'),
});

const defaultValues = {
	password: '',
	password_confirmation: '',
	acceptTerms: false,
	firstname: '',
	lastname: '',
};

function InvitesPage() {
	const {enqueueSnackbar} = useSnackbar();
	const {token = ''} = useParams();
	const [visible, setVisible] = useState(false);

	const [visibleConfirmPassword, setVisibleConfirmPassword] = useState(false);
	const [loading, setLoading] = useState(false);
	const [pageLoading, setPageLoading] = useState(true);
	const {control, formState, handleSubmit, reset} = useForm({
		mode: 'onChange',
		defaultValues,
		resolver: yupResolver(schema),
	});

	const {isValid, dirtyFields, errors} = formState;

	const navigate = useNavigate();

	function onSubmit({password, password_confirmation, acceptTerms, firstname, lastname}) {
		setLoading(true);
		jwtService
			.createUserWithInvitation({
				password,
				password_confirmation,
				acceptTerms,
				firstname,
				lastname,
				token,
			})
			.then((responseData) => {
				// No need to do anything, registered user data will be set at app/auth/AuthContext
				enqueueSnackbar(responseData.message, {variant: 'success'});
				navigate('/confirm-email');
			})
			.catch((error) => {
				enqueueSnackbar(error?.message, {variant: 'error'});
			})
			.finally(() => {
				setLoading(false);
			});
	}

	useEffect(() => {
		jwtService
			.confirmInvitation(token)
			.then(async (response) => {
				if (response.success) {
					/**
					 * 0: the invited email is not registered, plz sign up.
					 * 1: invitation is confirmed, plz sign in.
					 * 3: no available seats for a new member
					 *  */
					if (response.data.status === 0) {
						setPageLoading(false);
					} else if (response.data.status === 1) {
						window.location.href = window.location.origin;
					} else if (response.data.status === 3) {
						enqueueSnackbar('No available seats for a new member', {
							variant: 'error',
						});
						await sleep(2000);
						window.location.href = window.location.origin;
					}
				}
			})
			.catch((error) => {
				enqueueSnackbar(error?.message, {
					variant: 'error',
				});
			});
	}, [token]);

	if (pageLoading) return <FuseLoading />;
	return (
		<div className="flex items-center justify-center">
			<div className="h-screen flex flex-col justify-between px-12 md:px-0">
				{/* logo */}
				<div className="flex justify-center mt-40">
					<AfterlibLogo className="h-32" />
				</div>

				{/* centeral content */}
				<form name="registerForm" noValidate className="flex flex-col justify-center w-full mt-32" onSubmit={handleSubmit(onSubmit)}>
					<StyledPaper className="w-full md:w-400 p-16 md:p-40">
						<Typography color="text.secondary" className="text-24 text-center font-extrabold mb-24">
							Create your account for free
						</Typography>

						<HookTextFieldBold
							name="firstname"
							label="First Name"
							control={control}
							errors={errors}
							autoFocus={true}
							formState={formState}
							type="text"
						/>
						<HookTextFieldBold name="lastname" label="Last Name" control={control} errors={errors} formState={formState} type="text" />

						<HookTextFieldBold
							name="password"
							label="Password"
							control={control}
							errors={errors}
							type={visible ? 'text' : 'password'}
							formState={formState}
							EndAdornment={<PasswordEyeButton visible={visible} onChange={setVisible} />}
						/>
						<HookTextFieldBold
							name="password_confirmation"
							label="Repeat password"
							control={control}
							errors={errors}
							type={visibleConfirmPassword ? 'text' : 'password'}
							formState={formState}
							EndAdornment={<PasswordEyeButton visible={visibleConfirmPassword} onChange={setVisibleConfirmPassword} />}
						/>
						<Box className="flex flex-col space-y-6 mb-24 mt-12">
							<HookCheckbox name="acceptTerms" label="I agree to the Terms of Service and Privacy Policy" control={control} errors={errors} />
						</Box>
						<Button
							disabled={_.isEmpty(dirtyFields) || !isValid || loading}
							type="submit"
							variant="contained"
							color="cta"
							className="!p-20 text-14 font-bold mb-24"
							fullWidth
						>
							Create account
						</Button>
					</StyledPaper>
					<div className="flex justify-center mt-40">
						<Typography className="text-14">Already have an account?</Typography>
						<Link className="ml-4" to="/sign-in">
							<StyledLinkTypography className="text-14 mx-2 cursor-pointer underline font-medium hover:opacity-80" color="text.secondary">
								Log in
							</StyledLinkTypography>
						</Link>
					</div>
					<div className="flex justify-center">
						<Typography className="text-14">Can't login?</Typography>
						<StyledLinkTypography
							className="text-14 mx-2 cursor-pointer underline font-medium hover:opacity-80"
							color="text.secondary"
							component="a"
							href={`mailto:${import.meta.env.REACT_APP_SUPPORT_EMAIL}`}
						>
							Contact our help center
						</StyledLinkTypography>
					</div>
				</form>
				{/* footer */}
				<div className="flex justify-center mb-40">
					<Typography className="text-center text-14 font-medium" color="text.primary">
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

export default InvitesPage;
