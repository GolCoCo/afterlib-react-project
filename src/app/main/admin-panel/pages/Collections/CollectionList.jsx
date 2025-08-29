import {Box, Button, LinearProgress, Paper, Typography, styled} from '@mui/material';
import React, {useMemo, useState, useEffect} from 'react';
import {SeachBarWithDebounce} from '../../components/SearchBar';
import {PlusIcon} from 'app/shared-components/svgs';
import ReactTable, {ReactTableSkelton} from 'app/shared-components/ReactTable';
import StyledPagination from 'app/shared-components/StyledPagination';
import {useDispatch, useSelector} from 'react-redux';
import {setSearch, setPage, setSortBy, setSortDirection} from '../../store/collectionSlice';
import NewCollectionDialog from './NewCollectionDialog';
import {TechnologiesListCell, ViewFullView} from '../../components/TableComponents';
import {selectCollection} from '../../store/collectionSlice';
import {useGetCollectionsQuery} from '../../api';
import EditSiteDialog from './EditSiteDialog';
import Divider from '@mui/material/Divider';
import CollectionListFilterBar from './FilterBar';
import AlertDialog from 'app/shared-components/AlertDialog';
import {useSnackbar} from 'notistack';
import {useDeleteSiteMutation} from '../../api';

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

export default function CollectionList() {
	const {search, page, sortBy, sortDirection, siteStatuses, techSlugs} = useSelector(selectCollection);
	const {
		data: collections,
		isLoading,
		isSuccess,
		isError,
		error,
		isFetching,
	} = useGetCollectionsQuery({
		searchText: search,
		page,
		sortBy,
		sortDirection,
		status: siteStatuses,
		techSlugs,
	});
	const dispatch = useDispatch();

	const {enqueueSnackbar} = useSnackbar();

	const [
		deleteSite,
		{isSuccess: isDeleteSucceed, isError: isDeleteFailed, status: deleteStatus, error: deleteError, isLoading: isDeleting},
	] = useDeleteSiteMutation();

	useEffect(() => {
		if (isDeleteSucceed && deleteStatus === 'fulfilled') {
			enqueueSnackbar('Successfully deleted', {variant: 'success'});
		}
		if (isDeleteFailed) {
			enqueueSnackbar('Operation failed', {variant: 'error'});
		}
	}, [isDeleteSucceed, isDeleting, isDeleteFailed, deleteError, deleteStatus]);

	const [open, setOpen] = useState(false);
	const [openEditDialog, setOpenEditDialog] = useState({
		open: false,
		data: null,
	});
	const [deleteDialog, setDeleteDialog] = useState({
		open: false,
		data: null,
	});

	const handleOpenEditDialog = (data) => {
		setOpenEditDialog({
			open: true,
			data: data.original,
		});
	};
	const handleCloseEditDialog = (data) => {
		setOpenEditDialog({
			open: false,
			data: null,
		});
	};

	const handleClickOpen = () => {
		setOpen(true);
	};

	const handleCloseDialog = () => {
		setOpen(false);
	};

	const handleSearch = (e) => {
		dispatch(setSearch(e.target.value));
	};

	const handleDeleteCollection = (row) => {
		setDeleteDialog({
			open: true,
			data: row.original,
		});
	};
	const columns = useMemo(
		() => [
			{
				Header: 'Site Domain',
				accessor: 'siteDomain',
				className: 'w-1/6',
				Cell: ({value}) => <span>{value}</span>,
			},
			{
				Header: 'Shopify theme',
				accessor: 'shopifyTheme',
				className: 'w-3/6',
				Cell: ({value}) => (value ? <span>{value}</span> : '-'),
			},
			{
				Header: 'Status',
				className: '',
				accessor: 'siteStatus',
				disableSorting: true,
				Cell: ({value}) => <span>{value}</span>,
			},
			{
				Header: 'Technologies',
				className: '',
				accessor: 'technologies',
				disableSorting: true,
				Cell: ({row}) => <TechnologiesListCell row={row.original} />,
			},
			{
				Header: 'Actions',
				className: 'w-96',
				accessor: '',
				disableSorting: true,
				Cell: ({row}) => (
					<ViewFullView
						onEditClick={() => handleOpenEditDialog(row)}
						// onDeleteClick={() => handleDeleteCollection(row)}
					/>
				),
			},
		],
		[collections],
	);

	const pageCount = Math.floor(collections?.pages / 20 || 10);

	return (
		<>
			{open && <NewCollectionDialog open={open} handleClose={handleCloseDialog} />}
			{openEditDialog.open && <EditSiteDialog open={openEditDialog.open} handleClose={handleCloseEditDialog} data={openEditDialog.data} />}
			{deleteDialog && deleteDialog.data && deleteDialog.data.id && deleteDialog.open && (
				<AlertDialog
					title="Really?"
					message="Are you sure to delete a collection site?"
					confirmText="Delete"
					cancelText="Cancel"
					onConfirm={() => {
						deleteSite(deleteDialog.data);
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
			{isFetching && (
				<Box className="pt-2 pb-10">
					<LinearProgress color="primary" />
				</Box>
			)}

			<Paper className="shadow-0 rounded-8 border-1 pt-5 pb-10">
				{/* table header */}
				<Box className="flex justify-between items-center p-12 border-b-1">
					<Typography className="text-18 font-bold">Websites list</Typography>
					<Button className="mr-10" endIcon={<PlusIcon />} variant="contained" color="cta" onClick={handleClickOpen}>
						New site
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

						<CollectionListFilterBar />
					</Box>
				</Box>
				<Box className="border-t-1 border-b-1 p-0">
					{/* table */}
					{isFetching || isLoading ? (
						<ReactTableSkelton />
					) : (
						<ReactTable
							data={collections?.collectionSites || []}
							columns={columns}
							handleRowClick={(_, __, row) => handleOpenEditDialog(row)}
							headerSticky
							sortBy={sortBy}
							sortDirection={sortDirection}
							setSortBy={setSortBy}
							setSortDirection={setSortDirection}
						/>
					)}

					{!isLoading && !isFetching && collections?.collectionSites.length === 0 && (
						<Box style={{height: '70vh'}} className="flex items-center justify-center">
							<Typography className="font-medium">No collection sites found</Typography>
						</Box>
					)}
					{!isLoading && !isFetching && !Boolean(collections?.collectionSites) && (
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
