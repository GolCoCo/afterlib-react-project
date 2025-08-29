import React, {useEffect, useRef, useState} from 'react';
import {useForm} from 'react-hook-form';
import * as yup from 'yup';
import {yupResolver} from '@hookform/resolvers/yup';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import {useDispatch} from 'react-redux';
import {openTopbarNotification} from 'app/store/fuse/topbarNotificationSlice';
import {LinearProgress, Typography} from '@mui/material';
import {useUpdateSiteMutation} from '../../api';
import AutoCompleteComponent from '../../../../shared-components/AutoCompleteComponent';
import {useGetTechnologiesQuery} from 'app/main/ads/api';
import HookSelectBold from 'app/shared-components/HookFormComponents/HookSelectBold';
import siteStatusList from 'app/shared-components/static/siteStatusList';
import HookTextFieldBold from 'app/shared-components/HookFormComponents/HookTextFieldBold';
import {useSnackbar} from 'notistack';

export default function EditSiteDialog({open, handleClose, data: rowValue}) {
	const dispatch = useDispatch();
	const {enqueueSnackbar} = useSnackbar();
	const {data: technologies = [], isLoading, isFetching} = useGetTechnologiesQuery();
	let technologiesOptions = technologies.map((tech, index) => ({
		label: tech.name,
		value: tech.id,
		slug: tech.slug,
	}));
	const [updateSite, {isError, isSuccess, error}] = useUpdateSiteMutation();
	const [errorMessage, setErrorMessage] = useState('');
	const [selectedTechnologies, setSelectedTechnologies] = useState([]);

	const defaultValues = {
		status: '',
		shopifyTheme: '',
	};
	// form handling
	const schema = yup.object().shape({
		status: yup.string().required('Please select site status'),
	});

	const {
		control,
		formState: {errors},
		handleSubmit,
		reset,
		setValue,
	} = useForm({
		defaultValues: defaultValues,
		mode: 'onChange',
		resolver: yupResolver(schema),
	});

	const onSubmit = (data) => {
		updateSite({
			...data,
			id: rowValue.id,
			technologies: selectedTechnologies.map((tech) => tech.slug),
		});
		setErrorMessage('');
	};

	// life cycles
	useEffect(() => {
		if (isSuccess) {
			enqueueSnackbar('Site is updated successfully', {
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

	useEffect(() => {
		setValue('shopifyTheme', rowValue.shopifyTheme);
		setValue('status', rowValue.siteStatus);
		if (technologies.length) {
			const techSlugs = [...rowValue.technologySlugs];
			const _selectedTech = techSlugs
				.map((techSlug) => technologiesOptions.find((tech) => tech.slug === techSlug))
				.filter((tech) => tech !== undefined);
			setSelectedTechnologies(_selectedTech);
		}
	}, [rowValue, technologies]);

	const closeDialog = () => {
		reset();
		setErrorMessage('');
		handleClose();
	};

	return isLoading && isFetching ? (
		<>
			<Dialog open={open} onClose={closeDialog} fullWidth maxWidth="sm">
				<DialogTitle>Update site</DialogTitle>
				<DialogContent>
					<LinearProgress></LinearProgress>
				</DialogContent>
			</Dialog>
		</>
	) : (
		<Dialog open={open} onClose={closeDialog} fullWidth maxWidth="sm">
			<DialogTitle>Update site</DialogTitle>
			<DialogContent>
				<form id="edit-site-dialog" onSubmit={handleSubmit(onSubmit)}>
					<HookSelectBold name="status" label="Site status" options={siteStatusList} control={control} errors={errors} />
					<HookTextFieldBold name="shopifyTheme" label="Shopify theme" control={control} errors={errors} />
					<AutoCompleteComponent
						options={technologiesOptions}
						label="Select Technologies"
						value={selectedTechnologies}
						className="mt-10"
						onChange={(_, values) => {
							setSelectedTechnologies(values);
						}}
					/>
				</form>
				<Typography className="text-red-500 text-12">{errorMessage}</Typography>
			</DialogContent>
			<DialogActions>
				<Button onClick={closeDialog}>Cancel</Button>
				<Button type="submit" form="edit-site-dialog" variant="contained" color="cta">
					Update
				</Button>
			</DialogActions>
		</Dialog>
	);
}
