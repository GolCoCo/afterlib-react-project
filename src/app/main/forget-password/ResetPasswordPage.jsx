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
import {Link, useNavigate, useParams} from 'react-router-dom';
import PasswordEyeButton from 'app/shared-components/HookFormComponents/PasswordEyeButton';
import {useState} from 'react';
import AfterlibLogo from 'app/shared-components/AfterlibLogo';
import {openTidio} from 'app/utils/index';
import PasswordValidPopup from '../sign-up/PasswordValidPopup';
import StyledLinkTypography from "app/shared-components/StyledFontLinkTypography";
import StyledPaper from "app/shared-components/StyledPaper";

const defaultValues = {
	password: '',
	password_confirmation: '',
};

const schema = yup.object().shape({
	password: yup.string().required('Please enter your password.').min(4, 'Password is too short - should be 4 chars minimum.'),
	password_confirmation: yup.string().oneOf([yup.ref('password'), null], 'Passwords must match'),
});

function ResetPasswordPage() {
	const {enqueueSnackbar} = useSnackbar();
	const {token = ''} = useParams();
	const [visible, setVisible] = useState(false);
	const [loading, setLoading] = useState(false);
	const [visibleConfirmPassword, setVisibleConfirmPassword] = useState(false);
	const [showPasswordPopup, setShowPasswordPopup] = useState(false);
	const [isPasswordUpdated, setIsPasswordUpdated] = useState(false);

	const navigate = useNavigate();
	const {handleSubmit, control, formState, reset, watch} = useForm({
		defaultValues,
		resolver: yupResolver(schema),
		mode: 'onChange',
	});
	const {errors, dirtyFields, isValid} = formState;
	const password = watch('password');

	const onSubmit = (data) => {
		setLoading(true);
		jwtService
			.resetPasswordAPI({...data}, token)
			.then(() => {
				enqueueSnackbar('Password is changed successfully', {
					variant: 'success',
				});
				setIsPasswordUpdated(true);
				reset(defaultValues);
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

	const handlePasswordFocus = () => {
		setShowPasswordPopup(true);
	};

	const handlePasswordBlur = () => {
		setShowPasswordPopup(false);
	};

	return (
		<div className="flex items-center justify-center">
			<div className="flex flex-col h-screen px-12 md:px-0">
				{/* logo */}
				<div className="flex justify-center">
					<AfterlibLogo />
				</div>

				{/* centeral content */}
				<form name="loginForm" noValidate className="flex flex-col justify-center w-full mt-[30%]" onSubmit={handleSubmit(onSubmit)}>
					<Box className="w-full p-16 md:w-[500px] md:p-40">
						<Typography color="text.secondary" className="font-extrabold text-24">
							Set new password
						</Typography>
						<div className="flex items-baseline mt-2 mb-24 font-medium">
							<Typography color="text.secondary">
								{isPasswordUpdated ? 'Your passowrd is changed successfully' : ''}
							</Typography>
							{isPasswordUpdated && (
								<Link className="ml-4" to="/sign-in">
									<Typography sx={{color: 'cta.main'}} className="font-bold underline text-12">
										Login Now
									</Typography>
								</Link>
							)}
						</div>

						<HookTextFieldBold
							name="password"
							label="New Password"
							control={control}
							errors={errors}
							formState={formState}
							type={visible ? 'text' : 'password'}
							onFocus={handlePasswordFocus}
							onBlur={handlePasswordBlur}
							helpertext=""
							placeHolder='Set new password'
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
						<Typography className='text-12 font-bold mb-24 mt-5'>Use 8 or more characters with letters, numbers & symbols</Typography>
						<HookTextFieldBold
							name="password_confirmation"
							label="Confirm Password"
							placeHolder="Repeat new password"
							control={control}
							errors={errors}
							formState={formState}
							type={visibleConfirmPassword ? 'text' : 'password'}
							EndAdornment={<PasswordEyeButton visible={visibleConfirmPassword} onChange={(value) => setVisibleConfirmPassword(value)} />}
						/>
						<Button
							disabled={_.isEmpty(dirtyFields) || !isValid || loading}
							type="submit"
							variant="contained"
							color="cta"
							className="!p-20 text-14 font-bold mt-16 rounded-xl mt-32"
							fullWidth
						>
							Set New Password
						</Button>
					</Box>
				</form>
			</div>
		</div>
	);
}

export default ResetPasswordPage;
