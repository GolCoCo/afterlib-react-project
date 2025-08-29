import React, {useEffect, useState} from 'react';
import {IconButton, Popover, Typography, styled, Badge, Tooltip} from '@mui/material';
import CachedIcon from '@mui/icons-material/Cached';
import LogoutIcon from '@mui/icons-material/Logout';
import {
	useResetUserCreditsMutation,
	useResetUserTrailMutation,
	useSwitchLoginMutation,
	useClearTeamMutation,
	useUpdateCustomCreditMutation,
	useUpdateCustomStripeMutation,
	useUpdateNoteMutation,
	useUpdatePartnerLinkMutation,
	useGetRemainingCreditMutation,
	useForceLogoutMutation,
	useToggleUserDisortedMutation,
	useToggleAffiliateApprovedMutation,
} from '../../api';
import LoginIcon from '@mui/icons-material/Login';
import JwtService from 'app/auth/services/jwtService';
import {Box} from '@mui/system';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import EditIcon from '@mui/icons-material/Edit';
import StyledDateRangePicker from 'app/shared-components/StyledDateRangePicker';
import moment from 'moment';
import {useSnackbar} from 'notistack';
import {enUS} from 'date-fns/locale';
import * as yup from 'yup';
import {UserInputDialog} from '../../components/UserInputDialog';
import {InfoIcon} from 'app/shared-components/svgs';
import {useTheme} from '@mui/material/styles';
import CustomCheckbox from 'app/shared-components/CustomCheckbox';
import {CreditUsageGraph} from '../../components/CreditUsageGraph';

const RotateIconButton = styled(IconButton)(({theme, loading, success}) => ({
	'@keyframes rotate': {
		'0%': {
			transform: 'rotate(0deg)',
		},
		'100%': {
			transform: 'rotate(360deg)',
		},
	},
	animation: loading ? 'rotate 2s linear infinite' : '',
	svg: {
		fill: success ? theme.palette.cta.main : theme.palette.text.primary,
	},
	'&[disabled] svg': {
		fill: theme.palette.grey[500],
	},
}));

export const ClearTeamButton = ({userData, refetchData}) => {
	const [clearTeam, {isSuccess, isLoading, status, isError}] = useClearTeamMutation();
	const {enqueueSnackbar} = useSnackbar();
	useEffect(() => {
		if (isSuccess && status === 'fulfilled') {
			enqueueSnackbar('Team is cleared successfully', {variant: 'success'});
			refetchData();
		}
	}, [isSuccess, status]);
	useEffect(() => {
		if (isError && status === 'fulfilled') {
			enqueueSnackbar('Clearing team failed', {variant: 'error'});
		}
	}, [isError, status]);
	return (
		<Box>
			<Box className="flex items-center justify-end">
				<RotateIconButton loading={Number(isLoading)} onClick={() => clearTeam(userData.id)} success={Number(isSuccess)}>
					<CachedIcon />
				</RotateIconButton>
			</Box>

			<Box className="flex">
				<Box className="grow text-xs text-left"> </Box>
				<Box className="grow text-xs text-center pl-20">
					<span className="text-green-500">Members: {userData?.subscription?.usedSeats ?? 0}</span>
				</Box>
			</Box>
		</Box>
	);
};

export function ResetTrailButton({userData}) {
	const [resetTrial, {isSuccess, isLoading, status, isError}] = useResetUserTrailMutation();
	const {enqueueSnackbar} = useSnackbar();
	useEffect(() => {
		if (isSuccess && status === 'fulfilled') {
			enqueueSnackbar('Trial reset successfully', {variant: 'success'});
		}
	}, [isSuccess, status]);

	useEffect(() => {
		if (isError && status === 'fulfilled') {
			enqueueSnackbar('Trial reset failed', {variant: 'error'});
		}
	}, [isError, status]);
	return (
		<Box>
			<Box className="flex items-center justify-end">
				<RotateIconButton loading={Number(isLoading)} onClick={() => resetTrial(userData.email)} success={Number(isSuccess)}>
					<CachedIcon />
				</RotateIconButton>
			</Box>

			<Box className="flex">
				<Box className="grow text-xs text-left"> </Box>
				<Box className="grow text-xs text-center pl-20">
					{userData?.trialUsed ? <span className="text-green-500">Trial used</span> : <span className="text-red-500">Trial not used</span>}
				</Box>
			</Box>
		</Box>
	);
}

export function ResetCreditsButton({
	data: userData,
	remainingCredits,
	limitCredits,
	isGetRemainingCreditLoading,
	isGetRemainingCreditError,
	handleSuccess,
}) {
	const {enqueueSnackbar} = useSnackbar();

	const theme = useTheme();
	const startDate = new Date();
	const endDate = new Date();
	endDate.setDate(startDate.getDate() + 7);

	const [dateRange, setDateRange] = useState({
		startDate,
		endDate,
		selection: 'selection',
	});

	const [resetCredits, {isSuccess, isError, isLoading, status, data}] = useResetUserCreditsMutation();

	const [anchorEl, setAnchorEl] = React.useState(null);
	const [editDialog, setEditDialogState] = useState({
		open: false,
		data: null,
	});

	const handleClick = (event) => {
		setAnchorEl(event.currentTarget);
	};

	const handleClose = () => {
		setAnchorEl(null);
	};

	const handleEditCredit = () => {
		setEditDialogState({
			open: true,
			data: {
				formData: {
					userId: userData.id,
					credit: limitCredits ?? 0,
				},
				hidden: ['userId'],
				formSchema: {
					credit: yup.number().typeError('Please input a valid number').min(0, 'Credit cannot be less than 0').required('Please input credit'),
				},
				placeHolder: {
					credit: 'Please input credit count.',
				},
			},
		});
	};

	const handleCloseEditCreditDialog = () => {
		setEditDialogState({
			open: false,
			data: null,
		});
	};

	const handleConfirmEditCredit = () => {
		setEditDialogState({
			open: false,
			data: null,
		});
	};

	const open = Boolean(anchorEl);
	const id = open ? 'simple-popover' : undefined;

	useEffect(() => {
		if (isSuccess && status === 'fulfilled') {
			enqueueSnackbar('Credits reset successfully', {variant: 'success'});
			handleSuccess();
		}
	}, [isSuccess, status]);

	useEffect(() => {
		if (isError) {
			enqueueSnackbar('Credits reset failed', {variant: 'error'});
		}
	}, [isError, status]);

	useEffect(() => {}, [userData]);
	return (
		<>
			{editDialog && editDialog.open && (
				<UserInputDialog
					state={editDialog}
					handleClose={handleCloseEditCreditDialog}
					title={'Credit Monthly Limitation'}
					confirmText={'Update'}
					handleConfirm={handleConfirmEditCredit}
					submitAction={useUpdateCustomCreditMutation}
				/>
			)}
			<Box>
				<Box className="flex items-center justify-end">
					<Box className="items-start text-xs text-right">
						{moment(dateRange.startDate).format('D MMM')} - {moment(dateRange.endDate).format('D MMM')}
					</Box>
					<Tooltip title={'Select Reset Date Rage'} placement="top">
						<RotateIconButton aria-describedby={id} onClick={handleClick}>
							<CalendarMonthIcon />
						</RotateIconButton>
					</Tooltip>
					<Popover
						id={id}
						open={open}
						anchorEl={anchorEl}
						onClose={handleClose}
						anchorOrigin={{
							vertical: 'bottom',
							horizontal: 'left',
						}}
					>
						<StyledDateRangePicker
							onChange={({selection}) =>
								setDateRange({
									startDate: selection.startDate,
									endDate: selection.endDate,
									selection: selection.selection,
								})
							}
							showSelectionPreview={true}
							moveRangeOnFirstSelection={false}
							months={2}
							ranges={[{...dateRange, key: 'selection'}]}
							direction="horizontal"
							locale={enUS}
						/>
					</Popover>

					<Tooltip title={'Reset Credit'} placement="top">
						<RotateIconButton
							loading={Number(isLoading)}
							onClick={() =>
								resetCredits({
									email: userData.email,
									from: dateRange.startDate,
									end: dateRange.endDate,
								})
							}
							success={Number(isSuccess)}
							size="sm"
							variant="outlined"
						>
							<CachedIcon />
						</RotateIconButton>
					</Tooltip>

					<Tooltip title={'Edit Credit Monthly Limitation'} placement="top">
						<RotateIconButton onClick={() => handleEditCredit()} disabled={isGetRemainingCreditLoading || isGetRemainingCreditError}>
							<EditIcon />
						</RotateIconButton>
					</Tooltip>
				</Box>
				<Box className="flex">
					<Box className="grow text-xs text-right">
						{isGetRemainingCreditLoading ? (
							<span className="text-blue-300">Loading</span>
						) : isGetRemainingCreditError ? (
							<span className="text-red-300">Failed</span>
						) : (
							<span className="flex flex-row gap-4 justify-end items-end mb-8 text-green-500">
								<span>
									Credits: {remainingCredits}/{limitCredits ?? 0}
								</span>
							</span>
						)}
					</Box>
				</Box>
			</Box>
		</>
	);
}

export function SwitchUser({email}) {
	const [switchLogin, {data: authToken, isSuccess, isLoading, status}] = useSwitchLoginMutation();

	useEffect(() => {
		if (authToken && status === 'fulfilled') {
			JwtService.setSession(authToken);
			setTimeout(() => {
				window.location.href = `${window.location.origin}/ads`;
			}, 1000);
		}
	}, [authToken]);

	return (
		<RotateIconButton loading={Number(isLoading)} onClick={() => switchLogin(email)} success={Number(isSuccess)}>
			{isLoading ? <CachedIcon /> : <LoginIcon />}
		</RotateIconButton>
	);
}

export function ForceLogoutUser({email}) {
	const [forceLogout, {data, isSuccess, isLoading, status, error, isError}] = useForceLogoutMutation();

	const {enqueueSnackbar} = useSnackbar();
	useEffect(() => {
		if (isSuccess && status === 'fulfilled') {
			enqueueSnackbar('This user is logged out.', {variant: 'success'});
		}
	}, [isSuccess, status]);

	useEffect(() => {
		if (isError) {
			enqueueSnackbar(error?.data?.message ?? 'Force logout failed', {
				variant: 'error',
			});
		}
	}, [isError, status]);

	return (
		<RotateIconButton loading={Number(isLoading)} onClick={() => forceLogout(email)} success={Number(isSuccess)}>
			{isLoading ? <CachedIcon /> : <LogoutIcon />}
		</RotateIconButton>
	);
}

export function EditStripeButton({data: userData}) {
	const {enqueueSnackbar} = useSnackbar();

	const [editDialog, setEditDialogState] = useState({
		open: false,
		data: null,
	});

	const handleEditStripeDialog = () => {
		setEditDialogState({
			open: true,
			data: {
				formData: {
					userId: userData.id,
					stripeCusId: userData.subscription.stripeCustomerId ?? '',
					stripeSubId: userData.subscription.stripeSubId ?? '',
				},
				hidden: ['userId'],
				placeHolder: {
					stripeCusId: 'Please input customer ID.',
					stripeSubId: 'Please input subscription ID.',
				},
			},
		});
	};

	const handleConfirm = () => {
		setEditDialogState({
			open: false,
			data: null,
		});
	};

	const handleCloseEditStripeDialog = () => {
		setEditDialogState({
			open: false,
			data: null,
		});
	};

	return (
		<>
			{editDialog && editDialog.open && (
				<UserInputDialog
					state={editDialog}
					handleClose={handleCloseEditStripeDialog}
					title={'Edit Stripe customer & subscription ID'}
					confirmText={'Update'}
					handleConfirm={handleConfirm}
					submitAction={useUpdateCustomStripeMutation}
				/>
			)}
			<RotateIconButton onClick={() => handleEditStripeDialog()}>
				<EditIcon />
			</RotateIconButton>
		</>
	);
}

export function EditPartnerLinkButton({data: userData}) {
	const {enqueueSnackbar} = useSnackbar();

	const [editDialog, setEditDialogState] = useState({
		open: false,
		data: null,
	});

	const handleEditPartnerLinkDialog = () => {
		setEditDialogState({
			open: true,
			data: {
				formData: {
					oldLink: userData.affiliateLink,
					partnerLink: userData.affiliateLink ?? '',
				},
				hidden: ['oldLink'],
				credit: yup.string().required('Please input partner link'),
				placeHolder: {
					partnerLink: 'Please input partner link.',
				},
			},
		});
	};

	const handleConfirm = () => {
		setEditDialogState({
			open: false,
			data: null,
		});
	};

	const handleCloseEditPartnerLinkDialog = () => {
		setEditDialogState({
			open: false,
			data: null,
		});
	};

	return (
		<>
			{editDialog && editDialog.open && (
				<UserInputDialog
					state={editDialog}
					handleClose={handleCloseEditPartnerLinkDialog}
					title={'Edit Partner Link'}
					confirmText={'Update'}
					handleConfirm={handleConfirm}
					submitAction={useUpdatePartnerLinkMutation}
				/>
			)}
			<RotateIconButton onClick={() => handleEditPartnerLinkDialog()}>
				<EditIcon />
			</RotateIconButton>
		</>
	);
}

export function EditNoteButton({data: userData}) {
	const {enqueueSnackbar} = useSnackbar();
	const [editDialog, setEditDialogState] = useState({
		open: false,
		data: null,
	});

	const handleEditStripeDialog = () => {
		setEditDialogState({
			open: true,
			data: {
				formData: {
					userId: userData.id,
					note: userData.note ?? '',
				},
				hidden: ['userId'],
				placeHolder: {
					note: 'Please note here.',
				},
				textAreas: ['note'],
			},
		});
	};

	const handleConfirm = () => {
		setEditDialogState({
			open: false,
			data: null,
		});
	};
	const handleCloseEditStripeDialog = () => {
		setEditDialogState({
			open: false,
			data: null,
		});
	};

	return (
		<>
			{editDialog && editDialog.open && (
				<UserInputDialog
					state={editDialog}
					handleClose={handleCloseEditStripeDialog}
					title={'Note'}
					confirmText={'Update'}
					handleConfirm={handleConfirm}
					submitAction={useUpdateNoteMutation}
				/>
			)}
			<RotateIconButton onClick={() => handleEditStripeDialog()}>
				<EditIcon />
			</RotateIconButton>
		</>
	);
}

const DotSvg = () => {
	return (
		<svg
			fill="#000000"
			version="1.1"
			id="Layer_1"
			xmlns="http://www.w3.org/2000/svg"
			xmlnsXlink="http://www.w3.org/1999/xlink"
			width="10px"
			height="10px"
			viewBox="-9.2 -9.2 110.40 110.40"
			enableBackground="new 0 0 92 92"
			stroke="#000000"
			strokeWidth="0.00092"
			transform="rotate(90)matrix(1, 0, 0, -1, 0, 0)"
		>
			<g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
			<g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round" stroke="#CCCCCC" strokeWidth="4.048"></g>
			<g id="SVGRepo_iconCarrier">
				{' '}
				<path
					id="XMLID_32_"
					d="M46,53c-1.8,0-3.7-0.8-5-2.1c-1.3-1.3-2-3.1-2-4.9c0-1.8,0.8-3.6,2-5c1.3-1.3,3.1-2,5-2c1.8,0,3.6,0.8,4.9,2 c1.3,1.3,2.1,3.1,2.1,5c0,1.8-0.8,3.6-2.1,4.9C49.6,52.2,47.8,53,46,53z"
				></path>{' '}
			</g>
		</svg>
	);
};

export function UsedCreditShowBoard({isGetRemainingCreditLoading, isGetRemainingCreditError, creditData, userData, fetchCreditData}) {
	const theme = useTheme();
	return (
		<div onClick={() => !isGetRemainingCreditLoading && fetchCreditData()} className="flex justify-center items-center">
			{isGetRemainingCreditLoading ? (
				<span className="text-blue-300">Loading</span>
			) : isGetRemainingCreditError ? (
				<span className="text-red-300 cursor-pointer">Failed</span>
			) : (
				<div className="flex justify-center items-center">
					<Tooltip title={'Credits used this hour, click here for refreshing'} placement="top">
						<span className="text-[#4db851] font-medium px-2.5 py-0.5 rounded cursor-pointer">{creditData?.creditUsage?.this_hour ?? '-'}</span>
					</Tooltip>
					<DotSvg />
					<Tooltip title={'Credits used today, click here for refreshing'} placement="top">
						<span className="text-[#4db851] font-medium px-2.5 py-0.5 rounded cursor-pointer">{creditData?.creditUsage?.today ?? '-'}</span>
					</Tooltip>
					<DotSvg />
					<Tooltip title={'Credits used in the current subscription cycle, click here for refreshing'} placement="top">
						<span className="text-[#4db851] font-medium px-2.5 py-0.5 rounded cursor-pointer">
							{creditData?.creditUsage?.current_sub_cycle ?? '-'}
						</span>
					</Tooltip>
					<DotSvg />
					<Tooltip title={'Credits used in the last 30 days, click here for refreshing'} placement="top">
						<span className="text-[#4db851] font-medium px-2.5 py-0.5 rounded cursor-pointer">
							{creditData?.creditUsage?.last_30_days ?? '-'}
						</span>
					</Tooltip>
					<DotSvg />
					<Tooltip title={'Credits used in the last 90 days, click here for refreshing'} placement="top">
						<span className="text-[#4db851] font-medium px-2.5 py-0.5 rounded cursor-pointer">
							{creditData?.creditUsage?.last_90_days ?? '-'}
						</span>
					</Tooltip>
					<DotSvg />
					<Tooltip title={'Credits used total, click here for refreshing'} placement="top">
						<span className="text-[#4db851] font-medium px-2.5 py-0.5 rounded cursor-pointer">{creditData?.creditUsage?.total ?? '-'}</span>
					</Tooltip>

					<CreditUsageGraph userData={userData} type={'activeAds'} fullView={true}>
						<InfoIcon size={'16'} stroke={theme.palette.text.primary} />
					</CreditUsageGraph>
				</div>
			)}
		</div>
	);
}

export const DisortedModeCheckBox = ({data: userData}) => {
	const {enqueueSnackbar} = useSnackbar();
	const [toggleUserDisorted, {data, isLoading, isSuccess, isError, status, error}] = useToggleUserDisortedMutation();
	useEffect(() => {
		if (isSuccess) {
			enqueueSnackbar('Successfully changed', {
				variant: 'success',
			});
		}
		if (isError) {
			console.log(error);
			if (error?.status === 404) {
				enqueueSnackbar('Comming soon', {
					variant: 'warning',
				});
			} else {
				enqueueSnackbar('Something went wrong', {
					variant: 'error',
				});
			}
		}
	}, [isSuccess, status]);

	const handleCheckbox = () => {
		toggleUserDisorted(userData.email);
	};

	return (
		<div onClick={(e) => e.stopPropagation()} title="Toggle user type" style={{display: 'flex', justifyContent: 'center'}}>
			<CustomCheckbox
				value={userData?.disortedMode ?? false}
				checked={userData?.disortedMode ?? false}
				disabled={isLoading}
				onChange={handleCheckbox}
			/>
		</div>
	);
};

export function LoginTypeLabel({isLoginTypeLoading, isLoginTypeLoadingError, loginType, refetchData}) {
	const theme = useTheme();
	return (
		<div onClick={() => !isLoginTypeLoading && refetchData()} className="flex justify-center items-center">
			{isLoginTypeLoading ? (
				<span className="text-blue-300">Loading</span>
			) : isLoginTypeLoadingError ? (
				<span className="text-red-300 cursor-pointer">Failed</span>
			) : (
				<div className="flex justify-center items-center">
					<Tooltip title={'Login Type'} placement="top">
						<span className="text-[#4db851] font-medium px-2.5 py-0.5 rounded cursor-pointer">{loginType}</span>
					</Tooltip>
				</div>
			)}
		</div>
	);
}


export const ApprovedAffiliateCheckBox = ({data: userData}) => {
	const {enqueueSnackbar} = useSnackbar();
	const [toggleAffiliateApproved, {data, isLoading, isSuccess, isError, status, error}] = useToggleAffiliateApprovedMutation();
	useEffect(() => {
		if (isSuccess) {
			enqueueSnackbar('Successfully changed', {
				variant: 'success',
			});
		}
		if (isError) {
			console.log(error);
			if (error?.status === 404) {
				enqueueSnackbar('Comming soon', {
					variant: 'warning',
				});
			} else {
				enqueueSnackbar('Something went wrong', {
					variant: 'error',
				});
			}
		}
	}, [isSuccess, status]);

	const handleCheckbox = () => {
		toggleAffiliateApproved({userId: userData.id});
	};

	return (
		<div onClick={(e) => e.stopPropagation()} title="Toggle Affiliate Approved" style={{display: 'flex', justifyContent: 'center'}}>
			<CustomCheckbox
				value={userData?.isAffiliateAccountApproved ?? false}
				checked={userData?.isAffiliateAccountApproved ?? false}
				disabled={isLoading}
				onChange={handleCheckbox}
			/>
		</div>
	);
};