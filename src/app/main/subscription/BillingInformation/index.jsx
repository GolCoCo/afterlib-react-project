import React from 'react';
import {Box, Typography} from '@mui/material';
import BillingInfoForm from './BillingInfoForm';

export default function BillingInformation() {
	return (
		<Box
			className="py-32 w-full flex justify-center items-center cursor-pointer"
			// style={{ height: "100vh" }}
		>
			<Box className="w-full px-4 md:w-4/12">
				{/* Heading */}
				<Box className="text-center">
					<Typography color="text.secondary" className="text-32 font-bold mb-14">
						Billing information
					</Typography>
				</Box>
				<BillingInfoForm />
			</Box>
		</Box>
	);
}
