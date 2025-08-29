import * as React from 'react';
import {useEffect, useState} from 'react';
import {useSelector} from 'react-redux';
import {Dialog, Typography, Box, Button} from '@mui/material';
import IntroCard from './components/IntroCard';
import {AuthSpinner, IntroDeleteLine, PopupCheckIcon, PopupCloseIcon} from 'app/shared-components/svgs';
import StarterCard from './components/StarterCard';
import StyledCheckBox from 'app/shared-components/StyledCheckbox';
import {selectStarterTotalSeconds, selectSubModel, selectSubModelDuration, selectTimeLeftStarter} from 'app/store/userSlice';
import {useLocation} from 'react-router-dom';
import {useChangeSubPlanMutation} from '../main/subscription/api';
import {useSnackbar} from 'notistack';
import JwtService from '../auth/services/jwtService';

const PopupContext = React.createContext();
const timeLimit = 24 * 3600;
function PopupProvider({children}) {
	const subModel = useSelector(selectSubModel);
	const subModelDuration = useSelector(selectSubModelDuration);
	const timeLeftStarter = useSelector(selectTimeLeftStarter);
	const starterTotalSeconds = useSelector(selectStarterTotalSeconds);

	const popupConfig = localStorage.getItem('afterlib_popup') ?? '[true, false]';

	const [open, setOpen] = useState(JSON.parse(popupConfig)[0]);
	const [loading, setLoading] = useState(false);
	const [passed24h, setPassed24h] = useState(JSON.parse(popupConfig)[1]);

	const [timer, setTimer] = useState(() => {
		if (timeLeftStarter && !isNaN(timeLeftStarter)) {
			return timeLeftStarter;
		} else {
			return 0;
		}
	});
	const [totalSeconds, setTotalSeconds] = useState(() => {
		if (starterTotalSeconds && !isNaN(starterTotalSeconds)) {
			return starterTotalSeconds;
		} else {
			return 0;
		}
	});
	const [checked, setChecked] = useState(false);

	const [changeSubPlan, {data, isSuccess, isError, isLoading, error}] = useChangeSubPlanMutation();

	const {enqueueSnackbar} = useSnackbar();

	const handleClose = () => {
		setOpen(false);
	};

	const handleChecked = (event) => {
		setChecked(event.target.checked);
	};

	const handleUpgrade = () => {
		setLoading(true);
		changeSubPlan({
			actionType: 'upgrade',
			packageNr: 2.1,
			paymentInterval: subModelDuration === 'year' ? 1 : 0,
			isFastUpgrade: true,
		});
	};

	const getTime = (t) => {
		if (t) {
			let seconds = t % 60;
			let minutes = ((t - seconds) / 60) % 60;
			let hours = (t - seconds - minutes * 60) / 3600;

			return `${hours}:${minutes}:${seconds}`;
		} else {
			return '';
		}
	};

	useEffect(() => {
		const handleTimer = () => {
			setTimer((prev) => (prev > 0 ? prev - 1 : 0));
		};

		const id = setInterval(handleTimer, 1000);

		return () => {
			clearInterval(id);
		};
	}, []);

	useEffect(() => {
		if (timeLeftStarter && !isNaN(timeLeftStarter)) {
			setTimer(timeLeftStarter);
		} else {
			setTimer(0);
		}
	}, [timeLeftStarter]);

	useEffect(() => {
		if (starterTotalSeconds && !isNaN(starterTotalSeconds)) {
			setTotalSeconds(starterTotalSeconds);
		} else {
			setTotalSeconds(0);
		}
	}, [starterTotalSeconds]);

	useEffect(() => {
		if (totalSeconds - timer > timeLimit && !passed24h) {
			setOpen(true);
			setPassed24h(true);
		}
	}, [timer]);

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

	useEffect(() => {
		localStorage.setItem('afterlib_popup', JSON.stringify([open, passed24h]));
	}, [open, passed24h]);

	return (
		<PopupContext.Provider
			value={{
				is9Plan: subModel === 2,
				timer,
				time: getTime(timer),
				setOpen,
				isTimerShow: totalSeconds - timer > timeLimit,
				isOfferStarted: totalSeconds > timer,
			}}
		>
			{children}
			{subModel === 2 && timer > 0 && totalSeconds > timer && (
				<Dialog open={open} scroll="body">
					<Box className="p-12 flex flex-col gap-8">
						<Typography color="text.secondary" className="text-center text-18 sm:text-24 font-bold leading-6 sm:leading-8">
							Limited Offer! <br /> Upgrade to the New Starter Plan Now!
						</Typography>
						<Typography className="text-14 leading-5 font-normal text-center">
							Hurry up and get additional 1,000 credits for new starter plan forever
						</Typography>
						<Box
							className="flex p-4 sm:p-8 gap-8 items-start absolute right-8 top-8 rounded-8 bg-[#f5f5fa] dark:bg-[#18191C] cursor-pointer"
							onClick={handleClose}
						>
							<PopupCloseIcon />
						</Box>
					</Box>
					<Box className="relative w-full sm:w-[477px] min-h-[250px] h-[250px] sm:h-[320px] sm:min-h-[320px] border-b-1 border-b-[#eceff5] dark:border-b-[#1D1D26] bg-[#232335]">
						<Box className="absolute w-full h-full flex justify-center items-start">
							<IntroCard className="mt-[25px] sm:mt-[50px] p-12 sm:p-24 flex flex-col gap-4">
								<Box className="relative flex gap-8 items-baseline">
									<Typography className="text-18 sm:text-24 font-bold leading-6 sm:leading-8 text-[#dcdce5]">Intro</Typography>
									<Typography className="text-18 sm:text-24 font-bold leading-6 sm:leading-8 text-[#dcdce5]">$9/m</Typography>
									<Box className="absolute top-1/2 -left-3 -translate-y-1/2">
										<IntroDeleteLine />
									</Box>
								</Box>
								<Box className="flex gap-8 items-start">
									<PopupCheckIcon />
									<Typography className="text-12 sm:text-18 leading-4 sm:leading-6 text-[#dcdce5]">1,000 credits</Typography>
								</Box>
								<Box className="flex gap-8 items-start">
									<PopupCheckIcon />
									<Typography className="text-12 sm:text-18 leading-4 sm:leading-6 text-[#dcdce5]">Full Library Access</Typography>
								</Box>
								<Box className="flex gap-8 items-start">
									<PopupCheckIcon />
									<Typography className="text-12 sm:text-18 leading-4 sm:leading-6 text-[#dcdce5]">Limited filters</Typography>
								</Box>
							</IntroCard>
						</Box>
						<Box className="absolute w-full h-full flex justify-center items-start">
							<Box className="mt-[50px] sm:mt-[100px] w-[308px] h-[163px] rounded-32 opacity-50 bg-[#50CD89]" sx={{filter: 'blur(56px)'}}></Box>
						</Box>
						<Box className="absolute w-full h-full flex justify-center items-start">
							<StarterCard className="mt-[80px] sm:mt-[130px] p-12 sm:p-24 flex flex-col items-start gap-4 w-max">
								<Box className="flex flex-col items-start gap-8">
									<Box className="flex items-baseline gap-8 self-stretch">
										<Typography className="text-18 sm:text-24 font-bold leading-6 sm:leading-8 text-[#dcdce5]">Starter</Typography>
										<Typography className="text-18 sm:text-24 font-bold leading-6 sm:leading-8 text-[#dcdce5]">$49/m</Typography>
									</Box>
								</Box>
								<Box className="flex items-start gap-8">
									<PopupCheckIcon />
									<Typography className="text-12 sm:text-18 leading-4 sm:leading-6 line-through text-[#dcdce5]">5,000 </Typography>
									<Typography component={'span'} className="text-12 sm:text-18 leading-4 sm:leading-6 no-underline text-[#50CD89]">
										6,000 credits (Limited offer)
									</Typography>
								</Box>
								<Box className="flex gap-8 items-start">
									<PopupCheckIcon />
									<Typography className="text-12 sm:text-18 leading-4 sm:leading-6 text-[#dcdce5]">Full Library Access</Typography>
								</Box>
								<Box className="flex gap-8 items-start">
									<PopupCheckIcon />
									<Typography className="text-12 sm:text-18 leading-4 sm:leading-6 text-[#dcdce5]">Basic filters</Typography>
								</Box>
							</StarterCard>
						</Box>
						<img src="/assets/afterlib/images/popup-images/Stars.svg" alt="stars" className="w-full h-full" />
						{totalSeconds - timer > timeLimit && (
							<Box
								className="absolute left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2 bg-[#FDE6E6] dark:bg-[#480000] rounded-6 flex items-center gap-8 p-8"
								sx={{
									boxShadow:
										'0px 0.5px 0.8px 0px rgba(10, 19, 53, 0.08), 0px 0px 0.5px 0px rgba(0, 0, 0, 0.40), 0px 0px 0.5px 0px rgba(0, 0, 0, 0.64);',
								}}
							>
								<Typography color={'error'} className="text-14 font-bold leading-4 text-center whitespace-nowrap">
									Time left {getTime(timer)}
								</Typography>
							</Box>
						)}
					</Box>
					<Box className="p-12 pt-[30px] flex flex-col gap-16">
						<Button
							color="cta"
							variant="contained"
							disabled={!checked}
							className="!max-h-48 sm:!max-h-56 !min-h-48 sm:!min-h-56 w-full text-14 sm:text-18 font-bold leading-4 sm:leading-6 !rounded-12"
							onClick={handleUpgrade}
						>
							{loading ? (
								<Box>
									<AuthSpinner />
								</Box>
							) : (
								'Upgrade Now'
							)}
						</Button>
						<Box className="flex justify-center items-center gap-8 self-stretch">
							<StyledCheckBox className="p-0" checked={checked} onChange={handleChecked} />
							<Typography className="text-14 leading-5">I agree to be charged a prorated amount after clicking “Upgrade Now”</Typography>
						</Box>
					</Box>
				</Dialog>
			)}
		</PopupContext.Provider>
	);
}

function usePopup() {
	const context = React.useContext(PopupContext);
	if (context === undefined) {
		throw new Error('usePopup must be used within a PopupProvider');
	}
	return context;
}

export {PopupProvider, usePopup};
