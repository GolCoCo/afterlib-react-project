import React from 'react';
import {LoadingButton} from '@mui/lab';

export default function PrimaryButton({children, loading, ...props}) {
	return (
		<LoadingButton
			variant="contained"
			color="primary"
			className="w-full mt-16"
			size="large"
			loading={loading}
			loadingPosition="center"
			loadingIndicator="Loading..."
			{...props}
		>
			{children}
		</LoadingButton>
	);
}
