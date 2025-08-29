import React from 'react';
import {Link} from 'react-router-dom';
import {Box, Typography, Button} from '@mui/material';

export default function PlanHeader({
	planPackage,
	isCurrent = false,
	subModel,
	subModelDuration,
	userPkgIntervalId,
	intervalId,
	handleFastSpringPkg,
	getSession,
	loading,
}) {
	const label = isCurrent
		? 'Current plan'
		: subModel === 0
		? planPackage.id === 4
		? 'Subscribe Pro Plan'
		: 'Select'
		: planPackage.id > subModel
		? 'Upgrade'
		: planPackage.id < subModel
		? 'Downgrade'
		: userPkgIntervalId
		? 'Downgrade'
		: 'Upgrade';

	const isFirstSubscription = subModel === 0 && userPkgIntervalId === undefined;

	const handleSubscribe = () => {
		handleFastSpringPkg(planPackage);
		getSession();
	};

	return (
		<Box className="w-full flex flex-col justify-center items-center mb-24">
			<Typography color="text.secondary" className="text-24 font-bold capitalize">
				{planPackage.name}
			</Typography>
			<Typography className='mb-[12px]'>{`${planPackage.currency}${planPackage.price}${
				intervalId === 0 ? '/m' : ` (${planPackage.currency}${(parseFloat(planPackage.price) / 12).toFixed(2)}/m)`
			}`}</Typography>
			{isFirstSubscription ? (
				<Button
					disabled={loading}
					variant={isCurrent ? 'outlined' : 'contained'}
					color={isCurrent ? 'secondary' : 'cta'}
					className={`font-bold rounded-lg ${ planPackage.id === 4 ? '' : 'bg-black text-white hover:text-black px-[38px]'} hover:rounded-lg`}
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
							: `/subscription/change-plan/${intervalId}/${planPackage.id}`
					}
					className={`font-bold rounded-lg ${ planPackage.id === 4 ? '' : 'bg-black text-white hover:text-black px-[38px]'} hover:rounded-lg`}
				>
					{label}
				</Button>
			)}
		</Box>
	);
}
