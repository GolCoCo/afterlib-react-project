import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import {useNavigate} from 'react-router-dom';
import {useEffect, useState} from 'react';
import JwtService from 'app/auth/services/jwtService';
import axios from 'axios';

import jwtDecode from 'jwt-decode';
import packageData from '../../shared-components/static/packageData';

function ConfirmPaymentPage() {
	const navigate = useNavigate();
	const queryParams = new URLSearchParams(location.search);
	// Access individual query parameters
	const sessionId = queryParams.get('session_id');
	useEffect(() => {
		const refreshTokenAfterPurchase = async () => {
			const authToken = localStorage.getItem('jwt_access_token');
			const parsedToken = jwtDecode(authToken);
			if (parsedToken.subModel == 0) JwtService.signInWithToken();
			await new Promise((resolve) =>
				setTimeout(() => {
					resolve(1);
				}, 15000),
			);

			const firstName = parsedToken.firstName;
			const lastName = parsedToken.lastName;
			const email = parsedToken.email;
			const subDuration = parsedToken.subModelDuration == 'month' ? 0 : 1;
			console.log(packageData[subDuration]);
			const subData = packageData[subDuration].packages.filter((item) => item.id == parsedToken.subModel);
			const conversionItem = {
				item_id: subData[0].id,
				item_name: subData[0].name,
				quantity: 1,
				price: subData[0].price,
				subscription_duration: subDuration,
			};
			let config = {
				method: 'get',
				maxBodyLength: Infinity,
				url: `${import.meta.env.REACT_APP_API_URL}/get_user_stripe_subscription_info`,
				headers: {
					Authorization: 'Bearer ' + authToken,
				},
			};
			if (parsedToken.subModel != 0) {
				await axios.request(config).then((res) => {
					const planPrice = res.data.data.newRoot.subscriptionInfo.planPrice;
					const country = res.data.data.newRoot.subscriptionInfo.paymentMethods[0].billing_details.address.country;
					dataLayer.push({ecommerce: null});
					dataLayer.push({
						event: 'purchase',
						ecommerce: {
							first_name: firstName,
							last_name: lastName,
							email: email,
							country: country,
							value: planPrice / 100,
							currency: 'USD',
							transaction_id: sessionId,
							new_customer: true,
							items: [conversionItem],
						},
					});
				});
				navigate('/ads');
			}
		};

		refreshTokenAfterPurchase();
	}, [navigate]);

	return (
		<div className="flex flex-col flex-auto items-center sm:justify-center min-w-0">
			<Paper className="flex items-center w-full sm:w-auto min-h-full sm:min-h-auto rounded-0 py-32 px-16 sm:p-48 sm:rounded-2xl sm:shadow">
				<Typography className="text-18 font-bold text-center">Payment Confirmation</Typography>
			</Paper>
		</div>
	);
}

export default ConfirmPaymentPage;
