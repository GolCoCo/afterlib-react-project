import React, {useMemo, useState} from 'react';
import {useSelector} from 'react-redux';
import {Box, Typography} from '@mui/material';
import ReactTable, {HeaderIconCell, ReactTableSkelton} from 'app/shared-components/ReactTable';
import {selectUser, selectUserProps} from 'app/store/userSlice';
import IntervalSwitch from './IntervalSwitch';
import packageData from '../../../../shared-components/static/packageData';
import PlanHeader from './PlanHeader';
import {ServiceAvailSmallIcon, ServiceUnavailSmallIcon} from 'app/shared-components/svgs';

export default function FeatureTable({handleFastSpringPkg, packageInterval: intervalId, getSession, loading, handleToggleInterval}) {
	const user = useSelector(selectUserProps);
	const {subModel, subModelDuration} = user;

	const userPkgIntervalId = subModelDuration === 'year' ? 1 : subModelDuration === 'month' ? 0 : undefined;

	const columns = useMemo(
		() => [
			{
				Header: (header) => <IntervalSwitch intervalId={intervalId} handleToggleInterval={handleToggleInterval} />,
				className: '',
				accessor: 'interval',
			},
			...packageData[intervalId].packages
				.filter((pkg) => pkg.isVisible)
				.map((pkg) => ({
					Header: (header) => (
						<PlanHeader
							planPackage={pkg}
							isCurrent={pkg.id === subModel && intervalId === userPkgIntervalId}
							subModel={subModel}
							subModelDuration={subModelDuration}
							userPkgIntervalId={userPkgIntervalId}
							intervalId={intervalId}
							handleFastSpringPkg={handleFastSpringPkg}
							getSession={getSession}
							loading={loading}
						/>
					),
					className: '',
					accessor: pkg.name,
				})),
		],
		[intervalId, packageData, userPkgIntervalId, subModel],
	);

	const data = [
		{
			interval: 'Full Library Access',
			Intro: (
				<Box className="flex justify-center">
					<ServiceAvailSmallIcon  width="24px" height="24px" />
				</Box>
			),
			Starter: (
				<Box className="flex justify-center">
					<ServiceAvailSmallIcon  width="24px" height="24px" />
				</Box>
			),
			Basic: (
				<Box className="flex justify-center">
					<ServiceAvailSmallIcon width="24px" height="24px" />
				</Box>
			),
			Pro: (
				<Box className="flex justify-center">
					<ServiceAvailSmallIcon width="24px" height="24px" />
				</Box>
			),
			Team: (
				<Box className="flex justify-center">
					<ServiceAvailSmallIcon width="24px" height="24px" />
				</Box>
			),
			Diamond: (
				<Box className="flex justify-center">
					<ServiceAvailSmallIcon width="24px" height="24px" />
				</Box>
			),
		},
		{
			interval: 'Unique ads/pages',
			Intro: <Typography className="text-center">1000</Typography>,
			Starter: <Typography className="text-center">1 000</Typography>,
			Basic: <Typography className="text-center">10 000</Typography>,
			Pro: <Typography className="text-center">100 000</Typography>,
			Team: <Typography className="text-center">200 000</Typography>,
			Diamond: <Typography className="text-center">Unlimited</Typography>,
		},
		{
			interval: 'Filters',
			Intro: <Typography className="text-center">Basic</Typography>,
			Starter: <Typography className="text-center">Basic</Typography>,
			Basic: <Typography className="text-center">Basic</Typography>,
			Pro: <Typography className="text-center">Advanced</Typography>,
			Team: <Typography className="text-center">Advanced</Typography>,
			Diamond: <Typography className="text-center">Advanced</Typography>,
		},
		// {
		// 	interval: 'Favourite ads for extension',
		// 	Intro: '',
		// 	Starter: <Typography className="text-center">50</Typography>,
		// 	Basic: <Typography className="text-center">Unlimited</Typography>,
		// 	Pro: <Typography className="text-center">Unlimited</Typography>,
		// 	Team: <Typography className="text-center">Unlimited</Typography>,
		// 	Diamond: <Typography className="text-center">Unlimited</Typography>,
		// },
		{
			interval: 'Team members',
			Intro: '',
			Starter: (
				<Box className="flex justify-center">
					<ServiceUnavailSmallIcon width="24px" height="24px" />
				</Box>
			),
			Basic: <Typography className="text-center">Team Space for $39 a month</Typography>,
			Pro: <Typography className="text-center">Free 1 member</Typography>,
			Team: <Typography className="text-center">Free 3 members</Typography>,
			Diamond: <Typography className="text-center">4 members</Typography>,
		},
		{
			interval: 'Priority support',
			Intro: '',
			Starter: (
				<Box className="flex justify-center">
					<ServiceUnavailSmallIcon width="24px" height="24px" />
				</Box>
			),
			Basic: (
				<Box className="flex justify-center">
					<ServiceUnavailSmallIcon width="24px" height="24px" />
				</Box>
			),
			Pro: (
				<Box className="flex justify-center">
					<ServiceUnavailSmallIcon width="24px" height="24px" />
				</Box>
			),
			Team: (
				<Box className="flex justify-center">
					<ServiceAvailSmallIcon  width="24px" height="24px" />
				</Box>
			),
			Diamond: (
				<Box className="flex justify-center">
					<ServiceAvailSmallIcon  width="24px" height="24px" />
				</Box>
			),
		},
	];

	return (
		<Box className="mt-64 overflow-auto">
			<Typography color="text.secondary" className="text-32 leading-6 font-bold mb-32 text-center">
				Compare all features
			</Typography>
			<ReactTable columns={columns} data={data} disableSorting bordered type={'features'} />
		</Box>
	);
}
