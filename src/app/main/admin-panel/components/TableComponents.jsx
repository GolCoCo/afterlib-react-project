import React, {useEffect, useState} from 'react';
import StyledCheckBox from 'app/shared-components/StyledCheckbox';
import {
	Box,
	styled,
	Popover,
	IconButton,
	Button,
	CircularProgress,
	Typography,
	Tooltip,
	Avatar,
	AvatarGroup,
	Stack,
	Paper,
	Divider,
	LinearProgress,
} from '@mui/material';
import PopupState, {bindTrigger, bindPopover} from 'material-ui-popup-state';
import {ArrowDownIcon} from 'app/shared-components/svgs';
import {
	MoreHorizOutlined,
	AccountCircleOutlined as AccountCircleOutlinedIcon,
	Cached as CachedIcon,
	DeleteOutlineOutlined as DeleteOutlineOutlinedIcon,
	CheckBox,
	LoginOutlined,
} from '@mui/icons-material';
import CustomCheckbox from 'app/shared-components/CustomCheckbox';
import {
	useDeleteKeywordMutation,
	useDeleteLinkMutation,
	useToggleFreeAccessUserMutation,
	useToggleUserActiveMutation,
	useToggleUserBanMutation,
	useToggleAdminUserMutation,
	useGetTeamMemberDataQuery,
	useRemoveTeamMemberMutation,
	useDeclineInvitationMutation,
	useAdminConfirmInvitationMutation,
	useSwitchLoginMutation,
} from '../api';
import {useDispatch} from 'react-redux';
import {setToggleActiveUsers, setToggleBannedUsers, setToggleFreeAccessUsers, setToggleAdminUsers} from '../store/userSlice';
import StyledTooltip from 'app/shared-components/StyledTooltip';
import AlertDialog from 'app/shared-components/AlertDialog';
import PeopleSharpIcon from '@mui/icons-material/PeopleSharp';
import {useSnackbar} from 'notistack';
import {useForm} from 'react-hook-form';
import * as yup from 'yup';
import {yupResolver} from '@hookform/resolvers/yup';
import HookTextFieldBold from 'app/shared-components/HookFormComponents/HookTextFieldBold';
import _ from 'lodash';
import {motion} from 'framer-motion';
import StyledButton from 'app/shared-components/StyledButton';
import jwtService from '../../../auth/services/jwtService';
import {useParams} from 'react-router-dom';
import JwtService from '../../../auth/services/jwtService';
import {saveActiveItem} from 'app/utils/index';

const StyledInput = styled(HookTextFieldBold)(() => ({
	'& input': {
		padding: '0 !important',
		paddingLeft: '20px !important',
		minWidth: '300px',
	},
}));

export const CheckBoxHeader = ({title, checked, indeterminate, onChange}) => {
	return (
		<Box>
			<StyledCheckBox
				checked={checked}
				indeterminate={indeterminate}
				onChange={(e) => {
					e.stopPropagation();
					onChange();
				}}
			/>
			<span>{title}</span>
		</Box>
	);
};

export const EmailActiveCell = ({value, row, activeUsers}) => {
	const {enqueueSnackbar} = useSnackbar();
	const dispatch = useDispatch();
	const [toggleUserActive, {data, isLoading, isSuccess, isError, status}] = useToggleUserActiveMutation();

	useEffect(() => {
		if (isSuccess) {
			dispatch(setToggleActiveUsers(row.id));
		}
		if (isError) {
			enqueueSnackbar('Something went wrong', {
				variant: 'error',
			});
		}
	}, [isSuccess, status]);

	const handleCheckbox = () => {
		toggleUserActive(row.email);
	};

	const isActive = activeUsers.includes(row.id);
	return (
		<div onClick={(e) => e.stopPropagation()} title="Email Active" style={{display: 'flex', justifyContent: 'center'}}>
			<CustomCheckbox value={isActive} checked={isActive} disabled={isLoading} onChange={handleCheckbox} />
		</div>
	);
};

export const FreeAccessCell = ({value, row, freeAccessUsers}) => {
	const {enqueueSnackbar} = useSnackbar();
	const dispatch = useDispatch();
	const [toggleFreeAccessUser, {data, isLoading, isSuccess, isError, status}] = useToggleFreeAccessUserMutation();

	useEffect(() => {
		if (isSuccess) {
			dispatch(setToggleFreeAccessUsers(row.id));
		}
		if (isError) {
			enqueueSnackbar('Something went wrong', {
				variant: 'error',
			});
		}
	}, [isSuccess, status]);

	const handleCheckbox = () => {
		toggleFreeAccessUser(row.email);
	};
	const hasFreeAccess = freeAccessUsers.includes(row.id);
	return (
		<div onClick={(e) => e.stopPropagation()} title="Free Access" style={{display: 'flex', justifyContent: 'center'}}>
			<CustomCheckbox value={hasFreeAccess} checked={hasFreeAccess} disabled={isLoading} onChange={handleCheckbox} />
		</div>
	);
};

export const BanCell = ({value, row, bannedUsers}) => {
	const {enqueueSnackbar} = useSnackbar();
	const dispatch = useDispatch();
	const [toggleUserBan, {data, isLoading, isSuccess, isError, status}] = useToggleUserBanMutation();

	useEffect(() => {
		if (isSuccess) {
			dispatch(setToggleBannedUsers(row.id));
		}
		if (isError) {
			enqueueSnackbar('Something went wrong', {
				variant: 'error',
			});
		}
	}, [isSuccess, status]);

	const handleCheckbox = () => {
		toggleUserBan(row.email);
	};
	const isBanned = bannedUsers.includes(row.id);
	return (
		<div onClick={(e) => e.stopPropagation()} title="Ban User" style={{display: 'flex', justifyContent: 'center'}}>
			<CustomCheckbox value={isBanned} checked={isBanned} disabled={isLoading} onChange={handleCheckbox} />
		</div>
	);
};

export const AdminCell = ({value, row, adminUsers}) => {
	const {enqueueSnackbar} = useSnackbar();
	const dispatch = useDispatch();
	const [toggleAdminUser, {data, isLoading, isSuccess, isError, status}] = useToggleAdminUserMutation();
	useEffect(() => {
		if (isSuccess) {
			dispatch(setToggleAdminUsers(row.id));
		}
		if (isError) {
			enqueueSnackbar('Something went wrong', {
				variant: 'error',
			});
		}
	}, [isSuccess, status]);

	const handleCheckbox = () => {
		toggleAdminUser(row.email);
	};
	const isAdmin = adminUsers.includes(row.id);
	return (
		<div onClick={(e) => e.stopPropagation()} title="Toggle user type" style={{display: 'flex', justifyContent: 'center'}}>
			<CustomCheckbox value={isAdmin} checked={isAdmin} disabled={isLoading} onChange={handleCheckbox} />
		</div>
	);
};

const TeamMemberSlot = ({member, loading, handleDelete, handleSwitchLogin}) => {
	return (
		<Box>
			<Stack direction={'row'} alignItems={'center'} className="mt-10 mb-10" spacing={1}>
				<AccountCircleOutlinedIcon color="cta" />
				<Typography color="text.primary" className="text-14 leading-4 flex items-center space-x-8">
					<span> {member?.email ?? 'Empty'}</span>
				</Typography>

				<IconButton disabled={loading} onClick={handleDelete}>
					<Tooltip title={'Delete'}>
						<DeleteOutlineOutlinedIcon fontSize="small" />
					</Tooltip>
				</IconButton>

				<IconButton disabled={loading} onClick={handleSwitchLogin}>
					<Tooltip title={'Switch Login'}>
						<LoginOutlined fontSize="small" />
					</Tooltip>
				</IconButton>
			</Stack>
			<Divider variant="middle" />
		</Box>
	);
};

const TeamInvitationSlot = ({invitation, loading, handleDelete, handleResend}) => {
	const {enqueueSnackbar} = useSnackbar();
	const [adminConfirmInivitation, {isSuccess, isError}] = useAdminConfirmInvitationMutation();
	const handleConfirm = () => {
		adminConfirmInivitation(invitation.id);
	};

	useEffect(() => {
		if (isSuccess) {
			enqueueSnackbar('Confirm Success!', {
				variant: 'success',
			});
		}
		if (isError) {
			enqueueSnackbar('Something went wrong', {
				variant: 'error',
			});
		}
	}, [isSuccess, isError]);
	return (
		<Box>
			<Stack direction={'row'} alignItems={'center'} className="mt-10 mb-10" spacing={1}>
				<AccountCircleOutlinedIcon />
				<Typography color="text.primary" className="text-14 leading-4 flex items-center space-x-8">
					<span> {invitation.email ?? 'Empty'} (invitation email sent)</span>
				</Typography>
				<CheckBox className="cursor-pointer" onClick={() => handleConfirm()} />
				{/* <IconButton disabled={loading} onClick={handleResend}>
          <Tooltip title={"Resend invitation email"}>
            <CachedIcon fontSize="small" />
          </Tooltip>
        </IconButton> */}

				<IconButton disabled={loading} onClick={handleDelete}>
					<Tooltip title={'Delete'}>
						<DeleteOutlineOutlinedIcon fontSize="small" />
					</Tooltip>
				</IconButton>
			</Stack>
			<Divider variant="middle" />
		</Box>
	);
};

export const TeamEditPanel = ({ownerInfo, refetchData}) => {
	const {enqueueSnackbar} = useSnackbar();
	const [switchLogin, {data: authToken, isSuccess, isLoading, status}] = useSwitchLoginMutation();

	useEffect(() => {
		if (authToken && status === 'fulfilled') {
			JwtService.setSession(authToken);
			saveActiveItem({});
			setTimeout(() => {
				window.location.href = `${window.location.origin}/ads`;
			}, 1000);
		}
	}, [authToken]);

	let {
		data: teamData,
		isLoading: isTeamDataLoading,
		isFetching: isTeamDataFetching,
		isSuccess: isFetchingTeamDataSuccess,
		isError: isFetchingTeamDataError,
		error: fetchingTeamDataError,
		refetch: refetchTeamMemberData,
	} = useGetTeamMemberDataQuery(ownerInfo);

	const [
		removeTeamMember,
		{
			isLoading: isMemberRemoveLoading,
			isFetching: isMemberRemoveFetching,
			isSuccess: isRemoveSucceed,
			isError: isRemoveFailed,
			error: removeError,
			status: removeStatus,
		},
	] = useRemoveTeamMemberMutation();

	const [
		declineInvitation,
		{
			isLoading: isDeclineInvLoading,
			isFetching: isDeclineInvFetching,
			isSuccess: isDeclineSucceed,
			isError: isDeclineFailed,
			error: declineError,
			status: declineStatus,
		},
	] = useDeclineInvitationMutation();

	useEffect(() => {
		if (isDeclineSucceed && declineStatus == 'fulfilled') {
			enqueueSnackbar('Team member invitation is removed successfully', {
				variant: 'success',
			});
			refetchData();
			refetchTeamMemberData();
		} else if (isDeclineFailed) {
			if (declineError && declineError.data && declineError.data.message) {
				enqueueSnackbar(declineError.data.message, {
					variant: 'error',
				});
			} else {
				enqueueSnackbar('Something went wrong', {
					variant: 'error',
				});
			}
		}
	}, [isDeclineSucceed, isDeclineFailed]);

	useEffect(() => {
		if (isRemoveSucceed && removeStatus == 'fulfilled') {
			enqueueSnackbar('Team member is removed successfully', {
				variant: 'success',
			});
			refetchData();
			refetchTeamMemberData();
		} else if (isRemoveFailed) {
			if (removeError && removeError.data && removeError.data.message) {
				enqueueSnackbar(removeError.data.message, {
					variant: 'error',
				});
			} else {
				enqueueSnackbar('Something went wrong', {
					variant: 'error',
				});
			}
		}
	}, [isRemoveSucceed, isRemoveFailed]);

	let teamMembers = teamData ? teamData.teamMembers ?? [] : [];
	let invitations = teamData ? teamData.invitations ?? [] : [];

	teamMembers = (teamMembers ?? []).filter((_) => _.isActive);

	const isTeamMemberEmpty = !Array.isArray(teamMembers) || !teamMembers.length;
	const isInvitationEmpty = !Array.isArray(invitations) || !invitations.length;
	const isButtonDisabled = isTeamDataFetching || isTeamDataLoading || isMemberRemoveFetching || isMemberRemoveLoading;
	const isNoData = isTeamMemberEmpty && isInvitationEmpty;

	const emailSchema = yup.object().shape({
		password: yup.string().email(),
	});
	const {
		control: emailControl,
		formState,
		setValue,
		handleSubmit,
	} = useForm({
		defaultValues: {email: ''},
		mode: 'onChange',
		resolver: yupResolver(emailSchema),
	});
	const {errors: emailErrors, dirtyFields: emailDirtyFields, isValid: emailIsValid} = formState;

	const onSubmit = (formData) => {
		setValue('email', '');
	};

	const handleTeamMemberDelete = (member) => {
		removeTeamMember({
			emailToDelete: member.email,
			teamOwnerUserId: ownerInfo.id,
		});
	};

	const handleInvitationDelete = (invitation) => {
		declineInvitation(invitation);
	};

	const handleInvitationResend = (invitation) => {};
	const handleSwitchLogin = (member) => {
		switchLogin(member.email);
	};

	return (
		<Paper className="rounded-8 shadow-0 border-1 p-16" sx={{minWidth: '400px'}}>
			<Box className="flex justify-between items-center">
				<Typography color="text.secondary" className="text-14 font-bold leading-6 mb-16">
					Team members
				</Typography>
			</Box>
			<Divider />

			{isTeamDataFetching || isTeamDataLoading ? (
				<LinearProgress />
			) : (
				<>
					{!isTeamMemberEmpty &&
						teamMembers.map(
							(_, key) =>
								_.member && (
									<TeamMemberSlot
										key={key}
										isLoading={isButtonDisabled}
										member={_.member}
										handleDelete={() => handleTeamMemberDelete(_.member)}
										handleSwitchLogin={() => handleSwitchLogin(_.member)}
									/>
								),
						)}
					{!isInvitationEmpty &&
						invitations.map((_, key) => (
							<TeamInvitationSlot
								key={key}
								invitation={_}
								isLoading={isButtonDisabled}
								handleDelete={() => handleInvitationDelete(_)}
								handleResend={() => handleInvitationResend(_)}
							/>
						))}
					{!isFetchingTeamDataError ? (
						isNoData ? (
							<motion.div initial={{opacity: 0, y: 40}} animate={{opacity: 1, y: 0, transition: {delay: 0.2}}}>
								<Typography className="mt-8 font-medium tracking-tight text-center">There is no team member.</Typography>
							</motion.div>
						) : (
							<Box className="flex justify-center items-center space-x-8">
								<form className="space-x-8 flex justify-between items-center" onSubmit={handleSubmit(onSubmit)}>
									<StyledInput
										name="email"
										label=""
										placeHolder={"Please input team member's email"}
										// disabled={isLoading}
										control={emailControl}
										errors={emailErrors}
										formState={formState}
									/>
									<Button color="cta" disabled={_.isEmpty(emailDirtyFields) /*isLoading ||*/ || !emailIsValid} type="submit" className="mt-20">
										Add
									</Button>
								</form>
							</Box>
						)
					) : (
						<motion.div initial={{opacity: 0, y: 40}} animate={{opacity: 1, y: 0, transition: {delay: 0.2}}}>
							<Typography color="error" className="mt-8 font-medium tracking-tight text-center">
								Error occured while fetching. {fetchingTeamDataError.status && `(${fetchingTeamDataError.status})`}
							</Typography>
						</motion.div>
					)}
				</>
			)}
		</Paper>
	);
};

export const TeamCell = ({totalSize, row, refetchData}) => {
	return (
		<>
			<PopupState variant="popover" popupId="demo-popup-popover">
				{(popupState) => (
					<>
						<div>
							<Tooltip
								title={totalSize > 0 ? `+${totalSize} Members` : 'No Team'}
								sx={{
									':hover': {
										cursor: 'pointer',
									},
								}}
								{...bindTrigger(popupState)}
							>
								<AvatarGroup total={totalSize > 0 ? totalSize : 0} className="m-0 p-0" style={{display: 'flex', justifyContent: 'center'}}>
									{totalSize <= 0 ? (
										<Avatar>
											<PeopleSharpIcon />
										</Avatar>
									) : (
										Array.from(
											{
												length: totalSize ? (totalSize > 2 ? 2 : totalSize) : 0,
											},
											(_, key) => {
												return (
													<Avatar sx={{background: '#444'}} key={key}>
														<PeopleSharpIcon />
													</Avatar>
												);
											},
										)
									)}
								</AvatarGroup>
							</Tooltip>
							<Popover
								{...bindPopover(popupState)}
								anchorOrigin={{
									vertical: 'bottom',
									horizontal: 'center',
								}}
								transformOrigin={{
									vertical: 'top',
									horizontal: 'center',
								}}
								className="p-0"
							>
								<TeamEditPanel ownerInfo={row} refetchData={refetchData}></TeamEditPanel>
							</Popover>
						</div>
					</>
				)}
			</PopupState>
		</>
	);
};

export const PaymentMethodCell = ({row}) => {
	const {card_type, payment_method} = row.original;
	const splittedNumber = payment_method.split(' ')[3];
	return (
		<Box className="flex items-center space-x-10">
			<img src={`/assets/afterlib/images/payment-cards/${card_type}.svg`} />
			<span>• • • • {splittedNumber}</span>
		</Box>
	);
};
export const StatusCell = ({variant, children}) => {
	const StatusTag = styled(Box)(({theme, variant}) => ({
		padding: '0px 4px',
		display: 'inline-block',
		borderRadius: '4px',
		fontSize: '12px',
		background: '#ECEFF5',
		color: '#3E3E66',
		...(variant === 'success' && {
			background: '#E6FDF1',
			color: theme.palette.success.main,
		}),
		...(variant === 'process' && {
			background: '#FDF3E6',
			color: '#EE8F0A',
		}),
		...(variant === 'error' && {
			background: '#FDE6E6',
			color: '#D12626',
		}),
	}));
	return (
		<StatusTag className="capitalize" variant={variant}>
			{children}
		</StatusTag>
	);
};

export const ViewFullView = ({onEditClick, onAddClick, onDeleteClick, onFinishClick, isActing, actingState, dropDownData = [], row}) => {
	const {isEditAble, isAddAble, isDeleteAble, isFinishAble} = {
		isEditAble: !!onEditClick,
		isAddAble: !!onAddClick,
		isDeleteAble: !!onDeleteClick,
		isFinishAble: !!onFinishClick,
	};

	if (isActing) {
		return (
			<Box className="flex items-center space-x-6">
				<CircularProgress size={18} color="error" />
				<Typography className="text-12">{actingState}</Typography>
			</Box>
		);
	}
	return (
		<PopupState variant="popover" popupId="demo-popup-popover">
			{(popupState) => (
				<div onClick={(e) => e.stopPropagation()}>
					<Button endIcon={<ArrowDownIcon />} {...bindTrigger(popupState)}>
						<MoreHorizOutlined />
					</Button>
					<Popover
						{...bindPopover(popupState)}
						anchorOrigin={{
							vertical: 'bottom',
							horizontal: 'center',
						}}
						transformOrigin={{
							vertical: 'top',
							horizontal: 'center',
						}}
					>
						{dropDownData &&
							dropDownData.map((_, downKey) => {
								return (
									<Box
										sx={{p: 2}}
										className="cursor-pointer hover:opacity-80"
										onClick={() => {
											popupState.close();
											_.handler();
										}}
										key={downKey}
									>
										{_.label}
									</Box>
								);
							})}
						{isEditAble && (
							<Box
								sx={{p: 2}}
								className="cursor-pointer hover:opacity-80"
								onClick={() => {
									popupState.close();
									onEditClick();
								}}
							>
								Edit
							</Box>
						)}

						{isAddAble && (
							<Box
								sx={{p: 2}}
								className="cursor-pointer hover:opacity-80"
								onClick={() => {
									popupState.close();
									onAddClick();
								}}
							>
								Add
							</Box>
						)}

						{isDeleteAble && (
							<Box
								sx={{p: 2}}
								className="cursor-pointer hover:opacity-80"
								onClick={() => {
									popupState.close();
									onDeleteClick();
								}}
							>
								Delete
							</Box>
						)}

						{isFinishAble && (
							<Box
								sx={{p: 2}}
								className="cursor-pointer hover:opacity-80"
								onClick={() => {
									popupState.close();
									onFinishClick();
								}}
							>
								Finish
							</Box>
						)}
					</Popover>
				</div>
			)}
		</PopupState>
	);
};

export const ActionMenuCell = ({row}) => {
	return (
		<PopupState variant="popover" popupId="demo-popup-popover">
			{(popupState) => (
				<div onClick={(e) => e.stopPropagation()}>
					<IconButton endIcon={<ArrowDownIcon />} {...bindTrigger(popupState)}>
						<MoreHorizOutlined />
					</IconButton>
					<Popover
						{...bindPopover(popupState)}
						anchorOrigin={{
							vertical: 'bottom',
							horizontal: 'center',
						}}
						transformOrigin={{
							vertical: 'top',
							horizontal: 'center',
						}}
					>
						<Box sx={{p: 2}}>Delete</Box>
						<Box sx={{p: 2}}>Update</Box>
					</Popover>
				</div>
			)}
		</PopupState>
	);
};
export const ActionMenuCellKeyword = ({row}) => {
	const [deleteKeyword, {isSuccess, isError, error, isLoading}] = useDeleteKeywordMutation();

	const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

	if (isLoading) {
		return (
			<Box className="flex items-center space-x-6">
				<CircularProgress size={18} color="error" />
				<Typography className="text-12">Deleting</Typography>
			</Box>
		);
	}
	return (
		<PopupState variant="popover" popupId="demo-popup-popover">
			{(popupState) => (
				<div onClick={(e) => e.stopPropagation()}>
					<Button endIcon={<ArrowDownIcon />} {...bindTrigger(popupState)}>
						<MoreHorizOutlined />
					</Button>
					<Popover
						{...bindPopover(popupState)}
						anchorOrigin={{
							vertical: 'bottom',
							horizontal: 'center',
						}}
						transformOrigin={{
							vertical: 'top',
							horizontal: 'center',
						}}
					>
						<Box sx={{p: 2}} className="cursor-pointer hover:opacity-80" onClick={() => setIsDeleteDialogOpen(true)}>
							Delete
						</Box>
						{isDeleteDialogOpen && (
							<AlertDialog
								title="Really?"
								message="Are you sure to delete a keyword?"
								confirmText="Delete"
								cancelText="Cancel"
								onConfirm={() => {
									deleteKeyword(row.id);
									setIsDeleteDialogOpen(false);
									popupState.close();
								}}
								onCancel={() => {
									setIsDeleteDialogOpen(false);
									popupState.close();
								}}
								isOpen={true}
							></AlertDialog>
						)}
					</Popover>
				</div>
			)}
		</PopupState>
	);
};

export const TechnologiesListCell = ({row}) => {
	const technologies = row?.technologySlugs ?? [];
	return !technologies || technologies.length ? (
		<StyledTooltip
			title={
				<span>
					{technologies.map((tech, index) => (
						<div key={index}>{tech}</div>
					))}
				</span>
			}
			placement="bottom"
		>
			<div>
				{technologies[0] ? (
					<div>
						{technologies[0]} {technologies.length > 1 && ` +${technologies.length - 1}`}
					</div>
				) : (
					<StatusCell variant="error">none</StatusCell>
				)}
			</div>
		</StyledTooltip>
	) : (
		<StatusCell variant="error">none</StatusCell>
	);
};
