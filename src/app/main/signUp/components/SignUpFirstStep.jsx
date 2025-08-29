import React, {useState, useEffect} from 'react';
import {Box, Typography, styled} from '@mui/material';
import packageData from '../../../shared-components/static/packageData';
import PackageCard from './PackageCard';
import {CustomCheckbox} from 'app/shared-components/CustomCheckbox';
import {showTidio} from 'app/utils/index';
import StyledLinkTypography from 'app/shared-components/StyledLinkTypography';

const StyledBox = styled(Box)(({theme}) => ({
	'& .decrease-val': {
		background: '#28B568',
		borderRadius: 4,
		color: theme.palette.text.secondary,
	},
}));

const GridStyledBox = styled(Box)(({theme}) => ({
	display: 'flex',
	flexWrap: 'wrap',
	justifyContent: 'center',
	'& .MuiPaper-outlined': {
		width: 270,
		margin: 10,
		textAlign: 'left',
		'@media (max-width: 1280px)': {
			width: 250,
			margin: 5,
		},
		'& .relative': {
			'@media (max-width: 1280px)': {
				padding: 15,
			},
		},
	},
}));

function SignUpFirstStep({handleSelectPlan}) {
	const [packageInterval, setPackageInterval] = useState(0);

	useEffect(() => {
		showTidio();
	}, []);

	const handleToggleInterval = (event) => {
		if (event.target.checked) {
			setPackageInterval(1);
		} else {
			setPackageInterval(0);
		}
	};
	return (
		<Box className="flex flex-col relative md:top-[20%] top-[5%]">
			<Box className="flex flex-col flex-wrap items-center justify-center w-full md:flex-row">
				<Box className="w-full text-center">
					<StyledLinkTypography>Step 1 / 3</StyledLinkTypography>
					<Typography className="text-32 font-bold text-black">Take a plan that match your needs</Typography>
					<StyledBox className="flex items-center justify-center mb-24">
						<Typography color="text.secondary" className="capitalize text-16">
							Monthly
						</Typography>
						<CustomCheckbox onChange={handleToggleInterval} checked={packageInterval ? true : false} />
						<Typography color="text.secondary" className="capitalize text-16">
							Annually
						</Typography>
						<Typography className="px-4 ml-10 text-12 decrease-val">-25%</Typography>
					</StyledBox>
				</Box>
				<GridStyledBox className="md:justify-between">
					{packageData[packageInterval].packages
						.filter((pkg) => pkg.isVisible)
						.map((pkg, key) => (
							<PackageCard key={key} packagePrice={pkg} packageInterval={packageInterval} handleSelectPlan={handleSelectPlan} />
						))}
				</GridStyledBox>
			</Box>
		</Box>
	);
}

export default SignUpFirstStep;
