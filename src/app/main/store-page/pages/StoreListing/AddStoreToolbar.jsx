import React, {useEffect, useState} from 'react';
import AppInput from 'app/shared-components/AppInput';
import {Button, Box} from '@mui/material';
import {useAddNewStoreMutation} from '../../api';
import {useSnackbar} from 'notistack';

export default function AddStoreToolbar() {
	const [storeLink, setStoreLink] = useState('');
	const [addNewStore, {data, isLoading, isSuccess, isError}] = useAddNewStoreMutation();
	const {enqueueSnackbar} = useSnackbar();

	useEffect(() => {
		data?.message &&
			enqueueSnackbar(data?.message, {
				variant: `${isSuccess ? 'success' : 'error'}`,
			});
	}, [data]);

	useEffect(() => {
		if (isSuccess) {
			setStoreLink('');
		}
	}, [isSuccess]);

	return (
		<Box className="flex items-center space-x-6">
			<Box className="w-200">
				<AppInput
					placeholder="storelink.com"
					fullWidth={true}
					isError={isError}
					errorMessage={isError ? 'Adding store failed' : ''}
					value={storeLink}
					onChange={(e) => {
						setStoreLink(e.target.value);
					}}
				/>
			</Box>
			<Button disabled={isLoading} color="cta" variant="contained" onClick={() => addNewStore(storeLink)}>
				Add Store
			</Button>
		</Box>
	);
}
