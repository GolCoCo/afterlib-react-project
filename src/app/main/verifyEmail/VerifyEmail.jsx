import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import AfterlibLogo from 'app/shared-components/AfterlibLogo';
import {Button, styled, Box, Alert, Input} from '@mui/material';
import {Link, redirect, useLocation} from 'react-router-dom';
import {useEffect, useState} from 'react';
import JwtService from 'app/auth/services/jwtService';
import {isValidURL} from 'app/utils/index';
import axios from 'axios';
import jwtDecode from 'jwt-decode';
import {generateLoginInfo} from 'app/utils/index';
import StyledLink from 'app/shared-components/StyledCTALink';
import StyledRouterLink from 'app/shared-components/StyledRouterLink';

function VerifyEmail() {
	const [verifCode, setVerifCode] = useState(1);
	const [verifInput, setVerifInput] = useState(0);
	const [showNotMatchingError, setShowNotMatchError] = useState(false);
	const [showExpireError, setShowExpireError] = useState(false);
	const [codeAvailStart, setCodeAvailStart] = useState(Date.now());
	const [seconds, setSeconds] = useState(10 * 60);
	const [resendActive, setResendActive] = useState(true);
	const [loginInfo, setLoginInfo] = useState([]);
	const [userEmail, setUserEmail] = useState('');
	const [disableButton, setDisableButton] = useState(false);

	function getDeviceInfo() {
		window._fmOpt = {
			success: function (result) {
				setLoginInfo(result);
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
		getDeviceInfo();
		const authToken = JwtService.getAccessToken();
		const decodedUser = jwtDecode(authToken);
		setUserEmail(decodedUser.email);
		if (decodedUser.verificationCode != 0) {
			if (decodedUser.verificationCode != verifInput) {
				setVerifCode(decodedUser.verificationCode);
			}
		}
	}, []);

	useEffect(() => {
		let intervalId;

		if (resendActive && seconds > 0) {
			intervalId = setInterval(() => {
				setSeconds((prevSeconds) => prevSeconds - 1);
			}, 1000);
		} else if (seconds === 0) {
			setResendActive(false);
		}

		return () => clearInterval(intervalId);
	}, [resendActive, seconds]);

	const handleInputChange = (event) => {
		setVerifInput(event.target.value);
	};

	const handleVerifyEmail = () => {
		setDisableButton(true);
		const currentTime = Date.now();
		const deviceInfo = generateLoginInfo(loginInfo, userEmail);
		if ((currentTime - codeAvailStart) / (1000 * 60) > 10) {
			setShowExpireError(true);
			return;
		}
		if (verifCode != 1) {
			if (verifCode != verifInput) {
				setShowNotMatchError(true);
				setDisableButton(false);
				return;
			} else {
				setShowNotMatchError(false);
				JwtService.verifyDevice({deviceInfo});
			}
		}
	};

	const handleResend = async () => {
		if (!resendActive) {
			setShowExpireError(false);
			setResendActive(true);
			setCodeAvailStart(Date.now());
			const newCode = await JwtService.resendVerifyDeviceEmail();
			console.log(newCode);
			setVerifCode(newCode);
		}
	};

	return (
		<div className="flex flex-col flex-auto items-center sm:justify-center min-w-0">
			<Paper className="flex items-center w-full sm:w-auto min-h-full sm:min-h-auto rounded-0 py-32 px-16 sm:p-48 sm:rounded-2xl sm:shadow">
				<div className="w-full max-w-320 sm:w-320 mx-auto sm:mx-0">
					<div className="flex items-center justify-center mt-24">
						<AfterlibLogo />
					</div>
					<Typography className="mt-16 text-14 tracking-tight leading-tight text-center">
						We have sent you an email to verify your new detected device. Please also check your spam folder.
					</Typography>
					<Box className="flex flex-col justify-center items-center my-24">
						<Input
							placeholder="Verification Code"
							className="text-20"
							inputProps={{style: {textAlign: 'center'}}}
							onChange={handleInputChange}
						></Input>
					</Box>
					{showNotMatchingError && <Typography className="text-14 text-red text-center">Wrong verification code</Typography>}
					{showExpireError && <Typography className="text-14 text-red text-center">Verification code is expired</Typography>}
					<Box className="flex justify-center my-24">
						<Button color="cta" variant="contained" onClick={handleVerifyEmail} disabled={disableButton}>
							Verify Email
						</Button>
					</Box>
					<Box className="flex justify-center my-24">
						<Button onClick={handleResend}>
							{resendActive ? `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}` : 'Resend Code'}
						</Button>
					</Box>
					<Typography className="mt-16 text-16 tracking-tight leading-tight text-center">
						Contact us:{' '}
						<StyledLink target="_blank" href="mailto:support@afterlib.com">
							support@afterlib.com
						</StyledLink>
					</Typography>
					<Box className="flex flex-col justify-center items-center my-24">
						<StyledRouterLink to="/sign-out">You have entered an incorrect email?</StyledRouterLink>
					</Box>
				</div>
			</Paper>
		</div>
	);
}

export default VerifyEmail;
