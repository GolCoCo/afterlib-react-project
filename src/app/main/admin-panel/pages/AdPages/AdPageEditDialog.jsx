import React, {useEffect, useState} from 'react';
import {Button, Dialog, DialogTitle, Typography, Divider, DialogContent, DialogActions, LinearProgress, Box, styled} from '@mui/material';
import {useSnackbar} from 'notistack';
import {useForm} from 'react-hook-form';
import {yupResolver} from '@hookform/resolvers/yup';
import * as yup from 'yup';
import HookTextFieldBold from 'app/shared-components/HookFormComponents/HookTextFieldBold';
import AutoCompleteComponent from 'app/shared-components/AutoCompleteComponent';
import {useGetTechnologiesQuery} from 'app/main/ads/api';
import countriesList from 'app/shared-components/static/countriesList';
import languagesList from 'app/shared-components/static/languagesList';
import StyledLogoContainer from 'app/shared-components/StyledLogoContainer';

const CustomDialogTitle = ({data}) => {
	const img = data.media?.find((item) => item.type === 'PA_PP');
	return (
		<DialogTitle id="alert-dialog-title">
			<Box className="flex items-center space-x-12 min-w-224">
				<StyledLogoContainer className="overflow-hidden border rounded-4">
					<img
						src={`${import.meta.env.REACT_APP_CDN_URL}/${img?.url}`}
						alt={img?.reference_ID}
						onError={(e) => (e.target.src = '/assets/afterlib/images/meta-images/page-default.png')}
						className="w-auto h-full"
					/>
				</StyledLogoContainer>
				<Box className="flex-1 w-144">
					<Typography
						variant="subtitle1"
						color="text.secondary"
						className="font-bold text-16"
						style={{
							whiteSpace: 'nowrap',
							overflow: 'hidden',
							textOverflow: 'ellipsis',
						}}
						title={data.pageName}
					>
						{data.pageName}
					</Typography>
				</Box>
			</Box>
		</DialogTitle>
	);
};
export function AdPageEditDialog({data, handleClose, handleConfirm, submitAction}) {
	const [triggerMutation, {isSuccess, isError, error, isLoading, isFetching, status, data: responseData}] = submitAction();

	const {data: technologies = [], isLoading: isTechnologyLoading, isFetching: isTechnologyFetching} = useGetTechnologiesQuery();

	let technologiesOptions = technologies.map((tech, index) => ({
		label: tech.name,
		value: tech.id,
		slug: tech.slug,
	}));

	const [selectedTechnologies, setSelectedTechnologies] = useState([]);
	const defaultValues = {
		id: data.pageId,
		pageName: data.pageName,
		technologySlugs: data.technologySlugs ?? [],
		country: countriesList.filter((_) => (data.country ?? []).indexOf(_.value) > -1).map((_) => ({value: _.value, label: _.name})),
		language: languagesList.filter((_) => (data.language ?? []).indexOf(_.value) > -1),
	};
	const schema = yup.object().shape({
		pageName: yup.string().required('Please input page name.'),
	});

	const {control, formState, handleSubmit, setError, setValue, getValues, watch} = useForm({
		mode: 'onChange',
		defaultValues,
		resolver: yupResolver(schema),
	});

	const formCountry = watch('country');
	const formLanguage = watch('language');

	useEffect(() => {
		if (technologies.length) {
			const techSlugs = [...(data.technologySlugs ?? [])];
			const _selectedTech = techSlugs
				.map((techSlug) => technologiesOptions.find((tech) => tech.slug === techSlug))
				.filter((tech) => tech !== undefined);
			setSelectedTechnologies(_selectedTech);
		}
	}, [data, technologies]);

	const {isValid, dirtyFields, errors} = formState;

	const {enqueueSnackbar} = useSnackbar();

	const onSubmit = (formData) => {
		triggerMutation({
			...formData,
			technologySlugs: selectedTechnologies.map((tech) => tech.slug),
			country: formData?.country.map((_) => _.value) ?? [],
			language: formData?.language.map((_) => _.value) ?? [],
		});
	};

	useEffect(() => {
		if (isSuccess) {
			enqueueSnackbar('Successfully updated', {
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

	return isTechnologyLoading && isTechnologyFetching ? (
		<>
			<Dialog
				open={true}
				onClose={handleClose}
				fullWidth
				maxWidth="sm"
				classes={{paper: 'rounded-8'}}
				aria-labelledby="alert-dialog-title"
				aria-describedby="alert-dialog-description"
			>
				<CustomDialogTitle id="alert-dialog-title" data={data}></CustomDialogTitle>
				<Divider />
				<DialogContent>
					<LinearProgress></LinearProgress>
				</DialogContent>
			</Dialog>
		</>
	) : (
		<Dialog
			open={true}
			onClose={handleClose}
			fullWidth
			maxWidth="sm"
			classes={{paper: 'rounded-8'}}
			aria-labelledby="alert-dialog-title"
			aria-describedby="alert-dialog-description"
		>
			<CustomDialogTitle id="alert-dialog-title" data={data}></CustomDialogTitle>
			<Divider />
			<form onSubmit={handleSubmit(onSubmit)} className="w-full px-4">
				<DialogContent>
					{isFetching && isLoading ? (
						<LinearProgress></LinearProgress>
					) : (
						<>
							<HookTextFieldBold
								name={'pageName'}
								type={'string'}
								label={'Page Name'}
								autoFocus={true}
								control={control}
								errors={errors}
								formState={formState}
							/>

							<AutoCompleteComponent
								options={technologiesOptions}
								label="Select Technologies"
								value={selectedTechnologies}
								className="mt-10"
								onChange={(_, values) => {
									setSelectedTechnologies(values);
								}}
							/>
							<AutoCompleteComponent
								options={countriesList.map((_) => ({
									value: _.value,
									label: _.name,
								}))}
								label="Select Countries"
								name={'country'}
								value={formCountry ?? []}
								className="mt-10"
								onChange={(_, values) => {
									setValue('country', values);
								}}
							/>
							<AutoCompleteComponent
								options={languagesList}
								label="Select Languages"
								name={'language'}
								value={formLanguage ?? []}
								className="mt-10"
								onChange={(_, values) => {
									setValue('language', values);
								}}
							/>
						</>
					)}
				</DialogContent>

				<DialogActions>
					<Divider />
					<Button disabled={!isValid || isLoading || isFetching} color="cta" variant="contained" className="px-36" type="submit">
						Update
					</Button>
					<Button disabled={isLoading} color="primary" variant="contained" className="px-36" type="button" onClick={handleClose}>
						Cancel
					</Button>
				</DialogActions>
			</form>
		</Dialog>
	);
}
