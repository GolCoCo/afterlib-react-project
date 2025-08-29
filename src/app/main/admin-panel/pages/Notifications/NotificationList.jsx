import React, {useMemo, useEffect, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {Box, Typography, LinearProgress, Button, Paper, styled} from '@mui/material';
import StyledPagination from 'app/shared-components/StyledPagination';
import {selectNotification, setPage, setSearch, setSortDirection, setSortBy} from '../../store/notificationSlice';
import {useGetNotificationsQuery} from '../../api';
import {SeachBarWithDebounce} from '../../components/SearchBar';
import Divider from '@mui/material/Divider';
import {PlusIcon} from 'app/shared-components/svgs';
import ReactTable, {ReactTableSkelton} from 'app/shared-components/ReactTable';
import moment from 'moment';
import NotificationsActiveIcon from '@mui/icons-material/NotificationsActive';
import NotificationsPausedIcon from '@mui/icons-material/NotificationsPaused';
import {ViewFullView} from '../../components/TableComponents';
import EditNotificationDialog from './EditNotificationDialog';
import AddNotificationDialog from './AddNotificationDialog';
import {useFinishNotificationMutation, useDeleteNotificationMutation} from '../../api';
import {useSnackbar} from 'notistack';
import NotificationListFilterBar from './FilterBar';
import AlertDialog from 'app/shared-components/AlertDialog';

const IconWrapper = styled(Box)(({theme, variant}) => ({
	svg: {
		...{
			fill: theme.palette.text.secondary,
		},
		...(variant === 'success' && {
			fill: theme.palette.success.main,
		}),
		...(variant === 'error' && {
			fill: theme.palette.error.main,
		}),
	},
}));

export default function NotificationList({response}) {
	const [finishNotification, {data, isSuccess, isError, isLoading: isFinishing, status: finishedStatus, error}] =
		useFinishNotificationMutation();

	const [
		deleteNotification,
		{isSuccess: isDeleteSucceed, isError: isDeleteFailed, status: deleteStatus, error: deleteError, isLoading: isDeleting},
	] = useDeleteNotificationMutation();

	const {enqueueSnackbar} = useSnackbar();

	const {search, page, sortBy, sortDirection, status: notificationStatus, type: notificationType} = useSelector(selectNotification);
	const {
		data: notificationData,
		isLoading,
		isFetching,
		refetch: refetchNotifications,
	} = useGetNotificationsQuery({
		searchText: search,
		page: page,
		sortBy,
		sortDirection,
		status: notificationStatus,
		type: notificationType,
	});

	const pageCount = Math.floor((notificationData?.filteredNotificationsCount || 1) / 20);
	const dispatch = useDispatch();
	const [editDialog, setEditDialog] = React.useState({
		open: false,
		data: null,
	});
	const [addDialog, setAddDialog] = React.useState({
		open: false,
		data: null,
	});
	const [deleteDialog, setDeleteDialog] = useState({
		open: false,
		data: null,
	});

	useEffect(() => {
		if (isDeleteSucceed && deleteStatus === 'fulfilled') {
			enqueueSnackbar('Successfully deleted', {variant: 'success'});
		}
		if (isDeleteFailed) {
			enqueueSnackbar('Operation failed', {variant: 'error'});
		}
	}, [isDeleteSucceed, isDeleting, isDeleteFailed, deleteError, deleteStatus]);

	const handleSearch = (e) => {
		dispatch(setSearch(e.target.value));
	};

	const handleOpenEditDialog = (row) => {
		setEditDialog({
			open: true,
			data: row.original,
		});
	};

	const handleCloseEditDialog = () => {
		setEditDialog({
			open: false,
			data: null,
		});
	};

	const handleCloseAddDialog = () => {
		setAddDialog({
			open: false,
			data: null,
		});
	};

	const handleAddNewNotification = () => {
		setAddDialog({
			open: true,
			data: null,
		});
	};

	const handleFinishClick = (row) => {
		finishNotification(row.original.id);
	};

	const handleDeleteNotification = (row) => {
		setDeleteDialog({
			open: true,
			data: row.original,
		});
	};

	useEffect(() => {
		if (isSuccess && finishedStatus === 'fulfilled') {
			enqueueSnackbar('Notification is finished successfully', {
				variant: 'success',
			});
		}
		if (isError && finishedStatus === 'fulfilled') {
			enqueueSnackbar(error?.message, {variant: 'error'});
		}
	}, [isSuccess, finishedStatus, isError, error]);

	const columns = useMemo(
		() => [
			{
				Header: 'Title',
				className: '',
				accessor: 'title',
				Cell: ({value}) => <span>{value}</span>,
			},
			{
				Header: 'Content',
				className: '',
				accessor: 'message',
				Cell: ({value}) => <span>{String(value).substring(0, 100) + (value.length > 100 ? '...' : '')}</span>,
			},
			{
				Header: 'Type',
				className: '',
				accessor: 'type',
				disableSorting: true,
				Cell: ({value}) => <span>{value}</span>,
			},
			{
				Header: 'Status',
				className: 'text-center',
				accessor: 'status',
				disableSorting: true,
				Cell: ({value}) => (
					<Box className="flex justify-start">
						{value === 'ACTIVE' ? (
							<IconWrapper variant="success">
								<NotificationsActiveIcon />
							</IconWrapper>
						) : (
							<IconWrapper variant="error">
								<NotificationsPausedIcon />
							</IconWrapper>
						)}
					</Box>
				),
			},
			{
				Header: 'Created at',
				className: '',
				accessor: 'createdAt',
				Cell: ({value}) => <>{value && moment(value).format('D MMM YYYY')}</>,
			},
			{
				Header: 'Finished at',
				className: '',
				accessor: 'finishedAt',
				Cell: ({value}) => <>{value && moment(value).format('D MMM YYYY')}</>,
			},
			{
				Header: 'Actions',
				className: 'w-96',
				accessor: '',
				disableSorting: true,
				Cell: ({row}) => (
					<ViewFullView
						onEditClick={() => handleOpenEditDialog(row)}
						onDeleteClick={() => handleDeleteNotification(row)}
						onFinishClick={() => handleFinishClick(row)}
					/>
				),
			},
		],
		[notificationData],
	);

	return (
		<>
			{isFetching && (
				<Box className="pt-2 pb-10">
					<LinearProgress color="primary" />
				</Box>
			)}

			{editDialog.open && (
				<EditNotificationDialog
					open={editDialog.open}
					data={editDialog.data}
					handleClose={handleCloseEditDialog}
					refetchData={refetchNotifications}
				/>
			)}

			{addDialog.open && <AddNotificationDialog open={addDialog.open} handleClose={handleCloseAddDialog} refetchData={refetchNotifications} />}

			{deleteDialog && deleteDialog.data && deleteDialog.data.id && deleteDialog.open && (
				<AlertDialog
					title="Really?"
					message="Are you sure to delete a keyword?"
					confirmText="Delete"
					cancelText="Cancel"
					onConfirm={() => {
						deleteNotification(deleteDialog.data);
						setDeleteDialog({
							open: false,
							data: null,
						});
					}}
					onCancel={() => {
						setDeleteDialog({
							open: false,
							data: null,
						});
					}}
					isOpen={true}
				></AlertDialog>
			)}
			<Paper className="shadow-0 rounded-8 border-1 pt-5 pb-10">
				<Box className="flex justify-between items-center p-12 border-b-1">
					<Typography className="text-18 font-bold">Notification list</Typography>
					<Box className="flex space-x-10 items-center">
						<Button className="mr-10" endIcon={<PlusIcon />} variant="contained" color="cta" onClick={handleAddNewNotification}>
							New Notification
						</Button>
					</Box>
				</Box>

				<Box className="flex justify-between items-center px-12 py-5">
					<Box className="flex space-x-10 items-center">
						<SeachBarWithDebounce handleSearch={handleSearch} />
						<Divider orientation="vertical" flexItem />
						<NotificationListFilterBar />
					</Box>
				</Box>
				{/* table */}

				<Box className="border-t-1 border-b-1">
					{isLoading || isFetching ? (
						<ReactTableSkelton />
					) : (
						<ReactTable
							data={notificationData?.notifications || []}
							columns={columns}
							headerSticky
							sortBy={sortBy}
							sortDirection={sortDirection}
							setSortBy={setSortBy}
							setSortDirection={setSortDirection}
						/>
					)}
					{!isLoading && !isFetching && notificationData?.notifications.length === 0 && (
						<Box style={{height: '70vh'}} className="flex items-center justify-center">
							<Typography className="font-medium">No notifications found</Typography>
						</Box>
					)}
					{!isLoading && !isFetching && !Boolean(notificationData) && (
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
