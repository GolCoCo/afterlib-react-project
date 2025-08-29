import React, {useMemo, useState, useEffect} from 'react';
import {Box, Typography} from '@mui/material';
import ReactTable, {ReactTableSkelton} from 'app/shared-components/ReactTable';
import {RedirectIcon} from 'app/shared-components/svgs';
import StyledPagination from 'app/shared-components/StyledPagination';
import {useNavigate} from 'react-router-dom';
import {useGetStoreListQuery} from '../../api';
import {useDispatch, useSelector} from 'react-redux';
import {selectStoreData, setPage} from '../../store/storeSlice';
import SentimentVeryDissatisfiedIcon from '@mui/icons-material/SentimentVeryDissatisfied';
import StoreCard from './StoreCard';

export default function StoresTable() {
	const {page} = useSelector(selectStoreData);
	const {data, isLoading, isError} = useGetStoreListQuery({page});
	const [screenWidth, setScreenWidth] = useState(window.innerWidth);
	const navigate = useNavigate();
	const dispatch = useDispatch();

	const rowClick = (row) => {
		navigate(`/store/store-view/${row?.shopify_id}/${row?.store_id}/${row?.name}`);
	};

	const handleResize = () => {
		setScreenWidth(window.innerWidth);
	};

	useEffect(() => {
		window.addEventListener('resize', handleResize);
	}, []);

	const columns = useMemo(() => [
		{
			Header: 'Store Name',
			className: '!min-w-288',
			accessor: 'name',
			Cell: ({row}) => (
				<Box>
					<Typography
						className="text-14 font-bold leading-3"
						color="text.secondary"
						onClick={() => navigate(`/store/store-view/${row?.original?.shopify_id}/${row?.original?.store_id}`)}
					>
						{row?.original?.name}
					</Typography>
					<Typography className="text-12 leading-2" color="text.primary">
						{row?.original?.myshopify_domain}
					</Typography>
					<Typography className="text-12 leading-2 flex items-center space-x-4 underline" color="text.primary">
						<RedirectIcon />
						<span>{row?.original?.store_domain}</span>
					</Typography>
				</Box>
			),
		},
		{
			Header: 'Location',
			className: '!min-w-256',
			accessor: '',
			Cell: ({row}) => (
				<Box className="flex items-center space-x-6 ">
					<img src="assets/afterlib/images/country-flags/usa.png" alt="location-flag" />
					<Typography className="text-14 leading-3" color="text.secondary">
						{row?.original?.city && `${row.original.city}, `}
						{row?.original?.province && `${row.original.province}, `}
						{row?.original?.country && `${row.original.country}`}
					</Typography>
				</Box>
			),
		},
		{
			Header: 'Products',
			className: '',
			accessor: 'published_products_count',
		},
		{
			Header: 'Collection',
			className: '',
			accessor: 'published_collections_count',
		},
		{
			Header: 'Sales today',
			className: '',
			accessor: 'd0',
		},
		{
			Header: 'Yesterday',
			className: '',
			accessor: 'd1',
		},
		{
			Header: '7 days ago',
			className: '',
			accessor: 'd7',
		},
		{
			Header: '30 days ago',
			className: '',
			accessor: 'd30',
		},
	]);

	if (!isLoading && isError) {
		return (
			<Box className="pt-16 flex items-center justify-center" style={{height: '80vh'}}>
				<Box className={'flex items-center justify-center min-h-80'}>
					<Typography className="text-18 font-bold leading-4  border-b-1 border-gray-200">Please refresh the page</Typography>
				</Box>
			</Box>
		);
	}

	return (
		<Box className="pt-16">
			{isLoading ? (
				<ReactTableSkelton />
			) : data?.data?.items?.length <= 0 ? (
				<Box className="pt-16 flex items-center justify-center" style={{height: '80vh'}}>
					<Box className={'flex items-center justify-center min-h-80'}>
						<Typography className="text-18 font-bold leading-4  border-b-1 border-gray-200">
							No store found <SentimentVeryDissatisfiedIcon />
						</Typography>
					</Box>
				</Box>
			) : screenWidth <= 767 ? (
				(data?.data?.items || []).map((store) => <StoreCard store={store} />)
			) : (
				<ReactTable
					data={data?.success ? data?.data?.items : []}
					columns={columns}
					handleRowClick={(row) => rowClick(row?.original)}
					border={true}
				/>
			)}

			{!data?.data?.items?.length <= 0 && (
				<Box className="flex justify-center my-32">
					<StyledPagination count={10} page={page} shape="rounded" onChange={(e, value) => dispatch(setPage(value))} />
				</Box>
			)}
		</Box>
	);
}
