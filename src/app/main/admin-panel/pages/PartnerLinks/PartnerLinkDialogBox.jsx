import {Dialog, DialogTitle, Box, Typography, Divider, DialogContent, Button} from '@mui/material';
import {yupResolver} from '@hookform/resolvers/yup';
import * as yup from 'yup';
import {useForm} from 'react-hook-form';
import HookTextFieldBold from 'app/shared-components/HookFormComponents/HookTextFieldBold';
import {useEffect, useState} from 'react';
import {useSnackbar} from 'notistack';
import {useAddCustomLinkMutation, useChangePartnerLinkMutation} from '../../api';
import HookCheckbox from 'app/shared-components/HookFormComponents/HookCheckbox';

const schema = yup.object().shape({
	link: yup.string().required(),
	commissionRate: yup
		.number()
		.transform((value, originalValue) => (String(originalValue).trim() === '' ? null : value))
		.nullable()
		.optional(),
	promoCode: yup.string(),
	autoAddPromotion: yup.boolean(),
});

const PartnerLinkDialog = ({state, handleClose}) => {
	const {open, data, isEdit} = state;

	const [loading, setLoading] = useState(false);
	const [changePartnerLink, {isSuccess, isError, error}] = useChangePartnerLinkMutation();

	const [addCustomLink, {isSuccess: isSuccessAdd, isError: isErrorAdd, error: errorAdd}] = useAddCustomLinkMutation();

	const defaultValues = {
		link: isEdit ? data.link || '' : '',
		commissionRate: isEdit ? data.commissionRate || '' : '',
		promoCode: isEdit ? data.promoCode || '' : '',
		autoAddPromotion: isEdit ? data.autoAddPromotion : false,
	};

	const {control, formState, handleSubmit, setError, setValue} = useForm({
		mode: 'onChange',
		defaultValues,
		resolver: yupResolver(schema),
	});
	const {isValid, dirtyFields, errors} = formState;

	const {enqueueSnackbar} = useSnackbar();

	const onSubmit = ({link, commissionRate, promoCode, autoAddPromotion}) => {
		setLoading(true);
		if (isEdit)
			changePartnerLink({
				id: data.id,
				link,
				commissionRate: commissionRate ?? 20,
				promoCode,
				autoAddPromotion,
			});
		else
			addCustomLink({
				partner_ID: data.userId || data.custom_userId,
				link,
				commissionRate: commissionRate ?? 20,
				promoCode,
				autoAddPromotion,
			});
	};

	useEffect(() => {
		setLoading(false);
		if (isSuccess) {
			enqueueSnackbar('Changed the code successfully', {
				variant: 'success',
			});
			handleClose();
		}
		if (isError) {
			if (error?.message) {
				enqueueSnackbar(error?.message, {
					variant: 'error',
				});
			} else {
				enqueueSnackbar('Operation failed', {
					variant: 'error',
				});
			}
		}
	}, [isSuccess, isError]);

	useEffect(() => {
		setLoading(false);
		if (isSuccessAdd) {
			enqueueSnackbar('Added the code successfully', {
				variant: 'success',
			});
			handleClose();
		}
		if (isErrorAdd) {
			if (errorAdd?.data) {
				enqueueSnackbar(errorAdd?.data?.message, {
					variant: 'error',
				});
			} else if (errorAdd?.message) {
				enqueueSnackbar(errorAdd?.message, {
					variant: 'error',
				});
			} else {
				enqueueSnackbar('Operation failed', {
					variant: 'error',
				});
			}
		}
	}, [isSuccessAdd, isErrorAdd]);

	return (
		<Dialog
			open={open}
			onClose={handleClose}
			fullWidth
			maxWidth="sm"
			classes={{paper: 'rounded-8'}}
			aria-labelledby="alert-dialog-title"
			aria-describedby="alert-dialog-description"
		>
			<DialogTitle id="alert-dialog-title">
				<Box className="flex items-center space-x-14">
					<Box className="flex flex-col items-start">
						<Typography className="text-14 font-medium">
							{data.firstName || data.custom_firstName || 'No Name'} {data.lastName || data.custom_lastName || ''}
						</Typography>
						<Typography className="text-12 font-medium">{data.email ? data.email : data.custom_email ? data.custom_email : ''}</Typography>
					</Box>
				</Box>
			</DialogTitle>
			<Divider />
			<DialogContent>
				<form onSubmit={handleSubmit(onSubmit)} className="w-full px-4">
					<Box className="flex flex-col gap-8 items-end">
						<HookTextFieldBold name="link" type="string" label="" placeholder="Enter Code" autoFocus={true} control={control} errors={errors} />
						<HookTextFieldBold
							name="commissionRate"
							type="string"
							label=""
							placeholder="Enter commission rate"
							autoFocus={true}
							control={control}
							errors={errors}
						/>
						<HookTextFieldBold
							name="promoCode"
							type="string"
							label=""
							placeholder="Enter promotion code"
							autoFocus={true}
							control={control}
							errors={errors}
						/>
						<Box className="flex flex-col space-y-6 mb-24 mt-12 justify-start items-start">
							<HookCheckbox
								name="autoAddPromotion"
								label="Add promotion code automatically"
								control={control}
								errors={errors}
								defaultChecked={defaultValues.autoAddPromotion ?? false}
							/>
						</Box>
						<Box className="flex gap-4">
							<Button disabled={!isValid || loading} color="cta" variant="contained" className="px-36" type="submit">
								{isEdit ? 'Change Code' : 'Add Code'}
							</Button>
							<Button disabled={loading} color="primary" variant="contained" className="px-36" type="button" onClick={handleClose}>
								Cancel
							</Button>
						</Box>
					</Box>
				</form>
			</DialogContent>
		</Dialog>
	);
};

export default PartnerLinkDialog;
