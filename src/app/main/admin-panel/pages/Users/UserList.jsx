import React, {useEffect, useMemo, useState} from 'react';
import {PlusIcon} from 'app/shared-components/svgs';

import {AdminCell, BanCell, EmailActiveCell, FreeAccessCell, StatusCell, TeamCell, ViewFullView} from '../../components/TableComponents';
import {useGetUsersQuery, adminPanelApi} from '../../api';
import UserDialogBox from './UserDialogBox';
import moment from 'moment';
import {
	selectUsers,
	setPage,
	setSearch,
	setActiveUsers,
	setBannedUsers,
	setFreeAccessUsers,
	setAdminUsers,
	setSortBy,
	setSortDirection,
} from '../../store/userSlice';
import {useDispatch, useSelector} from 'react-redux';
import ReactTable, {ReactTableSkelton} from 'app/shared-components/ReactTable';
import StyledPagination from 'app/shared-components/StyledPagination';
import NewUserDialog from './NewUserDialog';
import {SeachBarWithDebounce} from '../../components/SearchBar';
import UserListFilterBar from './FilterBar';
import {Box, Button, LinearProgress, Paper, Typography, Divider} from '@mui/material';

export default function UserList() {
	const dispatch = useDispatch();
	const {
		joinedDateRange,
		subPlans,
		paymentMethods,
		subStatuses,
		search,
		page,
		activeUsers,
		bannedUsers,
		freeAccessUsers,
		adminUsers,
		sortBy,
		sortDirection,
	} = useSelector(selectUsers);

	let usersData = useGetUsersQuery({
		subPlan: subPlans,
		subStatus: subStatuses,
		paymentMethod: paymentMethods,
		dateRange: joinedDateRange,
		searchText: search,
		page,
		rowsPerPage: 20,
		sortBy,
		sortDirection,
	});

	const {refetch: refetchUsers} = adminPanelApi.endpoints.getUsers.useQuerySubscription({
		subPlan: subPlans,
		subStatus: subStatuses,
		paymentMethod: paymentMethods,
		dateRange: joinedDateRange,
		searchText: search,
		page,
		rowsPerPage: 20,
		sortBy,
		sortDirection,
	});

	if (!usersData.data) usersData.data = {users: []};

	const pageCount = Math.floor((usersData.data?.filteredUsersCount ?? 0) / 20);

	const [dialogState, setDialogState] = useState({
		open: false,
		data: null,
	});
	const [openDialog, setOpenDialog] = useState(false);

	const handleClickOpen = () => {
		setOpenDialog(true);
	};

	const handleCloseDialog = () => {
		setOpenDialog(false);
	};
	useEffect(() => {
		if (!usersData.data) usersData.data = {users: []};
		if (!usersData.isLoading && usersData.isSuccess) {
			//set active users
			const allActiveUsers = usersData.data.users?.filter((user) => user.emailActive).map((user) => user.id);
			dispatch(setActiveUsers(allActiveUsers));
			// set banned users
			const allBannedUsers = usersData.data.users?.filter((user) => user.banned).map((user) => user.id);
			dispatch(setBannedUsers(allBannedUsers));
			// set free access users
			const allFreeAccessUsers = usersData.data.users?.filter((user) => user.freeAccess).map((user) => user.id);
			dispatch(setFreeAccessUsers(allFreeAccessUsers));
			//set admin users
			const allAdminUsers = usersData.data.users?.filter((user) => user.isAdmin).map((user) => user.id);
			dispatch(setAdminUsers(allAdminUsers));
			if (dialogState.open && dialogState.data && dialogState.data.id) {
				const dialogUser = usersData.data.users?.filter((_) => dialogState.data.id === _.id);
				if (!dialogUser.length) {
					setDialogState({
						open: false,
						data: null,
					});
				} else {
					setDialogState(() => {
						return {
							open: true,
							data: {...dialogUser[0]},
						};
					});
				}
			}
		}
	}, [usersData]);

	const handleSearch = (e) => {
		dispatch(setSearch(e.target.value));
	};

	const columns = useMemo(() => {
		return [
			{
				Header: 'Name',
				className: '',
				accessor: 'firstName',
				disableSortBy: true,
				Cell: ({row}) => (
					<>
						{Boolean(row.original.firstName) || Boolean(row.original.lastName) ? (
							<span>
								{row.original.firstName || ''} {row.original.lastName || ''}
							</span>
						) : (
							<span className="italic">none</span>
						)}
					</>
				),
			},
			{
				Header: 'Email',
				accessor: 'email',
				className: 'w-2/6',
			},
			// {
			//   Header: "Link",
			//   className: "",
			//   accessor: "affiliateLink",
			// },
			{
				Header: 'Plan',
				className: '',
				id: 'subscriptionPlan',
				// disableSorting: true,
				accessor: (row) => row?.subscription?.subscriptionPlan,
				Cell: ({value}) => {
					return value;
				},
			},
			{
				Header: 'Teamsize',
				className: '',
				id: 'usedSeats',
				// disableSorting: true,
				accessor: (row) => row?.subscription?.usedSeats,
				Cell: ({value, row}) => {
					return <TeamCell totalSize={value} row={row.original} refetchData={refetchUsers} />;
				},
			},
			{
				Header: 'Paymethod',
				className: '',
				id: 'paymentMethod',
				// disableSorting: true,
				accessor: (row) => row?.subscription?.paymentMethod,
				Cell: ({value}) => {
					if (value) {
						return value.toLowerCase() === 'stripe' ? (
							<img alt="payment-method-logo" src="/assets/afterlib/images/payment-cards/stripe.svg" />
						) : value.toLowerCase() === 'fastspring' ? (
							<img alt="payment-method-logo" src="/assets/afterlib/images/payment-cards/fastspring.svg" />
						) : (
							value
						);
					}
					return <StatusCell variant="error">none</StatusCell>;
				},
			},
			{
				Header: 'FavAds',
				className: '',
				id: 'favoriteAds',
				accessor: (row) => row?._count?.favoriteAds,
				Cell: ({value}) => {
					if (value) {
						return <StatusCell variant="success">{value}</StatusCell>;
					}
					return <StatusCell variant="error">none</StatusCell>;
				},
			},
			{
				Header: 'Active',
				className: '',
				accessor: 'emailActive',
				Cell: ({value, row}) => <EmailActiveCell value={value} row={row.original} activeUsers={activeUsers} />,
			},
			{
				Header: 'Free',
				className: '',
				accessor: 'freeAccess',
				Cell: ({value, row}) => <FreeAccessCell value={value} row={row.original} freeAccessUsers={freeAccessUsers} />,
			},
			{
				Header: 'Ban',
				className: '',
				accessor: 'banned',
				Cell: ({value, row}) => <BanCell value={value} row={row.original} bannedUsers={bannedUsers} />,
			},
			{
				Header: 'Admin',
				className: '',
				accessor: 'isAdmin',
				Cell: ({value, row}) => <AdminCell value={value} row={row.original} adminUsers={adminUsers} />,
			},
			{
				Header: 'Joined',
				className: '',
				accessor: 'createdAt',
				Cell: ({value}) => {
					return <div>{moment(value).format('D MMM YYYY')}</div>;
				},
			},
			{
				Header: 'Last Login',
				className: '',
				accessor: 'lastLoggedInAt',
				Cell: ({value}) => {
					return <div>{moment(value).format('D MMM YYYY')}</div>;
				},
			},
			{
				Header: 'Actions',
				className: 'w-96',
				accessor: 'id',
				disableSorting: true,
				Cell: ({row}) => {
					return row.original.subscription.subscriptionPlan ? (
						<ViewFullView
							onEditClick={() => {
								handleOpenDetailBox(undefined, undefined, row);
							}}
							row={row}
						/>
					) : (
						<ViewFullView
							onEditClick={() => {
								handleOpenDetailBox(undefined, undefined, row);
							}}
							row={row}
						/>
					);
				},
			},
		];
	}, [usersData, activeUsers, bannedUsers, freeAccessUsers, adminUsers]);

	const handleOpenDetailBox = (a, b, row) => {
		setDialogState({
			open: true,
			data: row.original,
		});
	};
	const handleCloseDialogBox = () => {
		setDialogState({open: false, data: null});
	};
	return (
		<>
			{usersData.isFetching && (
				<Box className=" py-2">
					<LinearProgress color="primary" />
				</Box>
			)}
			<Paper className="shadow-0 rounded-8 border-1 pt-5 pb-10">
				{dialogState.open && <UserDialogBox state={dialogState} handleClose={handleCloseDialogBox} refetchUsers={refetchUsers} />}
				<NewUserDialog open={openDialog} handleClose={handleCloseDialog} />
				{/* Selection header */}
				<Box className="flex justify-between items-center p-12 border-b-1">
					<Typography className="text-18 font-bold">Users List</Typography>
					<Button className="mr-10" endIcon={<PlusIcon />} variant="contained" color="cta" onClick={handleClickOpen}>
						New User
					</Button>
				</Box>

				<Box className="flex justify-between items-center px-12 py-5">
					<Box className="flex space-x-10 items-center">
						<SeachBarWithDebounce handleSearch={handleSearch} />
						{/* <Button
              startIcon={<DownloadIcon />}
              variant="outlined"
              color="cta"
              onClick={saveActiveUsers}
            >
              Download table
            </Button> */}
						<Divider orientation="vertical" flexItem />

						<UserListFilterBar />
					</Box>
				</Box>

				{/* Table header */}

				<Box className="border-t-1 border-b-1">
					{usersData.isFetching ? (
						<ReactTableSkelton />
					) : (
						<ReactTable
							data={usersData.data.users}
							columns={columns}
							handleRowClick={handleOpenDetailBox}
							headerSticky
							sortBy={sortBy}
							sortDirection={sortDirection}
							setSortBy={setSortBy}
							setSortDirection={setSortDirection}
						/>
					)}
					{!usersData.isLoading && !usersData.isFetching && usersData.data.users.length === 0 && (
						<Box style={{height: '70vh'}} className="flex items-center justify-center">
							<Typography className="font-medium">No users found</Typography>
						</Box>
					)}
					{!usersData.isLoading && !usersData.isFetching && !Boolean(usersData.data.users) && (
						<Box style={{height: '70vh'}} className="flex items-center justify-center">
							<Typography className="font-medium">Request failed</Typography>
						</Box>
					)}
				</Box>
			</Paper>
			<Box className="flex justify-center">
				<StyledPagination
					count={pageCount === 0 ? 1 : pageCount}
					page={page}
					shape="rounded"
					onChange={(e, value) => dispatch(setPage(value))}
				/>
			</Box>
		</>
	);
}
