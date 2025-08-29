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
import {useEditNotificationMutation} from '../../api';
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

export default function EditNotificationDialog({open, data, handleClose, refetchData}) {
	const [editNotification, {isSuccess, isLoading, isError, error, status: mutationStatus}] = useEditNotificationMutation();
	const {
		control,
		handleSubmit,
		setValue,
		reset,
		formState: {errors},
	} = useForm({
		mode: 'onChange',
		defaultValues,
		resolver: yupResolver(schema),
	});
	const {enqueueSnackbar} = useSnackbar();

	useEffect(() => {
		if (data) {
			Object.keys(data).map((key) => setValue(key, data[key]));
		} else {
			reset(defaultValues);
		}
	}, [data]);

	useEffect(() => {
		if (isSuccess && mutationStatus === 'fulfilled') {
			enqueueSnackbar('Notification updated successfully.', {
				variant: 'success',
			});
			refetchData();
			handleClose();
		}
		if (isError && mutationStatus === 'fulfilled') {
			enqueueSnackbar(error?.message, {variant: 'error'});
		}
	}, [isSuccess, mutationStatus, isError, error]);

	const onSubmit = (values) => {
		editNotification(values);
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
			<DialogTitle id="alert-dialog-title">Update Notification</DialogTitle>
			<DialogContent>
				<form id="update-notification-id" onSubmit={handleSubmit(onSubmit)}>
					<HookTextFieldBold name="title" label="Title" control={control} errors={errors} />
					<HookTextFieldBold name="message" label="Message" control={control} errors={errors} multiline minRows={4} />
					<HookSelectBold
						name="type"
						label="Type"
						control={control}
						errors={errors}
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
					<HookSelectBold
						name="status"
						label="Status"
						control={control}
						errors={errors}
						options={[
							{
								label: 'ACTIVE',
								value: 'ACTIVE',
							},
							{
								label: 'INACTIVE',
								value: 'INACTIVE',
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
				<Button type="submit" form="update-notification-id" variant="contained" color="cta" autoFocus disabled={isLoading}>
					Update
				</Button>
			</DialogActions>
		</Dialog>
	);
}
