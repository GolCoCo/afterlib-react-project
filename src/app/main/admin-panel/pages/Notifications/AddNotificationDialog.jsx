import React, {useEffect} from 'react';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import {useForm} from 'react-hook-form';
import * as yup from 'yup';
import {yupResolver} from '@hookform/resolvers/yup';
import HookTextFieldBold from 'app/shared-components/HookFormComponents/HookTextFieldBold';
import HookSelectBold from 'app/shared-components/HookFormComponents/HookSelectBold';
import {useAddNotificationMutation} from '../../api';
import {Typography} from '@mui/material';
import {useSnackbar} from 'notistack';

const defaultValues = {
	id: '',
	type: '',
	title: '',
	message: '',
	status: '',
};

const schema = yup.object().shape({
	type: yup.string(),
	title: yup.string().required('Please add your title'),
	message: yup.string().required('Please add your message').min(10, 'Message can not be less the 10 charecters'),
	status: yup.string(),
});

export default function AddNotificationDialog({open, handleClose, refetchData}) {
	const [addNotification, {isSuccess, isLoading, isError, error, status: mutationStatus}] = useAddNotificationMutation();
	const {control, handleSubmit, setValue, reset, formState} = useForm({
		mode: 'onChange',
		defaultValues,
		resolver: yupResolver(schema),
	});
	const {enqueueSnackbar} = useSnackbar();

	useEffect(() => {
		if (isSuccess && mutationStatus === 'fulfilled') {
			enqueueSnackbar('Notification added successfully.', {
				variant: 'success',
			});
			refetchData();
			handleClose();
		}
		if (isError) {
			enqueueSnackbar(error?.message, {variant: 'error'});
		}
	}, [isSuccess, mutationStatus, isError, error]);

	const onSubmit = (values) => {
		addNotification(values);
	};
	return (
		<Dialog
			open={open}
			onClose={handleClose}
			aria-labelledby="alert-dialog-title"
			aria-describedby="alert-dialog-description"
			fullWidth
			maxWidth="sm"
		>
			<DialogTitle id="alert-dialog-title">Add New Notification</DialogTitle>
			<DialogContent>
				<form id="add-notification-id" onSubmit={handleSubmit(onSubmit)}>
					<HookTextFieldBold name="title" label="Title" control={control} errors={formState?.errors} formState={formState} />
					<HookTextFieldBold
						name="message"
						label="Message"
						control={control}
						errors={formState?.errors}
						formState={formState}
						multiline
						minRows={4}
					/>
					<HookSelectBold
						name="type"
						label="Type"
						control={control}
						errors={formState?.errors}
						options={[
							{
								label: 'ADS_LIBRARY',
								value: 'ADS_LIBRARY',
							},
							{
								label: 'PAGES_LIBRARY',
								value: 'PAGES_LIBRARY',
							},
							{
								label: 'STORE_TRACKER',
								value: 'STORE_TRACKER',
							},
						]}
					/>
				</form>
				<Typography variant="p" className="text-red text-12">
					{error?.message}
				</Typography>
			</DialogContent>
			<DialogActions>
				<Button onClick={handleClose}>Cancel</Button>
				<Button
					type="submit"
					form="add-notification-id"
					variant="contained"
					color="cta"
					autoFocus
					disabled={isLoading || (formState && !formState.isValid )}
				>
					Add
				</Button>
			</DialogActions>
		</Dialog>
	);
}