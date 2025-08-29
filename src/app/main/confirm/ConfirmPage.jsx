import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import AfterlibLogo from 'app/shared-components/AfterlibLogo';
import {Button, styled, Box, Alert} from '@mui/material';
import {Link, redirect, useLocation} from 'react-router-dom';
import {useEffect, useState} from 'react';
import JwtService from 'app/auth/services/jwtService';
import {isValidURL} from 'app/utils/index';
import axios from 'axios';
import jwtDecode from 'jwt-decode';
import StyledLink from 'app/shared-components/StyledCTALink';
import StyledRouterLink from 'app/shared-components/StyledRouterLink';

function ConfirmPage() {
	const location = useLocation();
	const queryParams = new URLSearchParams(location.search);
	// Access individual query parameters
	const userID = queryParams.get('param1');
	const securityToken = queryParams.get('param2');
	const code = queryParams.get('param3');

	const [isLoading, setIsLoading] = useState();
	const [confirmStatus, setStatus] = useState(null);
	const [isEmailSent, setIsEmailSent] = useState(undefined);
	const [isAffiliateAccount, setIsAffiliateAccount] = useState(false);

	const getPaymentSession = async (subscriptionDetail, authToken) => {
		let sessionURL = '';
		let data = JSON.stringify({
			paymentInterval: subscriptionDetail[1],
			packageNr: subscriptionDetail[0],
		});

		let config = {
			method: 'post',
			maxBodyLength: Infinity,
			url: `${import.meta.env.REACT_APP_API_URL}/payment_session`,
			headers: {
				'Content-Type': 'application/json',
				Authorization: 'Bearer ' + authToken,
			},
			data: data,
		};

		await axios
			.request(config)
			.then((response) => {
				console.log(response);
				sessionURL = response.data.data.paymentUrl;
			})
			.catch((error) => {
				console.log(error);
			});

		return sessionURL;
	};

	useEffect(() => {
		setIsEmailSent(undefined);
		if (userID && securityToken && code) {
			JwtService.confirmUser({
				userID: userID,
				securityToken,
				code,
			})
				.then(async (data) => {
					setIsLoading(true);
					// auto login after email confirm
					setSession(data.data.authToken);
					const parsedToken = jwtDecode(data.data.authToken);
					setIsAffiliateAccount(parsedToken.isAffiliateAccount);
					let redirectUrl = `${window.location.origin}/subscription-packages`;

					setStatus({status: 'success', data: data});
					if (localStorage.getItem('preSubscriptionDetail') !== null) {
						const preSubscriptionDetail = localStorage.getItem('preSubscriptionDetail');
						const sessionURL = await getPaymentSession(JSON.parse(preSubscriptionDetail), data.data.authToken);
						localStorage.removeItem('preSubscriptionDetail');
						if (isValidURL(sessionURL)) {
							redirectUrl = sessionURL;
						}
					}
					if(!parsedToken.isAffiliateAccount){
						setTimeout(() => {
							window.location = redirectUrl;
						}, 3000);
					}
				})
				.catch((err) => {
					setStatus({status: 'error', data: err});
				})
				.finally(() => {
					setIsLoading(false);
				});
		}
	}, [userID, securityToken, code]);

	const setSession = (access_token) => {
		if (access_token) {
			localStorage.setItem('jwt_access_token', access_token);
			axios.defaults.headers.common.Authorization = `Bearer ${access_token}`;
		} else {
			localStorage.removeItem('jwt_access_token');
			delete axios.defaults.headers.common.Authorization;
		}
	};

	const handleResendEmail = (userID, securityToken) => {
		setIsLoading(false);
		setStatus(null);
		JwtService.resendConfirmation({
			userID: userID,
			securityToken: securityToken,
		})
			.then((data) => {
				setIsEmailSent(true);
			})
			.catch((err) => {
				setIsEmailSent(false);
				console.error({err});
			})
			.finally(() => {
				setIsLoading(false);
			});
	};

	return (
		<div className="flex flex-col flex-auto items-center sm:justify-center min-w-0">
			<Paper className="flex items-center w-full sm:w-auto min-h-full sm:min-h-auto rounded-0 py-32 px-16 sm:p-48 sm:rounded-2xl sm:shadow">
				<div className="w-full max-w-320 sm:w-320 mx-auto sm:mx-0">
					{confirmStatus && (
						<Alert severity={confirmStatus.status}>
							{confirmStatus.status === 'success' ? isAffiliateAccount ? 'Email is confirmed successfully. We will contact you within 1 ~ 3 business days' : 'Email is confirmed successfully' : confirmStatus.data?.message}
						</Alert>
					)}
					{isEmailSent !== undefined && (
						<Alert severity={isEmailSent ? 'success' : 'error'}>{isEmailSent ? 'Email is resent successfully' : 'Email resending failed'}</Alert>
					)}

					<div className="flex items-center justify-center mt-24">
						<AfterlibLogo />
					</div>
					<Typography className="mt-32 text-24 font-bold tracking-tight leading-tight text-center">
						{isLoading ? 'Loading....' : 'Confirm Page'}
					</Typography>
					<Typography className="mt-16 text-16 tracking-tight leading-tight text-center">
						We have sent you an email to confirm your email address. Please also check your spam folder.
					</Typography>
					<Box className="flex justify-center my-24">
						<Button
							color="cta"
							variant="contained"
							onClick={() => {
								handleResendEmail(userID, securityToken);
							}}
						>
							Resend confirmation email
						</Button>
					</Box>

					<Typography className="mt-16 text-16 tracking-tight leading-tight text-center">
						Contact us:{' '}
						<StyledLink target="_blank" href="mailto:support@afterlib.com">
							support@afterlib.com
						</StyledLink>
					</Typography>
					<Box className="flex flex-col justify-center items-center my-24">
						<StyledRouterLink to="/sign-up">You have entered an incorrect email?</StyledRouterLink>
						<StyledRouterLink to="/sign-in">Or do you want to log in?</StyledRouterLink>
					</Box>
				</div>
			</Paper>
		</div>
	);
}

export default ConfirmPage;
