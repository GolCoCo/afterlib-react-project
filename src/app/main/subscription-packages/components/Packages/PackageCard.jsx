import {Box, Button, Divider, Paper, Typography, styled} from '@mui/material';
import {HeartIcon, TickSuccessIcon, UncheckTickIcon} from 'app/shared-components/svgs';
import React from 'react';

const StyledPaper = styled(Paper)(({theme, active}) => ({
	position: 'relative',
	border: `3px solid transparent`,
	transition: 'ease all 0.4s',
	height: '400px',
	...(active === 'true' && {
		background: theme.palette.cta.light,
		marginTop: '-13%',
		height: '120%',
	}),
	'&:hover': {
		border: `3px solid ${theme.palette.cta.dark}`,
		transform: `scale(1.03)`,
	},
	[theme.breakpoints.down('md')]: {
		marginTop: '0%',
		height: '100%',
	},
}));

const ActivationTag = styled(Box)(({theme}) => ({
	background: theme.palette.cta.main,
	color: '#fff',
	fontSize: 12,
	fontWeight: 500,
	fontStyle: 'italic',
	padding: 4,
	position: 'absolute',
	top: -3,
	left: '25%',
	borderRadius: '0 0 6px 6px',
}));

export default function PackageCard({active, packagePrice, setPackageNo, isCurrent}) {
	return (
		<StyledPaper active={active} className="w-full rounded-0 pb-16 pt-36 cursor-pointer" onClick={() => setPackageNo(packagePrice.id)}>
			{isCurrent && <ActivationTag>Current Package</ActivationTag>}
			{/* Header */}
			<Box className="flex items-center justify-between px-16">
				<Box className="flex items-center space-x-6">
					<HeartIcon />
					<Typography color="text.secondary" className="text-18 font-bold capitalize">
						{packagePrice.name}
					</Typography>
				</Box>
				{active === 'true' ? <TickSuccessIcon /> : <UncheckTickIcon />}
			</Box>
			{/* Price Lable */}
			<Box className="py-28">
				<Box className="flex items-baseline px-16">
					<Typography color="text.secondary" className="text-44 font-extrabold">
						{`${packagePrice.currency}${packagePrice.intervalPrice}`}
					</Typography>
					<Typography>/today</Typography>
				</Box>
				<Box className="p-16">
					<Typography className="text-12">After {packagePrice.trialDays} days</Typography>
					<Typography color="text.secondar" className="text-16 font-bold">
						{`${packagePrice.currency}${packagePrice.price}`}
					</Typography>
				</Box>
				<Divider />
			</Box>

			<Box className="flex flex-col space-y-8 p-16">
				{packagePrice.services.map((service, key) => (
					<Box className="flex items-center space-x-10 " key={key}>
						{service.isAvailable ? <TickSuccessIcon /> : <UncheckTickIcon />}
						<Typography color="text.secondary" className="font-medium text-14">
							{service.service}
						</Typography>
					</Box>
				))}
			</Box>
		</StyledPaper>
	);
}
