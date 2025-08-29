import React, {useEffect, useState} from 'react';
import {Box, Typography, Paper, Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Divider} from '@mui/material';
import moment from 'moment';
import {EditIcon} from 'app/shared-components/svgs';
import {Link, useNavigate} from 'react-router-dom';
import {useSnackbar} from 'notistack';
import {useSelector} from 'react-redux';
import {selectUserProps} from 'app/store/userSlice';
import packageData from 'app/shared-components/static/packageData';
import {useCancelPlanMutation, useResumePlanMutation} from '../api';
import JwtService from '../../../auth/services/jwtService';
import {userTabState} from 'app/theme-layouts/store/internalTabSlice';
import {useAddUserTabMutation} from 'app/theme-layouts/layout1/api';
import {
	setTempTab,
	setIsIncrement,
	setActiveMenu,
	setIsExistingSingleTabArray,
	setCountlist,
	setTempTabId,
	setTempTabType,
	setTabNumber,
} from 'app/theme-layouts/store/internalTabSlice';
import {saveActiveItem} from 'app/utils/index';
import {changeIsShowNavigation} from 'app/main/Mylibrary/store/collectionSlice';
import {useDispatch} from 'react-redux';

export default function PlanSection({planPrice}) {
	const {subModel, subModelDuration, membership, subCurrentPeriodEnd, credits} = useSelector(selectUserProps);
	const currentPkgDuration = subModelDuration === 'year' ? 1 : subModelDuration === 'month' ? 0 : undefined;
	const [currentPkg, setCurrentPkg] = useState(null);

	const {enqueueSnackbar} = useSnackbar();

	const [
		cancelPlan,
		{data: cancelPlanData, isSuccess: isCancelSuccess, isLoading: isCanceling, isError: isCancelError, error: cancelError},
	] = useCancelPlanMutation();
	const [resumePlan, {data: resumePlanData, isSuccess: isResumeSuccess, isLoading: isResuming, isError: isResumeError, error: resumeError}] =
		useResumePlanMutation();

	const [isCancelDialogOpen, setIsCancelDialogOpen] = useState(false);
	const [isIncreaseCreditDialogOpen, setIncreaseDialogOpen] = useState(false);

	const handleCloseCancelDialog = () => {
		setIsCancelDialogOpen(false);
	};

	const handleCloseIncreaseDialog = () => {
		setIncreaseDialogOpen(false);
	};

	const handleCancelPlan = () => {
		setIsCancelDialogOpen(true);
	};

	const handleConfirmCancelPlan = () => {
		cancelPlan();
		setIsCancelDialogOpen(false);
	};

	const handleResumePlan = () => {
		resumePlan();
	};

	const handleConfirmIncreaseCredit = () => {
		handleCloseIncreaseDialog();
		axios
			.get(import.meta.env.REACT_APP_API_URL + '/increase_credits')
			.then((response) => {
				if (response.data.success) {
					JwtService.emit('onAutoLogin');
				}
			})
			.catch((error) => {
				console.log(error);
			});
	};

	const handleIncreaseCredit = () => {
		setIncreaseDialogOpen(true);
	};

	useEffect(() => {
		const filterPkgInterval = (pkgGroup) => {
			return pkgGroup.intervalId === currentPkgDuration;
		};
		const filterPkg = (pkg) => {
			return pkg.id === subModel;
		};
		const _currentPkg = packageData.filter(filterPkgInterval)[0]?.packages?.find(filterPkg);
		setCurrentPkg(_currentPkg);
	}, [subModel, currentPkgDuration]);

	useEffect(() => {
		if (isCancelSuccess) {
			if (cancelPlanData.success && cancelPlanData.data.newRoot.success) {
				enqueueSnackbar(cancelPlanData.message, {
					variant: 'success',
				});
				JwtService.emit('onAutoLogin');
			}
		}

		if (isCancelError) {
			cancelError?.data &&
				enqueueSnackbar(cancelError?.data?.message, {
					variant: 'error',
				});
		}
	}, [isCancelSuccess, isCancelError]);

	useEffect(() => {
		if (isResumeSuccess) {
			if (resumePlanData.success && resumePlanData.data.newRoot.success) {
				enqueueSnackbar(resumePlanData.message, {
					variant: 'success',
				});
				JwtService.emit('onAutoLogin');
			}
		}

		if (isResumeError) {
			resumeError?.data &&
				enqueueSnackbar(resumeError?.data?.message, {
					variant: 'error',
				});
		}
	}, [isResumeSuccess, isResumeError]);

	// add new tab subscription-packages

	const [tempType, setTempType] = useState('');
	const {index, countList, isExistingSingleTabArray} = useSelector(userTabState);
	const [addUserTab, {data: addTabData, isSuccess: addTabIsSuccsess, isError: addTabIsError}] = useAddUserTabMutation();
	const navigate = useNavigate();
	const dispatch = useDispatch();

	const handleUpgradePlan = () => {
		setTempType('subscription-packages');
	};

	useEffect(() => {
		if (tempType) {
			const isExist = isExistingSingleTabArray.length !== 0 ? isExistingSingleTabArray?.some((obj) => obj.hasOwnProperty(tempType)) : false;
			const newTab = {
				tabType: tempType,
				lastFilter: {},
			};
			if (!isExist) {
				addUserTab(newTab);
				dispatch(setTempTab(newTab));
				const updateIsExistingSingleTabArray = [...isExistingSingleTabArray, {[tempType]: true}];
				dispatch(setIsExistingSingleTabArray(updateIsExistingSingleTabArray));
			} else {
				dispatch(setActiveMenu(tempType));
			}
			saveActiveItem({tabData: newTab, etcData: {}});
		}
		dispatch(changeIsShowNavigation(false));
		setTempType('');
	}, [tempType]);

	useEffect(() => {
		if (addTabIsSuccsess) {
			dispatch(setTempTabType(addTabData.data.result.tabType));
			dispatch(setTempTabId(addTabData.data.result.id));
			dispatch(setIsIncrement(true));
			navigate(`/subscription-packages`);
		}
	}, [addTabIsSuccsess]);

	return (
		<Paper className="rounded-8 shadow-0 border-1 p-16">
			<Box className="flex items-center my-32 justify-between">
				{/* left side */}
				<Box>
					<Typography color="text.secondary" className="text-18 font-bold leading-6 mb-4 capitalize">
						{currentPkg?.fastspringId}
					</Typography>
					<Typography color="text.primary" className="text-18 leading-6 mb-4">
						{currentPkg?.currency}
						{(planPrice / 100).toFixed(2)} per {subModelDuration}
					</Typography>
					{membership === 3 ? (
						<Typography color="text.primary" className="text-12 leading-6">
							{`your plan will be canceled on ${moment(subCurrentPeriodEnd * 1000).format('D MMMM YYYY')}`}
						</Typography>
					) : (
						<></>
					)}
				</Box>
				{/* right side */}
				{membership !== 3 ? (
					<Box className="flex flex-col space-y-8">
						<Button
							color="cta"
							variant="contained"
							className="px-36"
							disabled={isCanceling}
							onClick={handleUpgradePlan}
							// LinkComponent={Link}
							// to="/subscription-packages"
						>
							Upgrade plan
						</Button>
						<Button color="secondary" variant="outlined" className="px-36" disabled={isCanceling} onClick={handleCancelPlan}>
							Cancel plan
						</Button>
						<Dialog
							open={isCancelDialogOpen}
							onClose={handleCloseCancelDialog}
							aria-labelledby="cancel-plan-dialog-title"
							aria-describedby="cancel-plan-dialog-description"
						>
							<DialogTitle id="cancel-plan-dialog-title">Confirm Plan Cancellation</DialogTitle>
							<DialogContent>
								<DialogContentText id="cancel-plan-dialog-description">Do you really want to cancel your plan?</DialogContentText>
							</DialogContent>
							<DialogActions>
								<Button onClick={handleCloseCancelDialog} variant="contained" color="primary">
									Cancel
								</Button>
								<Button onClick={handleConfirmCancelPlan} variant="contained" color="primary">
									Confirm
								</Button>
							</DialogActions>
						</Dialog>
					</Box>
				) : (
					<Box className="flex flex-col space-y-8">
						<Button color="cta" variant="contained" className="px-36" disabled={isResuming} onClick={handleResumePlan}>
							Resume plan
						</Button>
					</Box>
				)}
			</Box>

			{subModel < 4 && (
				<>
					<Divider />
					<Box className="flex items-center mt-24 justify-between">
						<Box>
							<Typography color="text.secondary" className="text-20 font-medium leading-6 mb-4 text-secondaryFont">
								You have {credits ? credits.toString().replace(/(?<=\d)(?=(\d{3})+(?!\d))/g, ' ') : 0} credits
							</Typography>
							<Typography color="text.primary" className="text-14 leading-6 mb-4 text-thirdFont">
								You cannot purchase credits individually; instead, you have the option to upgrade to a larger plan for more usage or wait until the
								next billing cycle.
							</Typography>
						</Box>
						<Box className="flex flex-col space-y-8">
							{/* <Button
            variant="contained"
            className="px-36"
            onClick={handleIncreaseCredit}
          >
            Add credits
          </Button> */}
						</Box>
						<Dialog
							open={isIncreaseCreditDialogOpen}
							onClose={handleCloseIncreaseDialog}
							aria-labelledby="cancel-plan-dialog-title"
							aria-describedby="cancel-plan-dialog-description"
						>
							<DialogContent id="cancel-plan-dialog-title">Are you sure want to increase your credits?</DialogContent>
							<DialogActions>
								<Button onClick={handleCloseIncreaseDialog} color="primary" variant="contained">
									Cancel
								</Button>
								<Button onClick={handleConfirmIncreaseCredit} color="cta" variant="contained">
									Increase
								</Button>
							</DialogActions>
						</Dialog>
					</Box>
				</>
			)}
		</Paper>
	);
}
