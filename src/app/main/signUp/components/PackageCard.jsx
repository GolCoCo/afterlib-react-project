import React from 'react';
import {Link} from 'react-router-dom';
import {Box, Button, Divider, Paper, Typography, styled} from '@mui/material';
import {GrayQuestionIcon, GrayTickSuccessIcon} from 'app/shared-components/svgs';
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

export default function PackageCard({packagePrice, packageInterval, handleSelectPlan}) {
	const label = 'Select plan';
	const selectPlan = () => {
		handleSelectPlan(packagePrice.id, packageInterval);
	};
	return (
		<Paper variant="outlined" className="md:!mx-0 md:!w-[19%] md:!min-w-[250px]">
			<Box className="p-24 relative">
				<Box className="flex items-end">
					{packagePrice.id === 4 ? <PopularTag>Popular</PopularTag> : <></>}
					<Typography color="text.secondary" className="text-28 font-bold capitalize">
						{packagePrice.name}
					</Typography>
					<Typography color="text.secondary" className="text-18 font-extrabold mb-4 ml-10">
						{`${packagePrice.currency}${packagePrice.price}/${packageInterval === 1 ? 'y' : 'm'}`}
					</Typography>
				</Box>

				<Box>
					<Typography className="mb-14" sx={{height: 42}}>
						{packagePrice.description}
					</Typography>

					<Button variant="contained" color="cta" onClick={selectPlan} className="w-full py-24 font-bold">
						{label}
					</Button>
				</Box>
			</Box>
			<Divider />
			<Box className="p-24">
				{packagePrice.services.map((service, key) => (
					<Box className={`flex items-center space-x-10 ${service.isAvailable ? '' : 'invisible'}`} key={key}>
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
				))}
			</Box>
		</Paper>
	);
}
