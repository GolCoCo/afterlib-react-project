import {Alert, Box, Button, Grid, Paper, Typography, styled} from '@mui/material';
import React, {useEffect, useState} from 'react';
import PackageCard from './PackageCard';
import {TickSuccessIcon, UncheckTickIcon} from 'app/shared-components/svgs';
import packageData from './packageData';
import Faqs from '../Faqs';
import LogoutIcon from '@mui/icons-material/Logout';
import {useGetSessionMutation, useSubscribePackageMutation} from '../../api';
import JwtService from 'app/auth/services/jwtService';
import {Link, useNavigate} from 'react-router-dom';
import {isValidURL} from 'app/utils/index';
import {useSelector} from 'react-redux';
import {selectUserProps} from 'app/store/userSlice';
import StyledList from 'app/shared-components/StyledList';
import StyledRadioButton from 'app/shared-components/StyledRadioButton';

export default function Packages() {
	const navigate = useNavigate();
	const user = useSelector(selectUserProps);
	const [isPaymentDone, setIsPaymentDone] = useState(false);
	const [packageInterval, setPackageInterval] = useState(0);
	const [packageNo, setPackageNo] = useState(1);
	const [errorMessage, setErrorMessage] = useState('');

	useEffect(() => {
		const packagesByDuration = packageData.find((pkg) => pkg.intervalId === packageInterval);
		const packageByNo = packagesByDuration?.packages.find((pkg) => pkg.id === packageNo);
	}, [packageInterval, packageNo]);

	// get payment session
	const [getSession, {isLoading, isError: getSessionIsError, error: getSessionError, data: sessionData}] = useGetSessionMutation();
	// subscribe package
	const [subscribePackage, {isLoading: isLoadingSubscription, isError: isPkgError, error: pkgError, data: subscriptionData}] =
		useSubscribePackageMutation();

	// ====== HOOKS =======

	// adding script of fastspring for popup

	useEffect(() => {
		window.handlePayment = (res) => {
			if (res !== undefined) {
				window.location.href = `${window.location.origin}/ads`;
			}
		};
	}, []);

	useEffect(() => {
		if (sessionData && sessionData.paymentMethod === 'Stripe') {
			subscribePackage({
				packageNr: packageNo,
				paymentInterval: packageInterval,
			});
		} else {
		}
	}, [sessionData]);

	// redirect methods for stripe

	useEffect(() => {
		if (subscriptionData && !isPkgError && subscriptionData.paymentUrl && isValidURL(subscriptionData.paymentUrl)) {
			window.location.href = subscriptionData.paymentUrl;
		}
	}, [subscriptionData]);

	// settings errors
	useEffect(() => {
		if (getSessionIsError && Boolean(getSessionError)) {
			setErrorMessage('Failed to get payment session.');
			console.error(getSessionError);
			return;
		}
		if (isPkgError && Boolean(pkgError)) {
			setErrorMessage('Failed to subscribe the package');
			console.error(pkgError);
			return;
		}
		setErrorMessage('');
	}, [getSessionIsError, getSessionError, isPkgError, pkgError]);

	const handleSignout = () => {
		JwtService.logout();
	};

	return (
		<Box className="flex flex-col">
			<Box className="w-full flex flex-col md:flex-row space-x-10 items-center">
				<Paper className="w-full md:w-4/12 shadow-0 rounded-0 border-none p-32 mb-32">
					<Box>
						{isPaymentDone && <Alert severity="success">Payment is verified</Alert>}
						<Typography color="text.secondary" className="text-24 font-bold pb-10">
							Try AfterLib with our 3 Day - $1 Trial
						</Typography>
						<Typography color="text.primary" className="text-16">
							Choose a subscription plan that suits you best
						</Typography>
						<Typography color="text.primary" className="text-16 font-medium mt-16">
							Trial:
						</Typography>
						<StyledList>
							<Typography component="li">Price: $1 USD</Typography>
							<Typography component="li">Credits: 1000</Typography>
							<Typography component="li">Demo Stores: 3</Typography>
							<Typography component="li">Duration: 3 Days</Typography>
							<Typography component="li">Cancel anytime. No further charges. No questions asked.</Typography>
						</StyledList>
						<Typography color="text.primary" className="text-16 font-medium mt-16">
							Then:
						</Typography>
						<Box className="flex items-center space-x-10">
							{packageData.map((pkg, key) => (
								<StyledRadioButton
									active={(pkg.intervalId === packageInterval).toString()}
									className="flex items-center space-x-10"
									onClick={() => setPackageInterval(pkg.intervalId)}
									key={key}
								>
									{pkg.intervalId === packageInterval ? <TickSuccessIcon /> : <UncheckTickIcon />}
									<Typography className="font-medium capitalize">{pkg.name}</Typography>
								</StyledRadioButton>
							))}
						</Box>
						<Box className="mt-16">
							<Button color="cta" variant="contained" disabled={isLoading || isLoadingSubscription} onClick={getSession}>
								Continue with this Package
							</Button>
							<Typography sx={{color: 'error.main'}} className="text-12 font-medium mt-6">
								{' '}
								{errorMessage}{' '}
							</Typography>
						</Box>
						<Faqs />
					</Box>
				</Paper>
				<Box className="w-full md:w-8/12">
					<Grid container spacing={{md: 1, sm: 6}} justifyContent="center">
						{packageData[packageInterval].packages.map((pkg, key) => (
							<Grid item sm={12} md={4} key={key} className="!w-full">
								<PackageCard active={(pkg.id === packageNo).toString()} packagePrice={pkg} setPackageNo={setPackageNo} />
							</Grid>
						))}
					</Grid>
				</Box>
			</Box>
		</Box>
	);
}
