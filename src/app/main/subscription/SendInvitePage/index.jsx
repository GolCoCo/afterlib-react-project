import React, {useState, useEffect} from 'react';
import {Link} from 'react-router-dom';
import {useForm} from 'react-hook-form';
import {yupResolver} from '@hookform/resolvers/yup';
import {useSnackbar} from 'notistack';
import * as yup from 'yup';
import {Box, Stack, Typography, Button, Input, styled} from '@mui/material';
import {ArrowBackIcon} from 'app/shared-components/svgs';
import HookTextFieldBold from 'app/shared-components/HookFormComponents/HookTextFieldBold';
import {useSendInvitationMutation} from '../api';

const EmailInputBox = styled(Input)(({theme}) => ({
	minHeight: 32,
	width: '100%',
	border: `1px solid ${theme.palette.divider}`,
	borderRadius: '4px',
	padding: 8,
	fontSize: 14,
	color: theme.palette.text.primary,
	lineHeight: 16,
	fontWeight: 400,
	backgroundColor: theme.palette.background.bg_0,
	'& .MuiInputBase-input': {
		paddingLeft: 10,
	},
	'& ::placeholder': {
		color: theme.palette.text.primary_30,
	},
}));

const schema = yup.object().shape({
	email: yup.string().required('Email is required').min(3, 'Minimum 3 symbols').email('Wrong email format').max(50, 'Maximum 50 symbols'),
});

const defaultValues = {
	email: '',
};

export default function SendInvitePage() {
	const [loading, setLoading] = useState(false);
	const [sendInvitation, {data, isSuccess, isError, error}] = useSendInvitationMutation();

	const {control, formState, handleSubmit, setError, setValue} = useForm({
		mode: 'onChange',
		defaultValues,
		resolver: yupResolver(schema),
	});

	const {isValid, dirtyFields, errors} = formState;

	const {enqueueSnackbar} = useSnackbar();

	const onSubmit = ({email}) => {
		setLoading(true);
		sendInvitation(email);
	};

	useEffect(() => {
		setLoading(false);
		if (isSuccess) {
			data?.message &&
				enqueueSnackbar(data?.message, {
					variant: 'success',
				});
		}
		if (isError) {
			error?.data &&
				enqueueSnackbar(error?.data?.message, {
					variant: 'error',
				});
		}
	}, [isSuccess, isError]);

	return (
		<Box className="py-32 w-full flex justify-center items-center cursor-pointer" style={{height: '75vh'}}>
			<form onSubmit={handleSubmit(onSubmit)} className="w-full px-4 md:w-4/12">
				<Box>
					<Typography color="text.secondary" className="text-32 font-bold mb-32 text-center">
						Send invite to the team
					</Typography>
					<Typography color="text.secondary" className="text-14 font-bold leading-6 mb-4">
						Team member email
					</Typography>
					{/* <EmailInputBox
            placeholder="Enter email"
            disableUnderline
            className="mb-32"
          /> */}
					<HookTextFieldBold name="email" type="email" label="" placeholder="Enter email" autoFocus={true} control={control} errors={errors} />
					<Stack direction="row" justifyContent="space-between" marginTop="8px" alignItems="center">
						<Button color="secondary" variant="outlined" startIcon={<ArrowBackIcon />} LinkComponent={Link} to="/subscription" className="px-16">
							Return
						</Button>
						<Button disabled={!isValid || loading} color="cta" variant="contained" className="px-36" type="submit">
							Send invite
						</Button>
					</Stack>
				</Box>
			</form>
		</Box>
	);
}
