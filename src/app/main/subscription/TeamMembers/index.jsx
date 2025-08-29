import React, {useEffect, useState} from 'react';
import {Link} from 'react-router-dom';
import {useSnackbar} from 'notistack';
import {Paper, Box, Typography, IconButton, Button, Stack, Divider} from '@mui/material';
import {PlusIcon, DeleteIcon, UserIcon} from 'app/shared-components/svgs';
import {useDeclineInvitationMutation, useDecreaseSlotsMutation, useDeleteTeamMemberMutation, useGetTeamMemberInfoQuery} from '../api';

var teamMemberData = {
	availableSeats: 5,
	usedSeats: 2,
	defaultSeats: 1,
	members: [
		{
			id: 7,
			userID: 157,
			email: 'JohnDorrian-ads-master2000@gmail.com',
			is_active: 1,
		},
		{
			id: 6,
			userID: 159,
			email: 'dream.dev1215@gmail.com',
			is_active: 0,
		},
	],
	invitations: [
		{
			id: 6,
			sender_id: '324567',
			email: 'proangel1215@gmail.com',
			status: 'PENDING',
		},
	],
};

const SingleMember = ({member, isEmpty = false, loading, showDeleteIcon = true, handleDelete}) => {
	return (
		<>
			<Stack direction={'row'} alignItems={'center'} className="mt-10 mb-10" spacing={1}>
				<UserIcon />
				<Typography color="text.primary" className="text-14 leading-4 flex items-center space-x-8">
					<span> {isEmpty ? 'Empty team slot' : member.email}</span>
				</Typography>
				{isEmpty ? (
					<Link to="/subscription/send-invite">
						<Typography color={'text.success'} className="text-14">
							Send invite
						</Typography>
					</Link>
				) : (
					<></>
				)}
				{showDeleteIcon ? (
					<IconButton disabled={loading} onClick={handleDelete}>
						<DeleteIcon />
					</IconButton>
				) : (
					<></>
				)}
			</Stack>
			<Divider />
		</>
	);
};

const SingleInvitation = ({invitation, isEmpty = false, loading, showDeleteIcon = true, handleDelete}) => {
	return (
		<>
			<Stack direction={'row'} alignItems={'center'} className="mt-10 mb-10" spacing={1}>
				<UserIcon />
				<Typography color="text.primary" className="text-14 leading-4 flex items-center space-x-8">
					<span> {isEmpty ? 'Empty team slot' : `${invitation.email}(invitation email sent)`}</span>
				</Typography>
				{isEmpty ? (
					<Link to="/subscription/send-invite">
						<Typography color={'text.success'} className="text-14">
							Send invite
						</Typography>
					</Link>
				) : (
					<></>
				)}
				{showDeleteIcon ? (
					<>
						<IconButton disabled={loading} onClick={handleDelete}>
							<DeleteIcon />
						</IconButton>
					</>
				) : (
					<></>
				)}
			</Stack>
			<Divider />
		</>
	);
};

export default function TeamMembers({subModel}) {
	const {data, refetch} = useGetTeamMemberInfoQuery();
	const [decreaseSlots, {data: decSlotData, isSuccess, isError, error}] = useDecreaseSlotsMutation();
	const [deleteTeamMember, {data: delTMData, isSuccess: isDelTMSuccess, isError: isDelTMError, error: delTMError}] =
		useDeleteTeamMemberMutation();

	const [declineInvitation, {data: decInvData, isSuccess: isDecInvSuccess, isError: isDecInvError, error: decInvError}] =
		useDeclineInvitationMutation();

	const [loading, setLoading] = useState(false);
	const [teamMemberData, setTeamMemberData] = useState(data);

	const {enqueueSnackbar} = useSnackbar();

	const handleDelete =
		(isEmpty, member = false) =>
		() => {
			setLoading(true);
			if (isEmpty) {
				decreaseSlots(1);
			} else {
				deleteTeamMember(member.id);
			}
		};

	const handleInvitationDelete =
		(isEmpty, invitation = false) =>
		() => {
			setLoading(true);
			if (isEmpty) {
				decreaseSlots(1);
			} else {
				declineInvitation(invitation.id);
			}
		};

	useEffect(() => {
		if (isSuccess) {
			decSlotData?.message &&
				enqueueSnackbar(decSlotData?.message, {
					variant: 'success',
				});
		}
		if (isError) {
			error?.data &&
				enqueueSnackbar(error?.data?.message, {
					variant: 'error',
				});
		}

		refetch();
		setLoading(false);
	}, [isSuccess, isError]);

	useEffect(() => {
		if (isDelTMSuccess) {
			delTMData?.message &&
				enqueueSnackbar(delTMData?.message, {
					variant: 'success',
				});
		}
		if (isDelTMError) {
			delTMError?.data &&
				enqueueSnackbar(delTMError?.data?.message, {
					variant: 'error',
				});
		}

		refetch();
		setLoading(false);
	}, [isDelTMSuccess, isDelTMError]);

	useEffect(() => {
		if (isDecInvSuccess) {
			decInvData?.message &&
				enqueueSnackbar(decInvData?.message, {
					variant: 'success',
				});
		}

		if (isDecInvError) {
			decInvError?.data &&
				enqueueSnackbar(decInvError?.data?.message, {
					variant: 'error',
				});
		}

		refetch();
		setLoading(false);
	}, [isDecInvSuccess, isDecInvError]);

	useEffect(() => {
		setTeamMemberData(data);
	}, [data]);

	return (
		<Paper className="rounded-8 shadow-0 border-1 p-16 my-32">
			<Typography color="text.secondary" className="text-14 font-bold leading-6 mb-16">
				Team members
			</Typography>
			{teamMemberData ? (
				<Box className="mb-16">
					{teamMemberData.members
						.filter((member) => member.isActive)
						.map((member, key) => (
							<SingleMember member={member.member} key={key} loading={loading} handleDelete={handleDelete(false, member)} />
						))}
					{teamMemberData.invitations?.map((inv, key) => (
						<SingleInvitation key={key} invitation={inv} loading={loading} handleDelete={handleInvitationDelete(false, inv)} />
					))}
					{new Array(teamMemberData.availableSeats + teamMemberData.defaultSeats - teamMemberData.usedSeats - teamMemberData.pendingInvitations)
						.fill(0)
						.map((_, key) => (
							<SingleMember
								isEmpty={true}
								key={key + teamMemberData.usedSeats}
								loading={loading}
								showDeleteIcon={!(teamMemberData.availableSeats === 0 && teamMemberData.usedSeats === 0)}
								handleDelete={handleDelete(true)}
							/>
						))}
				</Box>
			) : (
				<></>
			)}
			{subModel > 4 && (
				<Button LinkComponent={Link} to="/subscription/team-slot" startIcon={<PlusIcon />} className="text-12 font-medium">
					Add team slot
				</Button>
			)}
		</Paper>
	);
}
