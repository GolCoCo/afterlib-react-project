import React from 'react';
import {Paper, Box, Typography, Grid, IconButton, Button} from '@mui/material';
import {MoreHorizentalIcon, PlusIcon} from 'app/shared-components/svgs';
import {Link} from 'react-router-dom';
import {GetCardIcon} from 'app/shared-components/static/cardsList';
import axios from 'axios';
const cardsList = [
	{
		number: 'Visa  • • • •  7543',
		name: 'visa',
		expiresOn: '12/26',
	},
	{
		number: 'Mastercard  • • • •  2424',
		name: 'master',
		expiresOn: '12/25',
	},
];

const SingleCard = ({card}) => {
	return (
		<Grid container className="mb-10">
			<Grid sm={4} md={4} item>
				<Typography color="text.primary" className="text-14 leading-4 mb-4 flex items-center space-x-8">
					<span>{GetCardIcon(card.card.brand)}</span>
					<span> • • • • {card.card.last4}</span>
				</Typography>
			</Grid>
			<Grid md={3} item>
				<Typography color="text.primary" className="text-14 leading-4 mb-4 flex items-center space-x-8">
					Expires {card.card.exp_month}/{card.card.exp_year}
				</Typography>
			</Grid>
			{/* <Grid item md={3}>
        <IconButton>
          <MoreHorizentalIcon />
        </IconButton>
      </Grid> */}
		</Grid>
	);
};

export default function PaymentMethods({data}) {
	const handleAddClick = () => {
		axios
			.get(import.meta.env.REACT_APP_API_URL + '/get_customer_portal')
			.then((response) => {
				let portal_link = response.data.data.newRoot.portal_link;
				window.location = portal_link;
			})
			.catch((error) => {
				console.log(error);
			});
	};
	return (
		<Paper className="rounded-8 shadow-0 border-1 p-16 my-32">
			<Typography color="text.secondary" className="text-14 font-bold leading-6 mb-16">
				Payment methods
			</Typography>
			<Box>
				{data?.paymentMethods.map((card, key) => (
					<SingleCard card={card} key={key} />
				))}
			</Box>

			<Button startIcon={<PlusIcon />} className="text-12 font-medium" onClick={handleAddClick}>
				Add payment method
			</Button>
		</Paper>
	);
}
