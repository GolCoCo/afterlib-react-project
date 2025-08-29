import React from 'react';
import {Box, Typography, Button} from '@mui/material';
import AppInput from 'app/shared-components/AppInput';
import {Link} from 'react-router-dom';

export default function AddStorePage() {
	return (
		<Box className="w-full flex flex-col items-center justify-center" style={{height: '75vh'}}>
			<Box>
				<img src="/assets/afterlib/images/store-images/add-store-img.svg" alt="add-store-img" />
			</Box>
			<Typography className="flex space-x-6 items-center my-24" color="text.primary">
				<span>Add any</span>
				<img src="/assets/afterlib/images/store-images/shopify-icon.svg" alt="shopify-icon" />
				<span>store to see stats from them</span>
			</Typography>

			<Box className="w-full flex justify-center space-x-6">
				<Box className="w-200">
					<AppInput placeholder="storelink.com" errorMessage="" isError={false} fullWidth={true} />
				</Box>
				<Button color="cta" variant="contained" LinkComponent={Link} to="/store/store-list">
					Add Store
				</Button>
			</Box>
		</Box>
	);
}
