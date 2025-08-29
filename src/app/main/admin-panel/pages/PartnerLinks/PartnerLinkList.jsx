import {useDispatch} from 'react-redux';
import {selectPartnerLinks, setSortOrder, setPage, setSearch} from '../../store/partnerLinkSlice';
import {useSelector} from 'react-redux';
import {useGetPartnerLinksQuery} from '../../api';
import {Box, LinearProgress, Paper, Typography, Divider} from '@mui/material';
import ReactTable, {ReactTableSkelton} from 'app/shared-components/ReactTable';
import {useDeleteLinkMutation} from '../../api';
import {useEffect, useMemo, useState} from 'react';
import StyledPagination from 'app/shared-components/StyledPagination';
import {ViewFullView} from '../../components/TableComponents';
import PartnerLinkDialog from './PartnerLinkDialogBox';
import {SeachBarWithDebounce} from '../../components/SearchBar';
import AlertDialog from 'app/shared-components/AlertDialog';
import {useSnackbar} from 'notistack';

const PartnerLinkList = () => {
	const [deleteLink, {isSuccess, isError, error, isLoading: isDeleting, status: deletedStatus}] = useDeleteLinkMutation();
	const {enqueueSnackbar} = useSnackbar();

	const [dialogState, setDialogState] = useState({
		open: false,
		data: null,
		isEdit: true,
	});

	const [deleteDialogState, setDeleteDialogState] = useState({
		open: false,
		data: null,
	});

	const dispatch = useDispatch();

	const {search, page, sortOrder} = useSelector(selectPartnerLinks);

	const {
		data: partnerLinks,
		isLoading,
		isFetching,
	} = useGetPartnerLinksQuery({
		linkFilter: search,
		page: page,
		pageSize: 20,
		sortOrder,
	});

	useEffect(() => {
		return () => {
			dispatch(setSearch(''));
		};
	}, []);

	useEffect(() => {
		if (isSuccess && deletedStatus === 'fulfilled') {
			enqueueSnackbar('Partner link is deleted successfully', {
				variant: 'success',
			});
		}
		if (isError && deletedStatus === 'fulfilled') {
			enqueueSnackbar(error?.message ?? 'Operation failed', {variant: 'error'});
		}
	}, [isSuccess, deletedStatus, isError, error]);

	const columns = useMemo(
		() => [
			{
				Header: 'Name',
				accessor: '',
				className: 'w-1/6',
				disableSorting: true,
				Cell: ({row}) => (
					<>
						{Boolean(row.original.firstName) || Boolean(row.original.lastName) ? (
							<span>
								{row.original.firstName || ''} {row.original.lastName || ''}
							</span>
						) : Boolean(row.original.custom_firstName) || Boolean(row.original.custom_lastName) ? (
							<span>
								{row.original.custom_firstName || ''} {row.original.custom_lastName || ''}
							</span>
						) : (
							<span className="italic">none</span>
						)}
					</>
				),
			},
			{
				Header: 'Email',
				accessor: '',
				disableSorting: true,
				Cell: ({row}) => (
					<>
						{Boolean(row.original.email) ? (
							<span>{row.original.email || ''} </span>
						) : Boolean(row.original.custom_email) ? (
							<span>{row.original.custom_email || ''} </span>
						) : (
							<span className="italic">none</span>
						)}
					</>
				),
			},
			{
				Header: 'Code',
				className: 'w-3/6',
				accessor: 'link',
				disableSorting: true,
				Cell: ({value}) => <span>{value}</span>,
			},
			{
				Header: 'Actions',
				className: 'w-96',
				accessor: 'id',
				disableSorting: true,
				Cell: ({row}) => (
					<ViewFullView
						onEditClick={() => {
							handleEdit(row);
						}}
						onAddClick={() => {
							handleAdd(row);
						}}
						onDeleteClick={() => {
							handleDelete(row);
						}}
						isActing={isDeleting}
						actingState={'Deleting'}
						row={row}
					/>
				),
			},
		],
		[partnerLinks],
	);

	const handleEdit = (row) => {
		setDialogState({
			open: true,
			data: row.original,
			isEdit: true,
		});
	};

	const handleAdd = (row) => {
		setDialogState({
			open: true,
			data: row.original,
			isEdit: false,
		});
	};
	const handleDelete = (row) => {
		setDeleteDialogState({
			open: true,
			data: row,
		});
	};

	const handleCloseDialogBox = () => {
		setDialogState({open: false, data: null});
	};

	const handleSearch = (e) => {
		dispatch(setSearch(e.target.value));
	};

	const pageCount = Math.floor((partnerLinks?.linksCount || 1) / 20);

	return (
		<>
			{isFetching && (
				<Box className="pt-2 pb-10">
					<LinearProgress color="primary" />
				</Box>
			)}
			{deleteDialogState.open && deleteDialogState.data && (
				<AlertDialog
					title="Really?"
					message="Are you sure to delete a keyword?"
					confirmText="Delete"
					cancelText="Cancel"
					onConfirm={() => {
						deleteLink(deleteDialogState.data.original.id);
						if (deleteDialogState.closePopup) deleteDialogState.closePopup();
						setDeleteDialogState({
							open: false,
							data: null,
						});
					}}
					onCancel={() => {
						if (deleteDialogState.closePopup) deleteDialogState.closePopup();
						setDeleteDialogState({
							open: false,
							data: null,
						});
					}}
					isOpen={true}
				></AlertDialog>
			)}
			<Paper className="shadow-0 rounded-8 border-1 pt-5 pb-10">
				<Box className="flex justify-between items-center p-12 border-b-1">
					<Typography className="text-18 font-bold">PartnerLink List</Typography>
				</Box>

				<Box className="flex justify-between items-center px-12 py-5">
					<Box className="flex space-x-10 items-center">
						<SeachBarWithDebounce handleSearch={handleSearch} />
						<Divider orientation="vertical" flexItem />
					</Box>
				</Box>

				{dialogState.open && <PartnerLinkDialog state={dialogState} handleClose={handleCloseDialogBox} />}
				<Box className="border-t-1 border-b-1">
					{isLoading ? (
						<ReactTableSkelton />
					) : (
						<ReactTable
							data={partnerLinks?.links || []}
							columns={columns}
							headerSticky
							sortBy={'link'}
							sortDirection={sortOrder}
							setSortBy={() => {}}
							setSortDirection={setSortOrder}
						/>
					)}
					{!isLoading && !isFetching && partnerLinks?.links.length === 0 && (
						<Box style={{height: '70vh'}} className="flex items-center justify-center">
							<Typography className="font-medium">No Partner Links found</Typography>
						</Box>
					)}
					{!isLoading && !isFetching && !Boolean(partnerLinks) && (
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
};

export default PartnerLinkList;
