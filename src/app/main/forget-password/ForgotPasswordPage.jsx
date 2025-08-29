import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import {useForm} from 'react-hook-form';
import * as yup from 'yup';
import {yupResolver} from '@hookform/resolvers/yup';
import HookTextFieldBold from 'app/shared-components/HookFormComponents/HookTextFieldBold';
import {Button, styled, Box} from '@mui/material';
import jwtService from '../../auth/services/jwtService';
import {useSnackbar} from 'notistack';
import _ from 'lodash';
import {Link, useNavigate} from 'react-router-dom';
import AfterlibLogo from 'app/shared-components/AfterlibLogo';
import {useEffect, useState} from 'react';
import {openTidio} from 'app/utils/index';
import StyledLink from "app/shared-components/StyledTextLink";
import StyledLinkTypography from "app/shared-components/StyledFontLinkTypography";
import StyledPaper from "app/shared-components/StyledPaper";
import { ArrowBackIcon } from 'app/shared-components/svgs';

const defaultValues = {
	email: '',
};

const schema = yup.object().shape({
	email: yup.string().email('Please enter a valid email').required('please enter your email'),
});

function ForgotPasswordPage() {
	const {enqueueSnackbar} = useSnackbar();

	const queryParams = new URLSearchParams(location.search);
	const token = queryParams.get('param');

	const [loading, setLoading] = useState(false);
	const navigate = useNavigate();

	useEffect(() => {
		if (token && token.length > 0) navigate('/reset-password/' + token);
	}, [token]);

	const {
		handleSubmit,
		control,
		formState: {errors, dirtyFields, isValid},
	} = useForm({
		defaultValues,
		resolver: yupResolver(schema),
		mode: 'onChange',
	});

	const onSubmit = (data) => {
		setLoading(true);
		jwtService
			.forgotPasswordAPI(data)
			.then((responseData) => {
				localStorage.setItem('forgot_pass_verificationCode', responseData?.data.verificationCode);
				localStorage.setItem('forgot_pass_token', responseData?.data.token);
				navigate('/enter-code');
			})
			.catch((error) => {
				enqueueSnackbar(error?.message, {
					variant: 'error',
				});
			})
			.finally(() => {
				setLoading(false);
			});
	};

	return (
		<div className="flex items-center justify-center">
			<Button className='bg-white absolute left-16 top-16' href="/sign-in"><ArrowBackIcon className="mr-5"></ArrowBackIcon>Return</Button>
			<div className="h-screen flex flex-col px-12 md:px-0">
				{/* logo */}
				<div className="flex justify-center">
					<AfterlibLogo />
				</div>

				{/* centeral content */}
				<form name="loginForm" noValidate className="flex flex-col justify-center w-full mt-[30%]" onSubmit={handleSubmit(onSubmit)}>
					<Box className="w-full md:w-[550px] p-16 md:p-40">
						<Typography color="text.secondary" className="text-24 font-extrabold">
							Reset your password
						</Typography>
						<div className="flex items-baseline mt-2 font-medium mb-24 w-full md:w-[350px]">
							<Typography color="text.secondary">Enter your email address you used to sign up to AfterLib and we'll send you instruction to reset your password</Typography>
						</div>

						<HookTextFieldBold name="email" label="Email" control={control} errors={errors} autoFocus={true} placeHolder='Email' />
						<Button
							disabled={_.isEmpty(dirtyFields) || !isValid || loading}
							type="submit"
							variant="contained"
							color="cta"
							className="!p-20 text-14 font-bold mb-24 mt-32"
							fullWidth
						>
							Continue
						</Button>
					</Box>
				</form>
			</div>
		</div>
	);
}

export default ForgotPasswordPage;
