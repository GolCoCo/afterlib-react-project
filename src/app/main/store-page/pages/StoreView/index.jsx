import {Box, styled, Grid, Skeleton, Paper, Typography} from '@mui/material';
import FusePageSimple from '@fuse/core/FusePageSimple';
import React, {useEffect, useState} from 'react';
import StoreViewHeader, {StoreViewHeaderSkeleton} from './StoreViewHeader';
import StoreFilter from './StoreFilters';
import RevenueChart from './RevenueChart';
import TotalSalesChart from './TotalSalesChart';
import UniqueProductChart from './UniqueProductChart';
import SoldProductListing from './SoldProductListing';
import {useGetStoreReportQuery} from '../../api';
import {useParams} from 'react-router-dom';
import {selectStoreData} from '../../store/storeSlice';
import {useDispatch, useSelector} from 'react-redux';
import {useSnackbar} from 'notistack';
import {setBreadcrumbs} from 'app/store/fuse/breadcrumbsSlice';
import StyledStoreHeader from 'app/shared-components/StyledStoreHeader';

const Root = styled(FusePageSimple)(({theme}) => ({
	'& .FusePageSimple-header': {
		backgroundColor: theme.palette.background.paper,
		borderBottomWidth: 1,
		borderStyle: 'solid',
		borderColor: theme.palette.divider,
	},
	'& .FusePageSimple-toolbar': {},
	'& .FusePageSimple-content': {},
	'& .FusePageSimple-sidebarHeader': {},
	'& .FusePageSimple-sidebarContent': {},
}));

export default function StoreView() {
	const dispatch = useDispatch();
	const {shopifyId, storeId, storeName} = useParams();
	const [storeViewDetail, setStoreViewDetail] = useState({});
	const {dateRange, timezone} = useSelector(selectStoreData);
	const {enqueueSnackbar} = useSnackbar();

	const {data, isLoading, isSuccess, isError, error} = useGetStoreReportQuery({shopifyId, storeId, timezone, dateRange});

	// bread crumbs states
	const breadCrumbs = [
		{
			id: 1,
			name: 'Stores Library',
			path: '/store/store-list',
			type: 'redirect',
			onClick: () => {},
			isCurrentPage: false,
		},
		{
			id: 2,
			name: storeName || 'store',
			path: '/store/store-list',
			type: 'onClick',
			onClick: () => {},
			isCurrentPage: true,
		},
	];

	useEffect(() => {
		if (data !== undefined && isSuccess) {
			setStoreViewDetail(data.data);
		}
	}, [data]);

	useEffect(() => {
		if (isError) {
			error?.data?.message &&
				enqueueSnackbar(error?.data?.message, {
					variant: 'error',
				});
		}
	}, [isError]);

	useEffect(() => {
		dispatch(setBreadcrumbs(breadCrumbs));
	}, []);

	return (
		<Root
			content={
				<Box className="w-full">
					{isLoading ? <StoreViewHeaderSkeleton /> : <StoreViewHeader storeViewDetail={storeViewDetail} />}
					<StoreFilter />
					<RevenueChart charts={storeViewDetail.charts} />
					<Grid container spacing={2} className="px-32">
						<Grid item md={6}>
							<TotalSalesChart charts={storeViewDetail.charts} />
						</Grid>
						<Grid item md={6}>
							<UniqueProductChart charts={storeViewDetail?.charts} />
						</Grid>
					</Grid>
					{storeViewDetail?.table?.length <= 0 ? (
						<StyledStoreHeader className="px-32 py-16 w-full">
							<Paper className="shadow-0 rounded-8 border-1 ">
								<Box className={'flex items-center justify-center min-h-80'}>
									<Typography className="text-18 font-bold leading-4 border-gray-200">No Sold Products Found</Typography>
								</Box>
							</Paper>
						</StyledStoreHeader>
					) : (
						<SoldProductListing isLoading={isLoading} tableData={storeViewDetail?.table || []} />
					)}
				</Box>
			}
			scroll="content"
		/>
	);
}
