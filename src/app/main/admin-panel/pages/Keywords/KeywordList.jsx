import {Box, Button, LinearProgress, Paper, Typography, styled} from '@mui/material';
import React, {useEffect, useMemo, useState} from 'react';
import {SeachBarWithDebounce} from '../../components/SearchBar';
import {PlusIcon} from 'app/shared-components/svgs';
import ReactTable, {ReactTableSkelton} from 'app/shared-components/ReactTable';
import StyledPagination from 'app/shared-components/StyledPagination';
import HighlightOffIcon from '@mui/icons-material/HighlightOff';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import moment from 'moment';
import {useDispatch, useSelector} from 'react-redux';
import {selectKeywords, setSearch, setPage, setSortBy, setSortDirection} from '../../store/keywordSlice';
import NewKeywordDialog from './NewKeywordDialog';
import EditKeywordDialog from './EditKeywordDialog';
import ReactCountryFlag from 'react-country-flag';
import {ViewFullView} from '../../components/TableComponents';
import {useGetKeywordsQuery, useDeleteKeywordMutation} from '../../api';
import Divider from '@mui/material/Divider';
import KeywordListFilterBar from './FilterBar';
import AlertDialog from 'app/shared-components/AlertDialog';
import {useSnackbar} from 'notistack';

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

export default function KeywordList() {
	const {search, page, sortBy, sortDirection, countries, status, startedAt} = useSelector(selectKeywords);
	const {
		data: keywords,
		isLoading,
		isFetching,
	} = useGetKeywordsQuery({
		searchText: search,
		page: page,
		sortBy,
		sortDirection,
		countries,
		status,
		startedAt,
	});

	const {enqueueSnackbar} = useSnackbar();

	const [deleteKeyword, {isSuccess: isDeleteSucceed, isError: isDeleteFailed, status: deleteStatus, error, isLoading: isDeleting}] =
		useDeleteKeywordMutation();

	useEffect(() => {
		if (isDeleteSucceed && deleteStatus === 'fulfilled') {
			enqueueSnackbar('Successfully deleted', {variant: 'success'});
		}
		if (isDeleteFailed) {
			enqueueSnackbar('Operation failed', {variant: 'error'});
		}
	}, [isDeleteSucceed, isDeleting, isDeleteFailed, error, deleteStatus]);

	const dispatch = useDispatch();
	const [open, setOpen] = useState(false);
	const [deleteDialog, setDeleteDialog] = useState({
		open: false,
		data: null,
	});
	const [editDialog, setEditDialog] = useState({
		open: false,
		data: null,
	});

	const handleClickOpen = () => {
		setOpen(true);
	};

	const handleCloseDialog = () => {
		setOpen(false);
	};
	const handleSearch = (e) => {
		dispatch(setSearch(e.target.value));
	};

	const handleDeleteKeyword = (row) => {
		setDeleteDialog({
			open: true,
			data: row.original,
		});
	};

	const handleEditKeyword = (row) => {
		setEditDialog({
			open: true,
			data: row.original,
		});
	};

	const handleCloseEditDialog = (row) => {
		setEditDialog({
			open: false,
			data: null,
		});
	};

	const pageCount = Math.floor((keywords?.pages || 1) / 20);

	const columns = useMemo(
		() => [
			{
				Header: 'TranslateID',
				className: '',
				accessor: 'translateId',
				Cell: ({value}) => <span>{value}</span>,
			},
			{
				Header: 'Keyword',
				className: '',
				accessor: 'searchTerm',
				Cell: ({value}) => <span>{value}</span>,
			},
			{
				Header: 'Country',
				className: '',
				accessor: 'keywCountry',
				disableSorting: true,
				Cell: ({value}) => (
					<Box className="flex space-x-4">
						<ReactCountryFlag
							countryCode={value}
							aria-label={value.toUpperCase()}
							title={value.toUpperCase()}
							svg
							style={{
								width: '16px',
								height: '16px',
								marginRight: '5px',
							}}
						/>
						<Typography className="text-12 font-medium">{value}</Typography>
					</Box>
				),
			},
			{
				Header: 'Result Collected',
				className: '!text-center',
				accessor: 'resultsCollected',
				Cell: ({value}) => <span>{value}</span>,
			},
			{
				Header: 'Total Results',
				className: '!text-center',
				accessor: 'resultsTotal',
				Cell: ({value}) => <span>{value}</span>,
			},
			{
				Header: 'Crawled',
				className: '!text-center',
				accessor: 'amountCrawled',
				Cell: ({value}) => <span>{value}</span>,
			},
			{
				Header: 'Status',
				className: '',
				accessor: 'status',
				disableSorting: true,
				Cell: ({value}) => <span>{value}</span>,
			},
			{
				Header: 'Deleted',
				className: '',
				accessor: 'deleted',
				Cell: ({value}) => (
					<Box className="flex justify-start" style={{display: 'flex', justifyContent: 'center'}}>
						{value ? (
							<IconWrapper variant="success">
								<CheckCircleOutlineIcon />
							</IconWrapper>
						) : (
							<IconWrapper variant="error">
								<HighlightOffIcon />
							</IconWrapper>
						)}
					</Box>
				),
			},
			{
				Header: 'Started at',
				className: '',
				accessor: 'botStartedAt',
				Cell: ({value}) => <>{moment(value).format('D MMM YYYY')}</>,
			},
			{
				Header: 'Actions',
				className: 'w-96',
				accessor: '',
				disableSorting: true,
				Cell: ({row}) => (
					<ViewFullView
						// onEditClick={() => handleEditKeyword(row)}
						onDeleteClick={() => handleDeleteKeyword(row)}
					/>
				),
			},
		],
		[keywords],
	);

	return (
		<>
			{open && <NewKeywordDialog open={open} handleClose={handleCloseDialog} />}
			{editDialog && editDialog.data && editDialog.open && (
				<EditKeywordDialog open={true} handleClose={handleCloseEditDialog} data={editDialog.data} />
			)}
			{deleteDialog && deleteDialog.data && deleteDialog.data.id && deleteDialog.open && (
				<AlertDialog
					title="Really?"
					message="Are you sure to delete a keyword?"
					confirmText="Delete"
					cancelText="Cancel"
					onConfirm={() => {
						deleteKeyword(deleteDialog.data.id);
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
				<Box className="flex justify-between items-center p-12 border-b-1">
					<Typography className="text-18 font-bold">Keywords list</Typography>
					<Box className="flex space-x-10 items-center">
						{/* <Button
              className="mr-10"
              endIcon={<PlusIcon />}
              variant="contained"
              color="cta"
              onClick={handleClickOpen}
            >
              New Keyword
            </Button> */}
					</Box>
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

						<KeywordListFilterBar />
					</Box>
				</Box>
				{/* table */}

				<Box className="border-t-1 border-b-1">
					{isLoading || isFetching ? (
						<ReactTableSkelton />
					) : (
						<ReactTable
							data={keywords?.collectionKeywords || []}
							columns={columns}
							headerSticky
							sortBy={sortBy}
							sortDirection={sortDirection}
							setSortBy={setSortBy}
							setSortDirection={setSortDirection}
						/>
					)}
					{!isLoading && !isFetching && keywords?.collectionKeywords.length === 0 && (
						<Box style={{height: '70vh'}} className="flex items-center justify-center">
							<Typography className="font-medium">No keywords found</Typography>
						</Box>
					)}
					{!isLoading && !isFetching && !Boolean(keywords) && (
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
