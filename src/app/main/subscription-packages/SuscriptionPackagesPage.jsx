import _ from '@lodash';
import {useState, useEffect} from 'react';
import {Link, useNavigate} from 'react-router-dom';
import {useSelector} from 'react-redux';
import {selectUserProps} from 'app/store/userSlice';
import {Box, Button} from '@mui/material';
import {ArrowBackIcon} from 'app/shared-components/svgs';
import Packages from './components/Packages';
import FeatureTable from './components/FeatureTable';
import {useGetSessionMutation, useSubscribePackageMutation} from './api';
import {isValidURL} from 'app/utils/index';
import JwtService from 'app/auth/services/jwtService';
import history from '@history';

import jwtService from '../../auth/services/jwtService';
import packageData from '../../shared-components/static/packageData';
import jwtDecode from 'jwt-decode';
import {useDispatch} from 'react-redux';
import {setActiveMenu} from 'app/theme-layouts/store/internalTabSlice';

function SubscriptionPackagesPage(props) {
	const [errorMessage, setErrorMessage] = useState('');
	const [packageNo, setPackageNo] = useState(undefined);
	const [packageInterval, setPackageInterval] = useState(0);
	const [subActive, setSubActive] = useState(false);

	const navigate = useNavigate();
	const dispatch = useDispatch();

	const user = useSelector(selectUserProps);
	// get payment session
	const [getSession, {isLoading, isError: getSessionIsError, error: getSessionError, data: sessionData}] = useGetSessionMutation();
	// subscribe package
	const [subscribePackage, {isLoading: isLoadingSubscription, isError: isPkgError, error: pkgError, data: subscriptionData}] =
		useSubscribePackageMutation();

	const handlePkg = (pkg, packageInterval) => {
		setPackageNo(pkg.id);
	};

	const handleToggleInterval = (event) => {
		if (event.target.checked) {
			setPackageInterval(1);
		} else {
			setPackageInterval(0);
		}
	};

	// adding script of fastspring for popup

	useEffect(() => {
		const authToken = localStorage.getItem('jwt_access_token');
		const decodedToken = jwtDecode(authToken);
		setSubActive(decodedToken.isActive);
		if (!decodedToken.isActive && decodedToken.subModel != 0) {
			setErrorMessage('Please contact the support to resolve payment issue.');
		}
		window.handlePayment = (res) => {
			if (res !== undefined) {
				window.location.href = `${window.location.origin}/ads`;
			}
		};
	}, []);

	useEffect(() => {
		if ((sessionData && sessionData.paymentMethod === 'Stripe') || (sessionData && sessionData.paymentMethod === 'STRIPE')) {
			subscribePackage({
				packageNr: packageNo,
				paymentInterval: packageInterval,
			});
		}
	}, [sessionData]);

	useEffect(() => {
		if (subscriptionData && !isPkgError && subscriptionData.paymentUrl && isValidURL(subscriptionData.paymentUrl)) {
			const subData = packageData[packageInterval].packages.filter((item) => item.id == packageNo);
			dataLayer.push({ecommerce: null}); // Clear the previous ecommerce object.
			dataLayer.push({
				event: 'begin_checkout',
				ecommerce: {
					currency: 'USD',
					value: subData[0].price,
					items: [
						{
							item_id: subData[0].id,
							item_name: subData[0].name,
							currency: 'USD',
							google_business_vertical: 'retail',
							price: subData[0].price,
							quantity: 1,
						},
					],
				},
			});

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

	let isShowStripeDashboard = false;
	if (user.stripeCustomerId != null && user.stripeCustomerId.length > 0) {
		isShowStripeDashboard = true;
	}

	const handleSignOut = () => {
		dispatch(setActiveMenu('subscription'));
		navigate('/subscription');
	};

	return (
		<Box className="w-full p-32 md:px-[165px] md:py-32">
			<Packages
				handlePkg={handlePkg}
				getSession={getSession}
				loading={isLoading || isLoadingSubscription}
				packageInterval={packageInterval}
				handleToggleInterval={handleToggleInterval}
			/>
			<FeatureTable
				handleFastSpringPkg={handlePkg}
				getSession={getSession}
				loading={isLoading || isLoadingSubscription}
				packageInterval={packageInterval}
				handleToggleInterval={handleToggleInterval}
			/>
			<Box className="mt-16">
				{isShowStripeDashboard && (
					<Button
						color="secondary"
						variant="outlined"
						className="px-16"
						onClick={() => history.push('https://billing.stripe.com/p/login/fZeeWCdr58co6Os9AA')}
						sx={{marginRight: '15px'}}
					>
						Stripe Dashboard
					</Button>
				)}
				<Button className="bg-black absolute right-16 top-16 text-white rounded-lg hover:text-black">See Afterlib's Demo</Button>
				<Button className="bg-white absolute left-16 top-16" onClick={handleSignOut}>
					{subActive ? 'Return' : 'Sign Out'}
				</Button>
			</Box>
		</Box>
	);
}

export default SubscriptionPackagesPage;
