import React from 'react';
import {Box, Typography} from '@mui/material';
import CardForm from './CardForm';

export default function EditCardPage() {
	return (
		<Box className="py-32 w-full flex justify-center items-center cursor-pointer" style={{height: '75vh'}}>
			<Box className="w-full px-4 md:w-4/12">
				{/* Heading */}
				<Box className="text-center">
					<Typography color="text.secondary" className="text-32 font-bold mb-14">
						Edit card details
					</Typography>
				</Box>
				<CardForm />
			</Box>
		</Box>
	);
}
