import {Alert, Box, Button, Grid, Paper, Typography, styled} from '@mui/material';
import React, {useEffect, useState} from 'react';
import PackageCard from './PackageCard';
import {TickSuccessIcon, UncheckTickIcon} from 'app/shared-components/svgs';
import {CustomCheckbox} from 'app/shared-components/CustomCheckbox';
import packageData from '../../../../shared-components/static/packageData';
import Faqs from '../Faqs';
import LogoutIcon from '@mui/icons-material/Logout';
import {useGetSessionMutation, useSubscribePackageMutation} from '../../api';
import JwtService from 'app/auth/services/jwtService';
import {Link, useNavigate} from 'react-router-dom';
import {isValidURL, showTidio} from 'app/utils/index';
import {useSelector} from 'react-redux';
import {selectUser, selectUserProps} from 'app/store/userSlice';
import NewPackageCard from './NewPackageCard';
import StyledList from 'app/shared-components/StyledList';
import StyledRadioButton from 'app/shared-components/StyledRadioButton';
import AfterlibLogo from 'app/shared-components/AfterlibLogo';

export default function Packages({handlePkg, packageInterval, getSession, loading, handleToggleInterval}) {
	const navigate = useNavigate();
	const user = useSelector(selectUserProps);
	const {role} = useSelector(selectUser);
	const [isPaymentDone, setIsPaymentDone] = useState(false);
	const [packageNo, setPackageNo] = useState(3);
	const [errorMessage, setErrorMessage] = useState('');
	const [fastSpringPkg, setFastSpringPkg] = useState(undefined);

	const {subModel, subModelDuration, subCurrentPeriodStart, subCurrentPeriodEnd} = user;

	const currentPkgDuration = subModelDuration === 'year' ? 1 : subModelDuration === 'month' ? 0 : undefined;

	useEffect(() => {
		showTidio();
	}, []);

	// useEffect(() => {
	//   const packagesByDuration = packageData.find(
	//     (pkg) => pkg.intervalId === packageInterval
	//   );
	//   const packageByNo = packagesByDuration?.packages.find(
	//     (pkg) => pkg.id === packageNo
	//   );
	//   setFastSpringPkg(packageByNo?.fastspringId);
	// }, [packageInterval, packageNo]);

	// // get payment session
	// const [
	//   getSession,
	//   {
	//     isLoading,
	//     isError: getSessionIsError,
	//     error: getSessionError,
	//     data: sessionData,
	//   },
	// ] = useGetSessionMutation();
	// // subscribe package
	// const [
	//   subscribePackage,
	//   {
	//     isLoading: isLoadingSubscription,
	//     isError: isPkgError,
	//     error: pkgError,
	//     data: subscriptionData,
	//   },
	// ] = useSubscribePackageMutation();

	// // ====== HOOKS =======

	// // adding script of fastspring for popup

	// useEffect(() => {
	//   window.handlePayment = (res) => {
	//     if (res !== undefined) {
	//       window.location.href = `${window.location.origin}/ads`;
	//     }
	//   };
	//   const script = document.createElement("script");
	//   script.id = "fsc-api";
	//   script.src =
	//     "https://sbl.onfastspring.com/sbl/0.9.5/fastspring-builder.min.js";
	//   script.type = "text/javascript";
	//   script.setAttribute(
	//     "data-storefront",
	//     "afterlib.test.onfastspring.com/popup-subscription-packages"
	//   );

	//   script.setAttribute("data-popup-webhook-received", "handlePayment");
	//   script.setAttribute("data-continuous", "true");
	//   script.async = true;
	//   document.body.appendChild(script);
	//   return () => {
	//     document.body.removeChild(script);
	//     delete window.handlePayment;
	//   };
	// }, []);
	// useEffect(() => {
	//   if (sessionData && sessionData.paymentMethod === "Fastspring") {
	//     handleCheckout();
	//   } else if (sessionData && sessionData.paymentMethod === "Stripe") {
	//     subscribePackage({
	//       packageNr: packageNo,
	//       paymentInterval: packageInterval,
	//     });
	//   }
	// }, [sessionData]);

	// // redirect methods for stripe

	// useEffect(() => {
	//   if (
	//     subscriptionData &&
	//     !isPkgError &&
	//     subscriptionData.paymentUrl &&
	//     isValidURL(subscriptionData.paymentUrl)
	//   ) {
	//     window.location.href = subscriptionData.paymentUrl;
	//   }
	// }, [subscriptionData]);

	// // settings errors
	// useEffect(() => {
	//   if (getSessionIsError && Boolean(getSessionError)) {
	//     setErrorMessage("Failed to get payment session.");
	//     console.error(getSessionError);
	//     return;
	//   }
	//   if (isPkgError && Boolean(pkgError)) {
	//     setErrorMessage("Failed to subscribe the package");
	//     console.error(pkgError);
	//     return;
	//   }
	//   setErrorMessage("");
	// }, [getSessionIsError, getSessionError, isPkgError, pkgError]);

	// const handleCheckout = () => {
	//   var s = {
	//     reset: true,
	//     products: [
	//       {
	//         path: fastSpringPkg,
	//         quantity: 1,
	//       },
	//     ],
	//     paymentContact: {
	//       email: user?.email,
	//       firstName: user?.firstname,
	//       lastName: user?.lastname,
	//     },
	//     country: "US",
	//     language: "EN",
	//     checkout: true,
	//   };
	//   fastspring.builder.push(s);
	// };

	const StyledBox = styled(Box)(({theme}) => ({
		'& .decrease-val': {
			background: '#28B568',
			borderRadius: 4,
			color: theme.palette.text.secondary,
		},
	}));

	const GridStyledBox = styled(Box)(({theme}) => ({
		display: 'flex',
		flexWrap: 'wrap',
		justifyContent: 'center',
		'& .MuiPaper-outlined': {
			width: 270,
			margin: 10,
			textAlign: 'left',
			'@media (max-width: 1280px)': {
				width: 250,
				margin: 5,
			},
			'& .relative': {
				'@media (max-width: 1280px)': {
					padding: 15,
				},
			},
		},
	}));

	return (
		<Box className="flex flex-col">
			<Box className="flex flex-col flex-wrap items-center justify-center w-full md:flex-row">
				<Box className="w-full">
					<div className="flex justify-center mb-32">
						<AfterlibLogo />
					</div>
					<Typography color="text.secondary" className="mb-24 font-bold leading-5 text-center text-32">
						Take a plan that match your needs
					</Typography>
					<StyledBox className="flex items-center justify-center mb-24">
						<Typography color="text.secondary" className="capitalize text-16">
							Monthly
						</Typography>
						<CustomCheckbox onChange={handleToggleInterval} checked={packageInterval ? true : false} />
						<Typography color="text.secondary" className="capitalize text-16">
							Annually
						</Typography>
						<Typography className="px-4 ml-10 text-12 decrease-val">-25%</Typography>
					</StyledBox>
				</Box>
				{/* <Paper className="w-full p-32 mb-32 border-none md:w-4/12 shadow-0 rounded-0">
          <Box>
            {isPaymentDone && (
              <Alert severity="success">Payment is verified</Alert>
            )}
            <Typography
              color="text.secondary"
              className="pb-10 font-bold text-24"
            >
              Try AfterLib with our 3 Day - $1 Trial
            </Typography>
            <Typography color="text.primary" className="text-16">
              Choose a subscription plan that suits you best
            </Typography>
            <Typography
              color="text.primary"
              className="mt-16 font-medium text-16"
            >
              Trial:
            </Typography>
            <StyledList>
              <Typography component="li">Price: $1 USD</Typography>
              <Typography component="li">Credits: 1000</Typography>
              <Typography component="li">Demo Stores: 3</Typography>
              <Typography component="li">Duration: 3 Days</Typography>
              <Typography component="li">
                Cancel anytime. No further charges. No questions asked.
              </Typography>
            </StyledList>
            <Typography
              color="text.primary"
              className="mt-16 font-medium text-16"
            >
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
                  {pkg.intervalId === packageInterval ? (
                    <TickSuccessIcon />
                  ) : (
                    <UncheckTickIcon />
                  )}
                  <Typography className="font-medium capitalize">
                    {pkg.name}
                  </Typography>
                </StyledRadioButton>
              ))}
            </Box>
            <Box className="mt-16">
              <Button
                color="cta"
                variant="contained"
                disabled={isLoading || isLoadingSubscription}
                onClick={getSession}
              >
                Continue with this Package
              </Button>
              <Typography
                sx={{ color: "error.main" }}
                className="mt-6 font-medium text-12"
              >
                {errorMessage}
              </Typography>
            </Box>
            <Faqs />
          </Box>
        </Paper> */}
				<GridStyledBox className="w-full md:justify-between">
					{packageData[packageInterval].packages
						.filter((pkg) => pkg.isVisible)
						.map((pkg, key) => (
							<NewPackageCard
								key={key}
								packagePrice={pkg}
								isCurrent={pkg.id === subModel && packageInterval === currentPkgDuration}
								packageInterval={packageInterval}
								subModel={subModel}
								subModelDuration={subModelDuration}
								userPkgIntervalId={currentPkgDuration}
								handlePkg={handlePkg}
								getSession={getSession}
								loading={loading}
								subCurrentPeriodEnd={subCurrentPeriodEnd}
								subCurrentPeriodStart={subCurrentPeriodStart}
							/>
						))}
				</GridStyledBox>
			</Box>
		</Box>
	);
}
