import {Badge, Box, Button, LinearProgress, Paper, Typography, styled} from '@mui/material';
import React, {useMemo, useState, useEffect} from 'react';
import {SeachBarWithDebounce} from '../../components/SearchBar';
import ReactTable, {ReactTableSkelton} from 'app/shared-components/ReactTable';
import StyledPagination from 'app/shared-components/StyledPagination';
import {useDispatch, useSelector} from 'react-redux';
import {setSearch, setPage, setSortBy, setSortDirection} from '../../store/adPageSlice';
import {TechnologiesListCell, ViewFullView} from '../../components/TableComponents';
import {selectAdPage} from '../../store/adPageSlice';
import {useGetAdPagesQuery, useToggleBlockAdPageMutation, useUpdateAdPageMutation} from '../../api';
import Divider from '@mui/material/Divider';
import AlertDialog from 'app/shared-components/AlertDialog';
import {useSnackbar} from 'notistack';
import {PageNameCell} from '../../components/PageNameCell';
import {TechSlugCell} from '../../components/TechSlugCell';
import {CountryCount} from '../../../ads/components/AdCard/CardComponents';
import langToCountry from 'app/shared-components/static/default/langToCountry';
import AdsPageDialog from './AdsDialog';
import moment from 'moment';
import {AdPageEditDialog} from './AdPageEditDialog';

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

export default function AdPageList() {
	const {search, page, sortBy, sortDirection, siteStatuses, techSlugs} = useSelector(selectAdPage);
	const {
		data: adPages,
		isLoading,
		isSuccess,
		isError,
		error,
		isFetching,
		refetch: refetchAdPages,
	} = useGetAdPagesQuery({
		searchText: search,
		page,
		sortBy,
		sortDirection,
		status: siteStatuses,
		techSlugs,
	});

	const [
		toggleBlockAdPage,
		{
			isSuccess: isToggleBlockSuccess,
			isError: isToggleBlockError,
			error: toggleBlockError,
			isLoading: isToggleBlocking,
			status: toggleBlockStatus,
		},
	] = useToggleBlockAdPageMutation();

	const [toggleBlockPageDialog, setToggleBlockPageDialog] = useState({
		open: false,
		data: null,
	});

	const dispatch = useDispatch();

	const {enqueueSnackbar} = useSnackbar();

	const [open, setOpen] = useState(false);
	const [openEditDialog, setOpenEditDialog] = useState({
		open: false,
		data: null,
	});

	const [dialogState, setDialogState] = useState({
		open: false,
		data: null,
		type: 'view',
	});

	const handleOpenEditDialog = (data) => {
		setOpenEditDialog({
			open: true,
			data: data.original,
		});
	};
	const handleCloseEditDialog = () => {
		setOpenEditDialog({
			open: false,
			data: null,
		});
	};

	const handleSearch = (e) => {
		dispatch(setSearch(e.target.value));
	};
	const columns = useMemo(
		() => [
			{
				Header: 'Page',
				className: 'w-1/6',
				disableSorting: true,
				Cell: ({row}) => {
					return <PageNameCell row={row.original} style={{width: 229}} handleClickOnSavedAds={handleClickOnSavedAds} />;
				},
			},
			{
				Header: 'Technologies',
				className: 'w-2/6',
				accessor: 'technologySlugs',
				disableSorting: true,
				Cell: ({value}) => <TechSlugCell value={value} />,
			},
			{
				Header: 'Country',
				className: '',
				accessor: 'countries',
				disableSorting: true,
				Cell: ({row}) => (
					<div style={{display: 'flex', justifyContent: 'center'}}>
						<CountryCount cardData={row.original}></CountryCount>
					</div>
				),
			},
			{
				Header: 'Language',
				className: '',
				accessor: 'language',
				disableSorting: true,
				Cell: ({value}) => (
					<div style={{display: 'flex', justifyContent: 'center'}}>
						<CountryCount countries={value ? value.map((_) => langToCountry[_] ?? '') : []}></CountryCount>
					</div>
				),
			},
			{
				Header: 'Ads',
				className: '',
				accessor: 'calcInSystemAds',
				disableSorting: true,
				Cell: ({value}) => (
					<div style={{display: 'flex', justifyContent: 'center'}}>
						<Badge badgeContent={`${value}`} color={value > 0 ? 'info' : 'primary'}></Badge>
					</div>
				),
			},
			{
				Header: 'Created At',
				className: '',
				accessor: 'createdAt',
				disableSorting: true,
				Cell: ({value}) => (
					<div style={{display: 'flex', justifyContent: 'center'}}>
						<Badge badgeContent={moment(value).format('D/MM/YYYY')}></Badge>
					</div>
				),
			},
			{
				Header: 'Status',
				className: '',
				accessor: 'botWagStatus',
				disableSorting: true,
				Cell: ({value}) => (
					<div style={{display: 'flex', justifyContent: 'center'}}>
						{value != 'REMOVED_BY_ADMIN' ? (
							<Box
								sx={{
									display: 'flex',
									flexDirection: 'row',
									alignItems: 'center',
									justifyContent: 'center',
								}}
							>
								<Badge variant="dot" color="cta" />
								<Typography sx={{paddingLeft: 1}} color="#50CD89">
									Active
								</Typography>
							</Box>
						) : (
							<Box
								sx={{
									display: 'flex',
									flexDirection: 'row',
									alignItems: 'center',
									justifyContent: 'center',
								}}
							>
								<Badge variant="dot" color="error" />
								<Typography sx={{paddingLeft: 1}} color="error">
									Blocked
								</Typography>
							</Box>
						)}
					</div>
				),
			},
			{
				Header: 'Actions',
				className: 'w-96',
				accessor: '',
				disableSorting: true,
				Cell: ({row}) => (
					<ViewFullView
						dropDownData={[
							{
								label: 'Edit',
								handler: () => handleOpenEditDialog(row),
							},
							{
								label: row.original.botWagStatus != 'REMOVED_BY_ADMIN' ? 'Block Page' : 'Unblock Page',
								handler: () => {
									row.original.botWagStatus != 'REMOVED_BY_ADMIN' ? handleToggleBlockPage(row) : toggleBlockAdPage({id: row.original.pageId});
								},
							},
							{
								label: 'Manage Ads',
								handler: () => handleClickBlockOrUnBlockAds(row),
							},
						]}
					/>
				),
			},
		],
		[adPages],
	);

	const handleToggleBlockPage = (row) => {
		setToggleBlockPageDialog({
			open: true,
			data: row.original,
		});
	};

	const handleClickBlockOrUnBlockAds = (row) => {
		setDialogState({...dialogState, open: true, data: row.original});
	};

	const pageCount = Math.floor(adPages?.filteredAdPagesCount / 20 || 10);

	const handleDialogClose = () => {
		setDialogState({open: false, data: null, type: 'view'});
	};

	const handleClickOnSavedAds = (rowData) => {
		setDialogState({...dialogState, open: true, data: rowData});
	};

	return (
		<>
			{openEditDialog.open && openEditDialog.data && (
				<AdPageEditDialog
					data={openEditDialog.data}
					handleClose={handleCloseEditDialog}
					handleConfirm={() => handleCloseEditDialog()}
					submitAction={useUpdateAdPageMutation}
				></AdPageEditDialog>
			)}
			{toggleBlockPageDialog.open && toggleBlockPageDialog.data && (
				<AlertDialog
					title="Really?"
					message="Are you sure to block this page?"
					confirmText="Block"
					cancelText="Cancel"
					onConfirm={() => {
						toggleBlockAdPage({id: toggleBlockPageDialog.data.pageId});
						setToggleBlockPageDialog({
							open: false,
							data: null,
						});
					}}
					onCancel={() => {
						setToggleBlockPageDialog({
							open: false,
							data: null,
						});
					}}
					isOpen={true}
				></AlertDialog>
			)}
			{dialogState.open && dialogState.data && (
				<AdsPageDialog state={dialogState} handleClose={handleDialogClose} refreshData={refetchAdPages} />
			)}

			{isFetching && (
				<Box className="pt-2 pb-10">
					<LinearProgress color="primary" />
				</Box>
			)}

			<Paper className="shadow-0 rounded-8 border-1 pt-5 pb-10">
				{/* table header */}
				<Box className="flex justify-between items-center p-12 border-b-1">
					<Typography className="text-18 font-bold">Ad Pages List</Typography>
				</Box>

				<Box className="flex justify-between items-center px-12 py-5">
					<Box className="flex space-x-10 items-center">
						<SeachBarWithDebounce handleSearch={handleSearch} defaultValue={search} />
						<Divider orientation="vertical" flexItem />

						{/* <CollectionListFilterBar /> */}
					</Box>
				</Box>
				<Box className="border-t-1 border-b-1 p-0">
					{/* table */}
					{isFetching || isLoading ? (
						<ReactTableSkelton />
					) : (
						<ReactTable
							data={adPages?.filteredAdPages || []}
							columns={columns}
							handleRowClick={(_, __, row) => handleOpenEditDialog(row)}
							headerSticky
							sortBy={sortBy}
							sortDirection={sortDirection}
							setSortBy={setSortBy}
							setSortDirection={setSortDirection}
						/>
					)}

					{!isLoading && !isFetching && adPages?.filteredAdPages.length === 0 && (
						<Box style={{height: '70vh'}} className="flex items-center justify-center">
							<Typography className="font-medium">No ad pages found</Typography>
						</Box>
					)}
					{!isLoading && !isFetching && !Boolean(adPages?.filteredAdPages) && (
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
