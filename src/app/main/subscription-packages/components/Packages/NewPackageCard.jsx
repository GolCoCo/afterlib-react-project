import React, {useState, useEffect} from 'react';
import {Link} from 'react-router-dom';
import {Box, Button, Divider, Paper, Typography, styled} from '@mui/material';
import {GrayQuestionIcon, GrayTickSuccessIcon, ServiceAvailSmallIcon, ServiceUnavailSmallIcon} from 'app/shared-components/svgs';
import StyledTooltip from 'app/shared-components/StyledTooltip';

const PopularTag = styled(Box)(({theme}) => ({
	background: theme.palette.cta.main,
	color: theme.palette.text.secondary,
	fontSize: 12,
	fontWeight: 500,
	padding: 4,
	position: 'absolute',
	top: 0,
	left: '50%',
	borderRadius: '6px',
	transform: 'translate(-50%, -50%)',
}));

export default function NewPackageCard({
	packagePrice,
	isCurrent,
	packageInterval,
	subModel,
	subModelDuration,
	userPkgIntervalId,
	handlePkg,
	getSession,
	loading,
	subCurrentPeriodEnd,
	subCurrentPeriodStart,
}) {
	const [proratedAmount, setProratedAmount] = useState(0);
	const label = isCurrent
		? 'Current plan'
		: packagePrice.id > subModel
		? `Select ${packagePrice.name} Plan`
		: packagePrice.id < subModel
		? `Downgrade to ${packagePrice.name}`
		: userPkgIntervalId
		? `Downgrade to ${packagePrice.name}`
		: `Select ${packagePrice.name} Plan`;

	const isDowngrade = isCurrent ? false : packagePrice.id < subModel ? true : false;
	const isFirstSubscription = subModel === 0 && userPkgIntervalId === undefined;
	const handleSubscribe = () => {
		handlePkg(packagePrice, packageInterval);
		getSession();
	};
	useEffect(() => {
		if (subCurrentPeriodEnd && subCurrentPeriodStart) {
			let currentPrice = 0;
			if (subModel == 2) currentPrice = 9;
			if (subModel == 3) currentPrice = 89;
			if (subModel == 4) currentPrice = 119;
			if (subModel == 5) currentPrice = 299;
			if (subModel == 6) currentPrice = 499;
			if (subModel == 2.1) currentPrice = 50;
			if (subModelDuration == 1) {
				if (subModel == 2) currentPrice = 81;
				if (subModel == 3) currentPrice = 801;
				if (subModel == 4) currentPrice = 1071;
				if (subModel == 5) currentPrice = 2691;
				if (subModel == 6) currentPrice = 4941;
				if (subModel == 2.1) currentPrice = 441;
			}
			const now = new Date();
			const remainingDays = Math.ceil((subCurrentPeriodEnd - Math.ceil(now.getTime() / 1000)) / (3600 * 24));
			const remainingCost = (currentPrice / 30) * remainingDays;
			const selectedPlanCost = packagePrice.price;
			const proratedValue = selectedPlanCost - remainingCost;
			setProratedAmount(proratedValue);
		}
	}, []);
	return (
		<Paper variant="outlined" className="md:!mx-0 md:!w-[23%] md:!min-w-[200px]">
			<Box className="p-12 relative">
				<Box className="flex items-end">
					{packagePrice.id === 4 ? <PopularTag>Popular</PopularTag> : <></>}
					<Typography color="text.secondary" className="text-18 font-bold capitalize">
						{packagePrice.name}
					</Typography>
					<Typography color="text.secondary" className="text-18 font-bold ml-10">
						{`${packagePrice.currency}${packagePrice.price}/${packageInterval === 1 ? 'y' : 'm'}`}
					</Typography>
				</Box>
				{!isCurrent & !isFirstSubscription & !isDowngrade ? (
					<Box>
						<Typography color="text.secondary" className="text-14 font-bold">
							You're going to pay now: ${Math.abs(proratedAmount).toFixed(2).padEnd(4, '0')}
						</Typography>
					</Box>
				) : (
					<></>
				)}
			</Box>
			<Divider />
			<Box className="p-12">
				{packagePrice.services.filter((service) => !service.tableOnly).map((service, key) => (
					<Box className={`flex items-center space-x-10 ${ key == 0 ? '' : 'mt-8'}`} key={key}>
						{
							service.isAvailable ? 
							<ServiceAvailSmallIcon />
							:
							<ServiceUnavailSmallIcon />
						}
						<Typography color="text.secondary" className={'font-medium text-14'}>
							{service.service}
						</Typography>
						{service.question && (
							<StyledTooltip
								title={
									<Box>
										{service.detail.length === 1 && <Typography>{service.detail[0]}</Typography>}
										{service.detail.length > 1 && (
											<>
												<Typography>{service.service}:</Typography>
												{service.detail.map((detail, idx) => {
													return (
														<Box key={idx}>
															<Typography sx={{display: 'inline-block'}}>
																<div
																	style={{
																		width: 4,
																		height: 4,
																		background: '#12121F',
																		borderRadius: 2,
																		float: 'left',
																		marginTop: 8,
																		marginRight: 5,
																	}}
																/>{' '}
																{detail}
															</Typography>
														</Box>
													);
												})}
											</>
										)}
									</Box>
								}
								arrow
								placement="bottom"
							>
								<div>
									<GrayQuestionIcon className="m-4" />
								</div>
							</StyledTooltip>
						)}
					</Box>
				))}
			</Box>
			<Divider />
			<Box className="p-12">
				{isFirstSubscription ? (
					<Button
						disabled={loading}
						variant={isCurrent ? 'outlined' : 'contained'}
						color={  isCurrent ? 'secondary' : 'cta'}
						className={ `w-full py-24 font-bold rounded-xl text-14 ${ packagePrice.id === 4 ? '' : 'bg-black text-white hover:text-black'} hover:rounded-xl` }
						onClick={handleSubscribe}
					>
						{label}
					</Button>
				) : (
					<Button
						variant={isCurrent ? 'outlined' : 'contained'}
						color={isCurrent ? 'secondary' : 'cta'}
						LinkComponent={Link}
						to={
							subModelDuration !== 'year' && subModelDuration !== 'month'
								? '#'
								: isCurrent
								? '/subscription-packages'
								: `/subscription/change-plan/${packageInterval}/${packagePrice.id}`
						}
						className={`w-full py-24 font-bold rounded-xl text-14 ${ packagePrice.id === 4 ? '' : 'bg-black text-white hover:text-black'} hover:rounded-xl`}
					>
						{label}
					</Button>
				)}
			</Box>
		</Paper>
	);
}
