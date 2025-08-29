import React, {useState, useEffect} from 'react';
import {Button, Typography, Box, Paper, styled, Link, Divider} from '@mui/material';
import SignUpFirstStep from './components/SignUpFirstStep';
import SignUpSecondStep from './components/SignUpSecondStep';
import SignUpThirdStep from './components/SignUpThirdStep';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Fade from '@mui/material/Fade';
import packageData from '../../shared-components/static/packageData';
import StyledTooltip from 'app/shared-components/StyledTooltip';
import {GrayQuestionIcon, GrayTickSuccessIcon} from 'app/shared-components/svgs';
import EditIcon from '@mui/icons-material/Edit';
import {useNavigate} from 'react-router-dom';
import jwtService from '../../auth/services/jwtService';
import {useSnackbar} from 'notistack';
import axios from 'axios';

const StyledButton = styled(Button)(() => ({
	background: 'white',
}));

function SignUpPage() {
	const {enqueueSnackbar} = useSnackbar();
	const [showFirstStep, setShowFirstStep] = useState(true);
	const [showSecondStep, setShowSecondStep] = useState(false);
	const [showThirdStep, setShowThirdStep] = useState(false);
	const [selectedPlan, setSelectedPlan] = useState(null);
	const [selectedPlanId, setSelectedPlanId] = useState([]);
	const [anchorEl, setAnchorEl] = useState(null);
	const [userDetail, setUserDetail] = useState(null);
	const [detailLoading, setDetailLoading] = useState(false);
	const [loading, setLoading] = useState(false);
	const open = Boolean(anchorEl);

	const navigate = useNavigate();

	function getCookieItem(cookieName) {
		const name = cookieName + '=';
		const decodedCookie = decodeURIComponent(document.cookie);

		const cookieArray = decodedCookie.split(';');
		for (let i = 0; i < cookieArray.length; i++) {
			let cookie = cookieArray[i];
			while (cookie.charAt(0) === ' ') {
				cookie = cookie.substring(1);
			}
			if (cookie.indexOf(name) === 0) {
				return cookie.substring(name.length, cookie.length);
			}
		}
		return '';
	}

	function deleteCookieItem(name) {
		document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:01 GMT; path=/';
	}

	const handleMenuOpen = (event) => {
		setAnchorEl(event.currentTarget);
	};

	const handleMenuClose = () => {
		setAnchorEl(null);
	};

	const handleSelectPlan = (packagePriceId, packageInterval) => {
		setShowFirstStep(false);
		setShowSecondStep(true);
		setSelectedPlanId([packagePriceId, packageInterval]);
		packageData[packageInterval].packages.map((pkg) => {
			if (pkg.id == packagePriceId) {
				setSelectedPlan(pkg);
			}
		});
	};

	const chooseOtherPlan = () => {
		handleMenuClose();
		setShowSecondStep(false);
		setShowFirstStep(true);
		setSelectedPlan(null);
		setUserDetail(null);
		setShowThirdStep(false);
	};

	const handleDetailSave = async (data) => {
		setDetailLoading(true);
		let requestData = JSON.stringify({
			email: data.email,
		});

		let config = {
			method: 'post',
			maxBodyLength: Infinity,
			url: `${import.meta.env.REACT_APP_API_URL}/user/check_existing_email`,
			headers: {
				'Content-Type': 'application/json',
			},
			data: requestData,
		};

		await axios
			.request(config)
			.then((response) => {
				const referralName = getCookieItem('partner');
				console.log(referralName);
				if (referralName) {
					data.affiliateLink = referralName;
				}
				setUserDetail(data);
				setShowSecondStep(false);
				setShowThirdStep(true);
			})
			.catch((error) => {
				enqueueSnackbar(error?.response.data.message, {variant: 'error'});
				console.log(error.response.data.message);
				setDetailLoading(false);
			});
	};

	const handleConfirm = () => {
		setLoading(true);
		localStorage.setItem('preSubscriptionDetail', JSON.stringify(selectedPlanId));
		jwtService
			.createUser(userDetail)
			.then((responseData) => {
				// No need to do anything, registered user data will be set at app/auth/AuthContext
				deleteCookieItem('partner');
				enqueueSnackbar(responseData.message, {variant: 'success'});
				// const {securityToken, userId, code} = responseData.data;
				// navigate("/confirm-email?param1=" + userId + "&param2=" + securityToken + "&param3=" + code);
				navigate('/confirm-email');
			})
			.catch((error) => {
				enqueueSnackbar(error?.message, {variant: 'error'});
			})
			.finally(() => {
				setLoading(false);
			});
	};
	return (
		<Box className="pt-40 md:flex md:flex-col justify-center items-center">
			<img src="./assets/images/logo/afterlib-logo-black.png" className="mx-[15px] md:m-auto" />
			{(showSecondStep || showThirdStep) && (
				<div className="md:w-[22%] w-[80%] m-auto mt-20">
					<Box
						className="w-full bg-white p-10 rounded cursor-pointer"
						id="fade-button"
						aria-controls={open ? 'fade-menu' : undefined}
						aria-haspopup="true"
						aria-expanded={open ? 'true' : undefined}
						onClick={handleMenuOpen}
					>
						{`${selectedPlan.name} plan  ${selectedPlan.currency}${selectedPlan.price}/${selectedPlan.intervalUnit === 'month' ? 'm' : 'y'}`}
					</Box>
					<Menu
						id="fade-menu"
						MenuListProps={{
							'aria-labelledby': 'fade-button',
						}}
						anchorEl={anchorEl}
						open={open}
						onClose={handleMenuClose}
						TransitionComponent={Fade}
						PaperProps={{
							style: {
								width: anchorEl ? anchorEl.clientWidth : 'auto',
							},
						}}
					>
						<Box className="p-16">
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
						</Box>
						<Divider></Divider>
						<MenuItem onClick={chooseOtherPlan} className="flex justify-between pt-10">
							Choose other plan<EditIcon className="text-16"></EditIcon>
						</MenuItem>
					</Menu>
				</div>
			)}
			<StyledButton className="absolute right-[15px] md:right-[40px] top-[40px]" LinkComponent={Link} href="/sign-in">
				Sign In
			</StyledButton>
			{showFirstStep && <SignUpFirstStep handleSelectPlan={handleSelectPlan}></SignUpFirstStep>}
			{showSecondStep && <SignUpSecondStep handleDetailSave={handleDetailSave} detailLoading={detailLoading}></SignUpSecondStep>}
			{showThirdStep && <SignUpThirdStep selectedPlan={selectedPlan} handleConfirm={handleConfirm} loading={loading}></SignUpThirdStep>}
		</Box>
	);
}

export default SignUpPage;
