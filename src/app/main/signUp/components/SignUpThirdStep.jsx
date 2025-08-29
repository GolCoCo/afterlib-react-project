import React, {useState, useEffect} from 'react';
import {Box, Typography, styled, Divider, Button} from '@mui/material';
import {GrayQuestionIcon, GrayTickSuccessIcon} from 'app/shared-components/svgs';
import StyledTooltip from 'app/shared-components/StyledTooltip';
import {AuthSpinner} from 'app/shared-components/svgs';

const StyledCardBox = styled(Box)(() => ({
	background: 'white',
	padding: '16px',
	borderRadius: '10px',
}));

function SignUpThirdStep({selectedPlan, handleConfirm, loading}) {
	const [isLoading, setIsLoading] = useState(false);
	const handleConfirmClick = () => {
		handleConfirm();
	};
	useEffect(() => {
		setIsLoading(loading);
	}, [loading]);
	return (
		<Box className="flex flex-col justify-center items-center md:mt-[100px] mt-32">
			<Typography color="text.primary">Step 3 / 3</Typography>
			<Typography className="text-32 text-bold">Confirm your plan</Typography>
			<StyledCardBox className="mt-32 md:w-[420px] w-[90%] m-auto">
				<Typography color="text.primary" className="mb-5">
					Features you'll get
				</Typography>
				{selectedPlan.services.map(
					(service, key) =>
						service.isAvailable && (
							<Box className={`flex items-center space-x-10`} key={key}>
								<GrayTickSuccessIcon className="mb-4" />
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
						),
				)}
			</StyledCardBox>
			<StyledCardBox className="mt-24 md:w-[420px] w-[90%] m-auto">
				<Box className="flex justify-between p-10">
					<Typography className="font-normal">{selectedPlan.name} plan</Typography>
					<Typography className="font-normal">
						{selectedPlan.currency}
						{selectedPlan.price}
					</Typography>
				</Box>
				<Divider></Divider>
				<Box className="flex justify-between p-10">
					<Typography className="font-normal">Total</Typography>
					<Typography className="font-bold">
						{selectedPlan.currency}
						{selectedPlan.price}/{selectedPlan.intervalUnit}
					</Typography>
				</Box>
			</StyledCardBox>
			<Button variant="contained" color="cta" className="!p-24 text-14 font-bold m-auto mt-32 w-[90%] md:w-full" onClick={handleConfirmClick}>
				{isLoading ? (
					<Box>
						<AuthSpinner />
					</Box>
				) : (
					'Proceed payment and start'
				)}
			</Button>
		</Box>
	);
}

export default SignUpThirdStep;
