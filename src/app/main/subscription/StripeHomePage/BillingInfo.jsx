import React from 'react';
import {Paper, Grid, Typography, Box, Button} from '@mui/material';
import {EditIcon} from 'app/shared-components/svgs';
import axios from 'axios';
const InfoBar = ({info}) => {
	return (
		<Grid container alignItems="center" className="mt-8">
			<Grid sm={4} md={4} item>
				<Typography color="text.primary_30" className="text-14 leading-6">
					{info.label}
				</Typography>
			</Grid>
			<Grid md={6} item>
				<Typography color="text.primary" className="text-14 leading-6">
					{info.value}
				</Typography>
			</Grid>
		</Grid>
	);
};

const addressToString = (address) => {
	const nd = [];
	['line1', 'line2', 'city', 'postal_code', 'state', 'country'].forEach((addressKey) => {
		if (address[addressKey]) {
			nd.push(address[addressKey]);
		}
	});
	const stringAddress = nd.join(',');
	return stringAddress;
};

export default function BillingInfo({data}) {
	const handleUpdateClick = () => {
		axios
			.get(import.meta.env.REACT_APP_API_URL + '/get_customer_portal')
			.then((response) => {
				let portal_link = response.data.data.newRoot.portal_link;
				window.open(portal_link, '_blank', 'noreferrer,nofollow,noopener');
			})
			.catch((error) => {
				console.log(error);
			});
	};
	return (
		<Paper className="rounded-8 shadow-0 border-1 p-16 my-32">
			<Typography color="text.secondary" className="text-14 font-bold leading-6 mb-16">
				Billing information
			</Typography>
			{data?.paymentMethods.map((paymentMethod, key) => (
				<Box key={key}>
					<InfoBar
						info={{
							label: 'Full name',
							value: paymentMethod.billing_details.name,
						}}
						key={paymentMethod.billing_details.name}
					/>
					<InfoBar
						info={{
							label: 'Email',
							value: paymentMethod.billing_details.email,
						}}
						key={paymentMethod.billing_details.email}
					/>
					<InfoBar
						info={{
							label: 'Address',
							value: addressToString(paymentMethod.billing_details.address),
						}}
					/>
				</Box>
			))}
			<Button startIcon={<EditIcon />} className="text-12 font-medium" onClick={handleUpdateClick}>
				Update information
			</Button>
		</Paper>
	);
}
