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
import {useDispatch} from 'react-redux';
import {openTopbarNotification} from 'app/store/fuse/topbarNotificationSlice';
import {Typography} from '@mui/material';
import HookSelectBold from 'app/shared-components/HookFormComponents/HookSelectBold';
import countryList from 'app/shared-components/static/countriesList';
import {useCreateNewKeywordMutation} from '../../api';
import {useSnackbar} from 'notistack';

const countryOptions = countryList
	.filter((country) => country.status === 'available')
	.map((country) => ({
		label: country.name,
		value: country.value,
	}));

export default function NewKeywordDialog({open, handleClose}) {
	const dispatch = useDispatch();
	const [createNewKeyword, {isLoading, isSuccess, isError, error, status: mutationStatus}] = useCreateNewKeywordMutation();
	const {enqueueSnackbar} = useSnackbar();

	const defaultValues = {
		keyw_country: '',
		search_term: '',
	};
	// form handling
	const schema = yup.object().shape({
		search_term: yup
			.string()
			.min(3, 'First name can not be less then 3 charecters')
			.max(15, 'First name can not be greater then 15 charecters')
			.required('Please enter your first name'),
		keyw_country: yup.string().required('Please choose country from the list'),
	});

	const {
		control,
		formState: {errors},
		handleSubmit,
		reset,
	} = useForm({
		defaultValues: defaultValues,
		mode: 'onChange',
		resolver: yupResolver(schema),
	});

	const onSubmit = (data) => {
		createNewKeyword(data);
	};

	// life cycles

	useEffect(() => {
		if (isSuccess && mutationStatus === 'fulfilled') {
			enqueueSnackbar('New keyword is created successfully', {
				variant: 'success',
			});
			reset();
			handleClose();
		}
		if (isError && mutationStatus === 'fulfilled') {
			enqueueSnackbar(error?.message, {variant: 'error'});
		}
	}, [isSuccess, mutationStatus, isError, error]);

	const closeDialog = () => {
		reset();
		handleClose();
	};

	return (
		<Dialog open={open} onClose={closeDialog} fullWidth maxWidth="sm">
			<DialogTitle>Create new keyword</DialogTitle>
			<DialogContent>
				<form id="new-user-dialog" onSubmit={handleSubmit(onSubmit)}>
					<HookTextFieldBold name="search_term" label="Keyword" control={control} errors={errors} />
					<HookSelectBold name="keyw_country" label="Select country" options={countryOptions} control={control} errors={errors} />
				</form>
			</DialogContent>
			<DialogActions>
				<Button onClick={closeDialog}>Cancel</Button>
				<Button type="submit" form="new-user-dialog" variant="contained" color="cta">
					Create
				</Button>
			</DialogActions>
		</Dialog>
	);
}
