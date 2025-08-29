import React, {useEffect, useState} from 'react';
import {Link} from 'react-router-dom';
import * as yup from 'yup';
import {Box, Stack, Typography, Paper, Divider, Button} from '@mui/material';
import TeamMemberSlots from './TeamMemberSlots';
import {useSnackbar} from 'notistack';
import {useSelector} from 'react-redux';
import {selectUserProps} from 'app/store/userSlice';
import {ArrowBackIcon} from 'app/shared-components/svgs';
import {useGetTeamSlotPricingInfoQuery, useIncreaseSlotsMutation, useSendBulkInvitationsMutation} from '../api';

export default function TeamSlotPage() {
	const {data} = useGetTeamSlotPricingInfoQuery();
	const {subModelDuration} = useSelector(selectUserProps);

	const [isValid, setIsValid] = useState(false);
	const [loading, setLoading] = useState(false);
	const [slots, setSlots] = useState([
		{
			email: '',
			error: '',
		},
	]);
	const [totalPrice, setTotalPrice] = useState(0);

	const [increaseSlots, {isSuccess: incIsSuccess, isError: incIsError, error: incError}] = useIncreaseSlotsMutation();
	const [sendBulkInvitations, {isSuccess, isError, error}] = useSendBulkInvitationsMutation();

	const {enqueueSnackbar} = useSnackbar();

	const handleChange = (key) => (event) => {
		slots[key].email = event.target.value;

		if (event.target.value === '') {
			slots[key].error = 'Email is required';
			setSlots([...slots]);
			return;
		}

		let schema = yup.string().email();
		let isValid = schema.isValidSync(event.target.value);

		if (!isValid) {
			slots[key].error = 'Email is invalid';
			setSlots([...slots]);
			return;
		}

		const duplicatedEmailIndex = slots.findIndex((slot, index) => index !== key && slot.email === event.target.value);

		if (duplicatedEmailIndex !== -1) {
			slots[key].error = 'Duplicated Email';
			setSlots([...slots]);
			return;
		}

		slots[key].error = '';
		setSlots([...slots]);
	};

	const removeSlot = (key) => () => {
		slots.splice(key, 1);
		setSlots([...slots]);
	};

	const addSlot = () => {
		setSlots([
			...slots,
			{
				email: '',
				error: '',
			},
		]);
	};

	const handlePayAndInvite = () => {
		setLoading(true);
		increaseSlots(slots.length);
	};

	useEffect(() => {
		const readySlots = slots.filter((slot) => !slot.error && slot.email);
		if (readySlots.length === slots.length && slots.length) {
			setIsValid(true);
		} else {
			setIsValid(false);
		}
	}, [slots]);

	useEffect(() => {
		if (data) {
			if (subModelDuration === 'month') {
				setTotalPrice(data.price * slots.length);
			} else {
				setTotalPrice(data.price * slots.length * 12);
			}
		}
	}, [data, slots]);

	useEffect(() => {
		setLoading(false);
		if (isSuccess) {
			enqueueSnackbar('Sent invitations successfully', {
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

	useEffect(() => {
		if (incIsSuccess) {
			sendBulkInvitations(slots.map((slot) => slot.email));
			enqueueSnackbar('Increased slots successfully', {
				variant: 'success',
			});
		}
		if (incIsError) {
			setLoading(false);
			error?.data &&
				enqueueSnackbar(error?.data?.message, {
					variant: 'error',
				});
		}
	}, [incIsSuccess, incIsError]);

	return (
		<Box className="py-32 w-full flex justify-center cursor-pointer flex-wrap items-start overflow-auto" style={{maxHeight: '75vh'}}>
			<Box className="w-full md:w-10/12 mb-32">
				<Button color="secondary" variant="outlined" startIcon={<ArrowBackIcon />} LinkComponent={Link} to="/subscription" className="px-16">
					Return
				</Button>
			</Box>
			<Box className="w-full px-4 md:w-5/12">
				<TeamMemberSlots slots={slots} handleChange={handleChange} removeSlot={removeSlot} addSlot={addSlot} />
			</Box>
			<Box className="w-full px-4 md:w-5/12">
				<Paper className="rounded-8 shadow-0 border-1">
					<Stack direction="row" justifyContent="space-between" className="p-16">
						<Typography>Team slot * {slots.length}</Typography>
						<Typography>${totalPrice}</Typography>
					</Stack>
					<Divider />
					<Stack direction="row" justifyContent="space-between" className="p-16">
						<Typography className="text-16 font-bold">Total</Typography>
						<Typography className="text-16 font-bold">
							${totalPrice}/{subModelDuration === 'month' ? 'month' : 'annual'}
						</Typography>
					</Stack>
					<Stack className="p-16">
						<Button
							disabled={!isValid || loading}
							color="cta"
							variant="contained"
							className="py-24 text-16 font-bold"
							onClick={handlePayAndInvite}
						>
							Pay and invite
						</Button>
					</Stack>
				</Paper>
			</Box>
		</Box>
	);
}
