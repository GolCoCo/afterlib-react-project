import React from 'react';
import {Box, Typography, Grid, Paper, Button} from '@mui/material';
import StyledCheckBox from 'app/shared-components/StyledCheckbox';
import {ArrowBackIcon} from 'app/shared-components/svgs';
import {Link} from 'react-router-dom';

const CheckedIcon = () => (
	<svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
		<rect width="14" height="14" rx="7" fill="#3E3E66" />
		<path d="M4 7.35714L6 9.5L10 4.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
	</svg>
);

const CheckboxIcon = () => (
	<svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
		<rect width="14" height="14" rx="7" fill="#DCDCE6" />
	</svg>
);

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
		<Paper className="rounded-8 shadow-0 border-1 p-16 my-16">
			<Grid container justifyContent="space-between" alignItems="center">
				<Grid md={7} item>
					<Typography color="text.primary" className="text-14 leading-4 flex items-center space-x-8">
						<span>
							<img src={`/assets/afterlib/images/payment-cards/${card.name}.svg`} />
						</span>
						<span>{card.number}</span>
					</Typography>
				</Grid>
				<Grid md={3} item>
					<Typography color="text.primary" className="text-14 leading-4 flex items-center space-x-8">
						Expires {card.expiresOn}
					</Typography>
				</Grid>
				<Grid item md={2} justifyContent="flex-end">
					<Box className="flex justify-end">
						<StyledCheckBox icon={<CheckboxIcon />} checkedIcon={<CheckedIcon />} />
					</Box>
				</Grid>
			</Grid>
		</Paper>
	);
};

export default function ChoosePaymentMehod() {
	return (
		<Box className="py-32 w-full flex justify-center items-center cursor-pointer" style={{height: '75vh'}}>
			<Box className="w-full px-4 md:w-4/12">
				{/* Heading */}
				<Box className="text-center">
					<Typography color="text.secondary" className="text-32 font-bold mb-14">
						Choose payment method
					</Typography>
				</Box>

				<Box>
					{cardsList.map((card, key) => (
						<SingleCard card={card} key={key} />
					))}
				</Box>
				<Box className="flex items-center justify-between mt-12">
					<Button color="secondary" variant="outlined" startIcon={<ArrowBackIcon />} className="w-76" LinkComponent={Link} to="/subscription">
						Return
					</Button>
					<Button color="cta" variant="contained" className="w-120">
						Save
					</Button>
				</Box>
			</Box>
		</Box>
	);
}
