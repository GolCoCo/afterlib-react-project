import React, {useEffect, useState} from 'react';
import {Paper, Typography, Box, Button, Divider, styled, Grid} from '@mui/material';
import {yupResolver} from '@hookform/resolvers/yup';
import {useForm} from 'react-hook-form';
import * as yup from 'yup';
import HookTextFieldBold from 'app/shared-components/HookFormComponents/HookTextFieldBold';
import {EditIcon, SmallTickIcon} from 'app/shared-components/svgs';
import HookSelectBold from 'app/shared-components/HookFormComponents/HookSelectBold';
import {useDispatch, useSelector} from 'react-redux';
import {changeFuseTheme, selectMainTheme} from 'app/store/fuse/settingsSlice';
import themesConfig from 'app/configs/themesConfig';
import {useNavigate} from 'react-router-dom';
import {selectUserProps} from 'app/store/userSlice';
import _ from 'lodash';
import {useChangeNameMutation} from '../api';
import {useSnackbar} from 'notistack';

const ThemeButton = styled(Box)(({theme, fullwidth}) => ({
	display: 'flex',
	flexDirection: 'row',
	alignItems: 'center',
	justifyContent: 'space-between',
	padding: '8px',
	gap: '8px',
	width: Boolean(fullwidth) ? '100%' : '146px',
	height: '32px',
	background: theme.palette.background.paper,
	border: `1px solid ${theme.palette.divider}`,
	borderRadius: '4px',
	cursor: 'pointer',
	fontSize: '1.2rem',
	fontWeight: 400,
	lineHeight: '16px',
	color: theme.palette.text.secondary,
}));

const StyledInputField = styled(HookTextFieldBold)(({theme}) => ({
	'& input': {
		padding: '0px !important',
		paddingLeft: '16px !important',
	},
}));

const languagesList = [
	{
		label: 'English',
		value: 'eng',
	},
];

const schema = yup.object().shape({
	firstName: yup.string().required('First Name is required'),
	lastName: yup.string().required('Last Name is required'),
});

const defaultValues = {
	firstName: '',
	lastName: '',
	email: '',
	language: 'eng',
};

export default function ProfileDetails() {
	const navigate = useNavigate();
	const user = useSelector(selectUserProps);
	const {enqueueSnackbar} = useSnackbar();
	const currentTheme = useSelector(selectMainTheme);
	const darkTheme = themesConfig['defaultDark'];
	const lightTheme = themesConfig['default'];
	const dispatch = useDispatch();
	const [changeName, {data, isLoading, isSuccess, isError, error}] = useChangeNameMutation();
	// load default theme from local storage
	const afterLibTheme = window.localStorage.getItem('afterlib-theme');

	useEffect(() => {
		dispatch(changeFuseTheme(afterLibTheme === 'dark' ? darkTheme : lightTheme));
	}, [afterLibTheme]);

	const {control, formState, handleSubmit, setError, setValue} = useForm({
		mode: 'onChange',
		defaultValues,
		resolver: yupResolver(schema),
	});
	const {isValid, dirtyFields, errors} = formState;

	const onChangeName = (data) => {
		changeName(data);
	};

	useEffect(() => {
		if (isSuccess && !isLoading) {
			data?.message &&
				enqueueSnackbar(data?.message, {
					variant: 'success',
				});
			setTimeout(() => {
				window.location.reload();
			}, 2000);
		} else if (isError) {
			error?.data &&
				enqueueSnackbar(error?.data?.message, {
					variant: 'error',
				});
		}
	}, [isSuccess, isError]);

	useEffect(() => {
		setValue('firstName', user.firstName);
		setValue('lastName', user.lastName);
	}, [user]);

	const handleThemeSwitcher = () => {
		const currentThemeMode = currentTheme.palette.mode;
		window.localStorage.setItem('afterlib-theme', currentThemeMode === 'dark' ? 'light' : 'dark');
		dispatch(changeFuseTheme(currentThemeMode === 'dark' ? lightTheme : darkTheme));
	};

	return (
		<form onSubmit={handleSubmit(onChangeName)}>
			<Paper className="rounded-8 shadow-none p-16 mb-16">
				<Typography color="text.secondary" className="text-14 font-bold mb-16">
					Profile details
				</Typography>
				<Box className="w-full">
					{/* Name bar */}
					<Box className="flex justify-between items-center mb-16">
						<Box className="w-full">
							<Typography color="text.secondary" className="text-12 font-medium">
								Your first and last name
							</Typography>
							<Typography color="text.primary_30" className="text-12">
								Only you can see it
							</Typography>
						</Box>
						<Box className="w-full">
							<Grid container spacing={2}>
								<Grid item xs={6}>
									<StyledInputField name="firstName" label="" control={control} errors={errors} />
								</Grid>
								<Grid item xs={6}>
									<StyledInputField name="lastName" label="" control={control} errors={errors} />
								</Grid>
							</Grid>
						</Box>
					</Box>
					{!user.freeAccess && (
						<>
							<Divider />
							{/* Email bar */}

							<Box className="flex justify-between items-center mt-16 mb-16">
								<Box className="w-full">
									<Typography color="text.secondary" className="text-12 font-medium">
										Email
									</Typography>
									<Typography color="text.primary_30" className="text-12">
										Used to log in to your account
									</Typography>
								</Box>
								<Box className="w-full">
									<Button color="primary" variant="contained" className="w-full" onClick={() => navigate('/profile-settings/change-email')}>
										Change Email
									</Button>
								</Box>
							</Box>
							<Divider />
							{/* Password bar */}
							<Box className="flex justify-between items-center mt-16">
								<Box className="w-full">
									<Typography color="text.secondary" className="text-12 font-medium">
										Password
									</Typography>
									<Typography color="text.primary_30" className="text-12">
										You can change your password whenever you want
									</Typography>
								</Box>
								<Box className="w-full flex space-x-8">
									<Button color="primary" variant="contained" className="w-full" onClick={() => navigate('/profile-settings/change-password')}>
										Change password
									</Button>
								</Box>
							</Box>
						</>
					)}
				</Box>
			</Paper>
			<Paper className="rounded-8 shadow-none p-16">
				<Typography color="text.secondary" className="text-14 font-bold mb-16">
					Interface settings
				</Typography>

				{/* Language bar */}
				<Box className="flex justify-between items-center mt-16">
					<Box className="w-full">
						<Typography color="text.secondary" className="text-12 font-medium">
							Language
						</Typography>
						<Typography color="text.primary_30" className="text-12">
							Choose the language you’d like to use with AfterLib
						</Typography>
					</Box>
					<Box className="w-full flex space-x-8">
						<HookSelectBold label="" name="language" options={languagesList} control={control} errors={errors} />
					</Box>
				</Box>
				{/* theme bar */}
				<Box className="flex justify-between items-center mt-16">
					<Box className="w-full">
						<Typography color="text.secondary" className="text-12 font-medium">
							Theme
						</Typography>
						<Typography color="text.primary_30" className="text-12">
							Change the appearance of across all of your workspaces
						</Typography>
					</Box>
					<Box className="w-full flex space-x-8">
						<ThemeButton fullwidth="true" onClick={handleThemeSwitcher}>
							<span>Light</span>
							<span className={currentTheme.palette.mode === 'dark' ? 'hidden' : 'block'}>
								<SmallTickIcon />
							</span>
						</ThemeButton>
						<ThemeButton fullwidth="true" onClick={handleThemeSwitcher}>
							<span>Dark</span>
							<span className={currentTheme.palette.mode === 'light' ? 'hidden' : 'block'}>
								<SmallTickIcon />
							</span>
						</ThemeButton>
					</Box>
				</Box>
			</Paper>
			<Box className="flex items-center justify-end mb-16">
				<Button color="cta" variant="contained" disabled={_.isEmpty(dirtyFields) || !isValid || isLoading} type="submit" className="mt-20">
					Save changes
				</Button>
			</Box>
		</form>
	);
}
