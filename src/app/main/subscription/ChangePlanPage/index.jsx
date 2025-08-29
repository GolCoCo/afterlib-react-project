import React, {useEffect, useState} from 'react';
import {Link, useParams} from 'react-router-dom';
import {useSelector} from 'react-redux';
import {useSnackbar} from 'notistack';
import {Box, Stack, Typography, Paper, Divider, Button, Input, Switch, IconButton} from '@mui/material';
import {ArrowBackIcon, CloseIcon} from 'app/shared-components/svgs';
import {selectUserProps} from 'app/store/userSlice';
import packageData from 'app/shared-components/static/packageData';
import {useChangeSubPlanMutation} from '../api';
import JwtService from 'app/auth/services/jwtService';

export default function ChangePlanPage() {
	const [loading, setLoading] = useState(false);
	const [promoCode, setPromoCode] = useState('');
	const [isPromo, setIsPromo] = useState(false);
	const {subModel, subModelDuration} = useSelector(selectUserProps);
	const {intervalId, packageId} = useParams();
	const [changeSubPlan, {data, isSuccess, isError, error}] = useChangeSubPlanMutation();

	const {enqueueSnackbar} = useSnackbar();

	const planPackage = packageData[Number(intervalId)].packages.find((pkg) => pkg.id === Number(packageId));
	const userPkgIntervalId = subModelDuration === 'year' ? 1 : subModelDuration === 'month' ? 0 : undefined;

	const userPlanPackage = userPkgIntervalId == undefined ? null : packageData[userPkgIntervalId].packages.find((pkg) => pkg.id === subModel);

	const label =
		planPackage.id > subModel ? 'Upgrade' : planPackage.id < subModel ? 'Downgrade' : userPkgIntervalId ? 'Downgrade' : 'Upgrade';

	const handleClick = () => {
		setLoading(true);
		changeSubPlan({
			actionType: label.toLowerCase(),
			paymentInterval: Number(intervalId),
			packageNr: Number(packageId),
			promoCode: isPromo ? promoCode : '',
		});
	};

	const handleChange = (event) => {
		setPromoCode(event.target.value);
	};

	const handleChangeToggle = () => {
		if (isPromo) {
			setPromoCode('');
		}
		setIsPromo((prev) => !prev);
	};

	useEffect(() => {
		setLoading(false);

		if (isSuccess) {
			enqueueSnackbar('Success', {
				variant: 'success',
			});
			JwtService.emit('onAutoLogin');
		}
		if (isError) {
			error?.data &&
				enqueueSnackbar(error?.data?.message, {
					variant: 'error',
				});
		}
	}, [isSuccess, isError]);

	if (userPlanPackage == null) {
		return <Box className="flex flex-wrap items-start justify-center w-full py-32 cursor-pointer" style={{maxHeight: '75vh'}}></Box>;
	}
	return (
		<Box className="flex flex-wrap items-start justify-center w-full py-32 cursor-pointer" style={{maxHeight: '75vh'}}>
			<Box className="w-full mb-32 md:w-10/12">
				<Button
					color="secondary"
					variant="outlined"
					startIcon={<ArrowBackIcon />}
					LinkComponent={Link}
					to="/subscription-packages"
					className="px-16"
				>
					Return
				</Button>
			</Box>
			<Box className="w-full px-4 md:w-5/12">
				<Typography color="text.secondary" className="font-bold text-32 mb-14">
					{`${label} to ${planPackage.name}`}
				</Typography>
				<Typography className="font-bold capitalize text-16">Current Plan</Typography>
				<Typography className="mb-16">
					{`${subModelDuration === 'month' ? 'Monthly - ' : 'Annually - '}${userPlanPackage.currency}${userPlanPackage.price} (${
						userPlanPackage.name
					})`}
				</Typography>
				<Typography className="font-bold capitalize text-16">Future Plan</Typography>
				<Typography>
					{`${Number(intervalId) === 0 ? 'Monthly - ' : 'Annually - '}${planPackage.currency}${planPackage.price} (${planPackage.name})`}
				</Typography>
			</Box>
			<Box className="w-full px-4 md:w-5/12">
				<Paper className="rounded-8 shadow-0 border-1">
					<Stack direction="row" justifyContent="space-between" className="p-16">
						<Typography>{planPackage.name} plan</Typography>
						<Typography>
							{planPackage.currency}
							{planPackage.price}
						</Typography>
					</Stack>
					<Divider />
					<Stack direction="row" justifyContent="space-between" className="p-16">
						<Typography className="font-bold capitalize text-16">Total</Typography>
						<Typography className="font-bold text-16">
							{planPackage.currency}
							{planPackage.price}/{subModelDuration === 'month' ? 'month' : 'annual'}
						</Typography>
					</Stack>

					{label === 'Upgrade' && (
						<Stack direction="row" justifyContent="space-between" className="flex items-center justify-between p-16">
							<Typography className="font-bold capitalize text-16">Promotion Code</Typography>
							{isPromo ? (
								<Input
									autoFocus
									value={promoCode}
									onChange={handleChange}
									inputProps={{style: {textAlign: 'center'}}}
									onBlur={() => {
										if (promoCode === '') setIsPromo(false);
									}}
									size="small"
									endAdornment={
										<IconButton
											onClick={() => {
												setPromoCode('');
												setIsPromo(false);
											}}
										>
											<CloseIcon />
										</IconButton>
									}
								/>
							) : (
								<Button onClick={handleChangeToggle} variant="outlined" sx={{margin: '4px'}}>
									Add
								</Button>
							)}
						</Stack>
					)}
					<Stack className="p-16">
						<Button disabled={loading} color="cta" variant="contained" className="py-24 font-bold text-16" onClick={handleClick}>
							Pay and {label}
						</Button>

						{label === 'Upgrade' ? (
							<Typography color="text.secondary" className="text-center">
								After proceeding the payment you will be upgraded instantly
							</Typography>
						) : (
							<Typography color="error" className="text-center">
								Plan downgrade will be scheduled whenever current plan's payment should be proceeded
							</Typography>
						)}
					</Stack>
				</Paper>
			</Box>
		</Box>
	);
}
