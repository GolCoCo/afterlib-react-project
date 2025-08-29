import React, {useMemo, useEffect, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {Box, Typography, LinearProgress, Button, Paper, styled} from '@mui/material';
import StyledPagination from 'app/shared-components/StyledPagination';
import {selectAdminActivtyLogs, setPage, setSearch, setSortDirection, setSortBy} from '../../store/adminActivityLogSlice';
import {useGetNotificationsQuery} from '../../api';
import {SeachBarWithDebounce} from '../../components/SearchBar';
import Divider from '@mui/material/Divider';
import {PlusIcon} from 'app/shared-components/svgs';
import ReactTable, {ReactTableSkelton} from 'app/shared-components/ReactTable';
import moment from 'moment';
import {ViewFullView} from '../../components/TableComponents';
import {useGetAdminActivityLogsQuery, useDeleteAdminActivityLogMutation, adminPanelApi} from '../../api';
import {useSnackbar} from 'notistack';
// import NotificationListFilterBar from "./FilterBar";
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
	const dispatch = useDispatch();
	const {enqueueSnackbar} = useSnackbar();

	const {search, page, sortBy, sortDirection} = useSelector(selectAdminActivtyLogs);

	const {
		data: adminAcitivityLogsData,
		isLoading,
		isFetching,
		isError,
		refetch: refetchAdminAcitivityLogs,
	} = useGetAdminActivityLogsQuery({
		searchText: search,
		page: page,
		sortBy,
		sortDirection,
	});

	const pageCount = Math.floor((adminAcitivityLogsData?.filteredAdminActivityLogCount || 1) / 20);

	const [deleteDialog, setDeleteDialog] = useState({
		open: false,
		data: null,
	});

	useEffect(() => {
		refetchAdminAcitivityLogs();
	}, [refetchAdminAcitivityLogs]);
	useEffect(() => {
		isError && adminPanelApi.util.resetApiState();
	}, [isError]);
	// useEffect(() => {
	//   if (isDeleteSucceed && deleteStatus === "fulfilled") {
	//     enqueueSnackbar("Successfully deleted", { variant: "success" });
	//   }
	//   if (isDeleteFailed) {
	//     enqueueSnackbar("Operation failed", { variant: "error" });
	//   }
	// }, [isDeleteSucceed, isDeleting, isDeleteFailed, deleteError, deleteStatus]);

	const handleSearch = (e) => {
		dispatch(setSearch(e.target.value));
	};

	const columns = useMemo(
		() => [
			{
				Header: 'User',
				className: '',
				id: 'email',
				disableSorting: true,
				accessor: (row) => row?.admin?.email,
				Cell: ({value}) => {
					return value;
				},
			},
			{
				Header: 'Action',
				className: '',
				accessor: 'action',
				disableSorting: true,
				Cell: ({value}) => <span>{value}</span>,
			},
			{
				Header: 'Description',
				accessor: 'description',
				className: 'w-3/6',
				disableSorting: true,
				Cell: ({value}) => <span>{value}</span>,
			},
			{
				Header: 'IP Address',
				accessor: 'ipAddress',
				disableSorting: true,
				Cell: ({value}) => <span>{value}</span>,
			},
			{
				Header: 'Performed At',
				className: 'w-max',
				accessor: 'createdAt',
				disableSorting: true,
				Cell: ({value}) => <>{value && moment(value).format('DD MMM YYYY - hh:mm:ss')}</>,
			},
			// {
			//   Header: "Actions",
			//   accessor: "",
			//   className: "w-96",
			//   disableSorting: true,
			//   Cell: ({ row }) => <ViewFullView onDeleteClick={() => alert(row)} />,
			// },
		],
		[adminAcitivityLogsData],
	);

	return (
		<>
			{isFetching && (
				<Box className="pt-2 pb-10">
					<LinearProgress color="primary" />
				</Box>
			)}

			{/* {deleteDialog &&
        deleteDialog.data &&
        deleteDialog.data.id &&
        deleteDialog.open && (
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
        )} */}
			<Paper className="shadow-0 rounded-8 border-1 pt-5 pb-10">
				<Box className="flex justify-between items-center p-12 border-b-1">
					<Typography className="text-18 font-bold">Admin Activity Logs</Typography>
					<Box className="flex space-x-10 items-center">
						{/* <Button
              className="mr-10"
              endIcon={<PlusIcon />}
              variant="contained"
              color="cta"
              onClick={handleAddNewNotification}
            >
              New Notification
            </Button> */}
					</Box>
				</Box>

				<Box className="flex justify-between items-center px-12 py-5">
					<Box className="flex space-x-10 items-center">
						<SeachBarWithDebounce handleSearch={handleSearch} />
						<Divider orientation="vertical" flexItem />
						{/* <NotificationListFilterBar /> */}
					</Box>
				</Box>

				{/* table */}

				<Box className="border-t-1 border-b-1">
					{isLoading || isFetching ? (
						<ReactTableSkelton />
					) : (
						<ReactTable
							data={adminAcitivityLogsData?.adminActivityLogs || []}
							columns={columns}
							headerSticky
							sortBy={sortBy}
							sortDirection={sortDirection}
							setSortBy={setSortBy}
							setSortDirection={setSortDirection}
						/>
					)}
					{!isLoading && !isFetching && adminAcitivityLogsData?.adminActivityLogs.length === 0 && (
						<Box style={{height: '70vh'}} className="flex items-center justify-center">
							<Typography className="font-medium">No logs found</Typography>
						</Box>
					)}
					{!isLoading && !isFetching && !Boolean(adminAcitivityLogsData) && (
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
