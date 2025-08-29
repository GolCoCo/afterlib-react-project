import React, {useState} from 'react';
import {Box, Typography, Rating, Paper} from '@mui/material';

const RateComponent = ({title, rating, id, handleRatingChange}) => {
	const handleChange = (event, newValue) => {
		handleRatingChange(id, newValue);
	};
	return (
		<Box className="m-4 p-8 border-1 w-120 flex flex-col items-center justify-between text-center" sx={{borderRadius: '6px'}}>
			<Typography color="text.primary">{title}</Typography>
			<Rating name={title} value={rating} onChange={handleChange} precision={0.5} sx={{fontSize: 18}} />
		</Box>
	);
};

export default RateComponent;
