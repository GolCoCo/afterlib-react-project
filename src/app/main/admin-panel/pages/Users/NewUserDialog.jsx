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
import PasswordEyeButton from 'app/shared-components/HookFormComponents/PasswordEyeButton';
import {useCreateNewUserMutation} from '../../api';
import {useDispatch} from 'react-redux';
import {Typography} from '@mui/material';
import Divider from '@mui/material/Divider';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Stack from '@mui/material/Stack';
import {useSnackbar} from 'notistack';

const availablePlans = [
	{
		label: 'Starter',
		name: 'Starter',
	},
	{
		label: 'Basic',
		name: 'Basic',
	},
	{
		label: 'Pro',
		name: 'Pro',
	},
	{
		label: 'Team',
		name: 'Team',
	},
];

export const ColorToggleButton = ({toggleItems, changeHandler, defaultValue = null, ...rest}) => {
	const [alignment, setAlignment] = useState(defaultValue);
	const handleChange = (event, newAlignment) => {
		setAlignment(newAlignment);
		changeHandler(newAlignment);
	};

	return (
		<ToggleButtonGroup color="cta" value={alignment} exclusive onChange={handleChange} aria-label="Platform" {...rest}>
			{toggleItems.map((_, key) => (
				<ToggleButton value={_.name} key={key}>
					{_.label}
				</ToggleButton>
			))}
		</ToggleButtonGroup>
	);
};

export default function NewUserDialog({open, handleClose}) {
	const [visible, setVisible] = useState(false);
	const [errorMessage, setErrorMessage] = useState('');
	const [createUser, {isSuccess, isError, error, isLoading}] = useCreateNewUserMutation();
	const {enqueueSnackbar} = useSnackbar();

	const defaultValues = {
		first_name: '',
		last_name: '',
		email: '',
		password: '',
		freeAccess: true,
		planName: '',
	};
	// form handling
	const schema = yup.object().shape({
		first_name: yup
			.string()
			.min(3, 'First name can not be less then 3 charecters')
			.max(15, 'First name can not be greater then 15 charecters')
			.required('Please enter your first name'),
		last_name: yup.string().min(3, 'Last name can not be less then 3 charecters').max(15, 'Last name can not be greater then 15 charecters'),
		email: yup.string().email('Please enter a valid email').required('Please enter your email'),
		password: yup
			.string()
			.min(4, 'Minimum 4 symbols')
			.required('Password is required')
			.matches(
				/(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*\W)/,
				'Must Contain One Uppercase, One Lowercase, One Number and One Special Case Character',
			),
	});

	const {control, formState, handleSubmit, reset, setValue} = useForm({
		defaultValues: defaultValues,
		mode: 'onChange',
		resolver: yupResolver(schema),
	});

	const {errors} = formState;

	const onSubmit = (data) => {
		setErrorMessage('');
		createUser(data);
	};

	// life cycles
	useEffect(() => {
		if (isSuccess) {
			enqueueSnackbar('New user is created successfully', {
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

	const handleSelectPlan = (newPlan) => {
		// setValue('freeAccess', !!newPlan);
		setValue('planName', newPlan);
	};

	return (
		<Dialog open={open} onClose={closeDialog} fullWidth maxWidth="sm">
			<DialogTitle>Create new user</DialogTitle>
			<DialogContent>
				<form id="new-user-dialog" onSubmit={handleSubmit(onSubmit)}>
					<HookTextFieldBold name="first_name" label="First name" control={control} errors={errors} formState={formState} />
					<HookTextFieldBold name="last_name" label="Last name" control={control} errors={errors} formState={formState} />
					<HookTextFieldBold name="email" label="Email" control={control} errors={errors} formState={formState} />
					<HookTextFieldBold
						name="password"
						label="Password"
						control={control}
						errors={errors}
						formState={formState}
						type={visible ? 'text' : 'password'}
						EndAdornment={<PasswordEyeButton visible={visible} onChange={setVisible} />}
					/>
					<Divider className="mt-10 mb-10" />
					{/* <HookCheckbox
            name="freeAccess"
            label="Free access"
            control={control}
            errors={errors}
            className="py-8 px-0"
          /> */}
					<Stack spacing={2} alignItems="center">
						<ColorToggleButton toggleItems={availablePlans} changeHandler={handleSelectPlan} />
					</Stack>
				</form>
				<Typography className="text-red-500 text-12">{errorMessage}</Typography>
			</DialogContent>
			<DialogActions>
				<Button onClick={closeDialog}>Cancel</Button>
				<Button type="submit" form="new-user-dialog" variant="contained" color="cta" disabled={isLoading}>
					Create
				</Button>
			</DialogActions>
		</Dialog>
	);
}
