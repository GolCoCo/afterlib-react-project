import React, {useEffect, useState} from 'react';
import {useForm} from 'react-hook-form';
import * as yup from 'yup';
import {yupResolver} from '@hookform/resolvers/yup';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import HookTextFieldBold from 'app/shared-components/HookFormComponents/HookTextFieldBold';
import {Typography} from '@mui/material';
import {useCreateNewSiteMutation} from '../../api';
import {useSnackbar} from 'notistack';

export default function NewKeywordDialog({open, handleClose}) {
	const [createNewSite, {isError, isSuccess, error}] = useCreateNewSiteMutation();
	const [errorMessage, setErrorMessage] = useState('');
	const {enqueueSnackbar} = useSnackbar();

	const defaultValues = {
		site_domain: '',
	};
	// form handling
	const schema = yup.object().shape({
		site_domain: yup
			.string()
			.matches(/^[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, 'Please enter a valid domain')
			.typeError('Not a valid url')
			.required('Please enter your domain url'),
	});

	const {control, formState, handleSubmit, reset} = useForm({
		defaultValues: defaultValues,
		mode: 'onChange',
		resolver: yupResolver(schema),
	});

	const {errors} = formState;

	const onSubmit = (data) => {
		createNewSite(data);
		setErrorMessage('');
	};

	// life cycles
	useEffect(() => {
		if (isSuccess) {
			enqueueSnackbar('New site is created successfully', {
				variant: 'success',
			});
			reset();
			setErrorMessage('');
			handleClose();
		}
		if (isError) {
			setErrorMessage(error?.message);
		}
	}, [isSuccess, isError]);

	const closeDialog = () => {
		reset();
		setErrorMessage('');
		handleClose();
	};

	return (
		<Dialog open={open} onClose={closeDialog} fullWidth maxWidth="sm">
			<DialogTitle>Create new site</DialogTitle>
			<DialogContent>
				<form id="new-site-dialog" onSubmit={handleSubmit(onSubmit)}>
					<HookTextFieldBold
						name="site_domain"
						label="Site"
						placeHolder={'Please input website domain name'}
						control={control}
						errors={errors}
						formState={formState}
					/>
				</form>
				<Typography className="text-red-500 text-12">{errorMessage}</Typography>
			</DialogContent>
			<DialogActions>
				<Button onClick={closeDialog}>Cancel</Button>
				<Button type="submit" form="new-site-dialog" variant="contained" color="cta">
					Create
				</Button>
			</DialogActions>
		</Dialog>
	);
}
