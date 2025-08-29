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
import HookSelectBold from 'app/shared-components/HookFormComponents/HookSelectBold';
import countryList from 'app/shared-components/static/countriesList';
import {useUpdateKeywordMutation} from '../../api';
import {useSnackbar} from 'notistack';

const countryOptions = countryList.map((country) => ({
	label: country.name,
	value: country.value,
}));

export default function EditKeywordDialog({open, data, handleClose}) {
	const [updateKeyword, {isLoading, isSuccess, isError, error, status: mutationStatus}] = useUpdateKeywordMutation();
	const {enqueueSnackbar} = useSnackbar();
	const defaultValues = {
		keyw_country: data.keywCountry,
		search_term: data.searchTerm,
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

	const onSubmit = (submitData) => {
		updateKeyword({id: data.id, ...submitData});
	};

	// life cycles

	useEffect(() => {
		if (isSuccess && mutationStatus === 'fulfilled') {
			enqueueSnackbar('Keyword is updated successfully', {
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
			<DialogTitle>Update keyword</DialogTitle>
			<DialogContent>
				<form id="edit-keyword-dialog" onSubmit={handleSubmit(onSubmit)}>
					<HookTextFieldBold name="search_term" label="Keyword" control={control} errors={errors} />
					<HookSelectBold name="keyw_country" label="Select country" options={countryOptions} control={control} errors={errors} />
				</form>
			</DialogContent>
			<DialogActions>
				<Button onClick={closeDialog}>Cancel</Button>
				<Button type="submit" form="edit-keyword-dialog" variant="contained" color="cta">
					Update
				</Button>
			</DialogActions>
		</Dialog>
	);
}
