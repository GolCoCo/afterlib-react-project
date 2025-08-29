import React, {useEffect, useState} from 'react';
import {Button, Dialog, DialogTitle, Typography, Divider, DialogContent, LinearProgress} from '@mui/material';
import {Box} from '@mui/system';
import {useSnackbar} from 'notistack';
import {useForm} from 'react-hook-form';
import {yupResolver} from '@hookform/resolvers/yup';
import * as yup from 'yup';
import HookTextFieldBold from 'app/shared-components/HookFormComponents/HookTextFieldBold';

export function UserInputDialog({state, handleClose, title, confirmText, handleConfirm, submitAction}) {
	const {
		open,
		data: {formData, hidden: hiddenKeys, formSchema, placeHolder, textAreas},
	} = state;
	const [triggerMutation, {isSuccess, isError, error, isLoading, isFetching, status, data: responseData}] = submitAction();

	const defaultValues = {
		...formData,
	};
	const schema = yup.object().shape(formSchema);

	const {control, formState, handleSubmit, setError, setValue} = useForm({
		mode: 'onChange',
		defaultValues,
		resolver: yupResolver(schema),
	});

	const {isValid, dirtyFields, errors} = formState;

	const {enqueueSnackbar} = useSnackbar();

	const onSubmit = (formData) => {
		triggerMutation(formData);
	};

	useEffect(() => {
		if (isSuccess) {
			enqueueSnackbar(responseData?.message ?? 'Operation performed successfully', {
				variant: 'success',
			});
			handleConfirm();
		}
		if (isError) {
			if (error?.message) {
				enqueueSnackbar(error?.message, {
					variant: 'error',
				});
			} else {
				if (error && error.status === 404) {
					enqueueSnackbar('Comming soon', {
						variant: 'warning',
					});
				} else {
					enqueueSnackbar('Operation failed', {
						variant: 'error',
					});
				}
			}
		}
	}, [isSuccess, isError, responseData]);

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
						<Typography className="text-14 font-medium">{title}</Typography>
					</Box>
				</Box>
			</DialogTitle>
			<Divider />
			<DialogContent>
				{isFetching && isLoading ? (
					<LinearProgress></LinearProgress>
				) : (
					<form onSubmit={handleSubmit(onSubmit)} className="w-full px-4">
						<Box className="flex flex-col gap-8 items-end">
							{Object.getOwnPropertyNames(formData)
								.filter((_) => hiddenKeys.indexOf(_) == -1)
								.map((formKey, index) => (
									<HookTextFieldBold
										key={index}
										name={formKey}
										type={typeof formKey}
										label=""
										placeholder={placeHolder[formKey] ?? 'Please input'}
										autoFocus={true}
										control={control}
										errors={errors}
										formState={formState}
										isTextArea={textAreas && Array.isArray(textAreas) && textAreas.indexOf(formKey) > -1}
									/>
								))}
							<Box className="flex gap-4">
								<Button disabled={!isValid || isLoading || isFetching} color="cta" variant="contained" className="px-36" type="submit">
									{confirmText}
								</Button>
								<Button disabled={isLoading} color="primary" variant="contained" className="px-36" type="button" onClick={handleClose}>
									Cancel
								</Button>
							</Box>
						</Box>
					</form>
				)}
			</DialogContent>
		</Dialog>
	);
}
