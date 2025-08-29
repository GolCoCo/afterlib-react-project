import {Box, styled, Button, Grid, Paper, Typography, Skeleton} from '@mui/material';
import {ArrowBackIcon, BagIcon, DollarSignIcon, DoubleCircleIcon, RedirectIcon, SaveIcon, ShiningIcon} from 'app/shared-components/svgs';
import React from 'react';
import {useNavigate} from 'react-router-dom';
import StyledStoreHeader from 'app/shared-components/StyledStoreHeader';

export default function StoreViewHeader({storeViewDetail}) {
	const navigate = useNavigate();

	return (
		<StyledStoreHeader className="px-32 py-16 w-full">
			<Box>
				<Button startIcon={<ArrowBackIcon />} color="secondary" variant="outlined" onClick={() => navigate('/store/store-list')}>
					Back to library
				</Button>
			</Box>

			<Grid container spacing={2} className="py-16">
				<Grid item md={6}>
					<AboutStoreBar info={storeViewDetail?.info} />
				</Grid>
				<Grid item md={6}>
					<StoreStats storeViewDetail={storeViewDetail} />
				</Grid>
			</Grid>
		</StyledStoreHeader>
	);
}

const AboutStoreBar = ({info}) => {
	return (
		<Paper className="shadow-0 rounded-8 border-1 min-h-80">
			<Grid container className="flex items-center">
				<Grid item md={6} className="p-12">
					<Typography color="text.secondary" className="text-14 font-bold">
						{info?.name}
					</Typography>
					<Typography color="text.primary" className="text-10 leading-3 py-4">
						{info?.myshopify_domain}
					</Typography>
					<Typography color="text.primary" className="text-10 leading-3 font-medium underline flex items-center space-x-2">
						<RedirectIcon />
						<span>{info?.store_domain}</span>
					</Typography>
				</Grid>
				<Grid item md={6} className="border-l-1 h-full pl-10 p-12">
					<Typography className="text-14 font-medium leading-3 flex items-center space-x-2 pb-8" color="text.secondary">
						<span className="w-20 h-20 flex items-center justify-center rounded-4" sx={{bgcolor: 'background.bg_5'}}>
							<img src="/assets/afterlib/images/country-flags/usa.png" alt="usa-flag" />
						</span>
						<span>
							{info?.city && `${info.city}, `}
							{info?.province && `${info.province}, `}
							{info?.country && `${info.country}`}
						</span>
					</Typography>
					<Box className="flex items-center space-x-6">
						<DollarSignIcon />
						<Typography color="text.secondary" className="text-14 leading-4 font-medium">
							{info?.currency}
						</Typography>
						<Typography color="text.primary_30" className="text-14 leading-4">
							Store currency
						</Typography>
					</Box>
				</Grid>
			</Grid>
		</Paper>
	);
};

const StoreStats = ({storeViewDetail}) => {
	return (
		<Paper className="shadow-0 rounded-8 border-1 h-80 flex">
			<Grid container alignItems="center">
				<Grid item md={3} alignItems="center">
					<Box className="flex justify-center flex-col w-full h-full p-12 border-l-1">
						<Box className="flex items-center space-x-4 w-full">
							<DoubleCircleIcon />
							<Typography className="text-14 font-medium" color="text.primary">
								Total Sales
							</Typography>
						</Box>

						<Typography className="text-14 font-medium mt-8" color="text.secondary">
							{storeViewDetail?.stats?.revenue && `$ ${storeViewDetail?.stats?.revenue}`}
						</Typography>
					</Box>
				</Grid>
				<Grid item md={3} alignItems="center">
					<Box className="flex justify-center flex-col w-full h-full p-12 border-l-1">
						<Box className="flex items-center space-x-4 w-full">
							<BagIcon />
							<Typography className="text-14 font-medium" color="text.primary">
								Sold Items
							</Typography>
						</Box>

						<Typography className="text-14 font-medium mt-8" color="text.secondary">
							{storeViewDetail?.stats?.orders}
						</Typography>
					</Box>
				</Grid>
				<Grid item md={3} alignItems="center">
					<Box className="flex justify-center flex-col w-full h-full p-12 border-l-1">
						<Box className="flex items-center space-x-4 w-full">
							<ShiningIcon />
							<Typography className="text-14 font-medium" color="text.primary">
								Products Count
							</Typography>
						</Box>

						<Typography className="text-14 font-medium mt-8" color="text.secondary">
							{storeViewDetail?.info?.published_products_count}
						</Typography>
					</Box>
				</Grid>
				<Grid item md={3} alignItems="center">
					<Box className="flex justify-center flex-col w-full h-full p-12 border-l-1">
						<Box className="flex items-center space-x-4 w-full">
							<SaveIcon />
							<Typography className="text-14 font-medium" color="text.primary">
								Collection
							</Typography>
						</Box>

						<Typography className="text-14 font-medium mt-8" color="text.secondary">
							{storeViewDetail?.info?.published_collections_count}
						</Typography>
					</Box>
				</Grid>
			</Grid>
		</Paper>
	);
};

export const StoreViewHeaderSkeleton = () => {
	return (
		<StyledStoreHeader className="flex items-center shadow-0 px-32 py-16 w-full">
			<Paper className="shadow-0 rounded-8 min-h-80 w-1/2">
				<Grid container className="flex items-center">
					<Grid item md={6} className="h-full pl-10 p-12">
						<Box className="flex space-x-4 px-12 py-10">
							<Skeleton variant="rounded" className="w-80 h-10" />
						</Box>
						<Box className="flex space-x-4 mt-4 px-12">
							<Skeleton variant="rounded" className="w-72 h-10" />
						</Box>
						<Box className="px-12">
							<Skeleton variant="rectangular" className="h-14 mt-9 w-100" />
						</Box>
					</Grid>
					<Grid item md={6} className="border-l-1 h-full pl-10 p-12">
						<Box className="flex space-x-4 px-12 py-10">
							<Skeleton variant="rounded" className="w-92 h-20" />
						</Box>
						<Box className="flex space-x-4 mt-4 px-12">
							<Skeleton variant="rounded" className="w-88 h-20" />
						</Box>
					</Grid>
				</Grid>
			</Paper>
			<Paper className="shadow-0 rounded-8 min-h-80 w-1/2 ml-10">
				<Grid container className="flex items-center">
					<Grid item md={3} className="border-l-1 h-full pl-10 p-12">
						<Box className="flex space-x-4 px-12 py-10">
							<Skeleton variant="rounded" className="w-92 h-20" />
						</Box>
						<Box className="flex space-x-4 mt-4 px-12">
							<Skeleton variant="rounded" className="w-88 h-20" />
						</Box>
					</Grid>
					<Grid item md={3} className="border-l-1 h-full pl-10 p-12">
						<Box className="flex space-x-4 px-12 py-10">
							<Skeleton variant="rounded" className="w-92 h-20" />
						</Box>
						<Box className="flex space-x-4 mt-4 px-12">
							<Skeleton variant="rounded" className="w-88 h-20" />
						</Box>
					</Grid>
					<Grid item md={3} className="border-l-1 h-full pl-10 p-12">
						<Box className="flex space-x-4 px-12 py-10">
							<Skeleton variant="rounded" className="w-92 h-20" />
						</Box>
						<Box className="flex space-x-4 mt-4 px-12">
							<Skeleton variant="rounded" className="w-88 h-20" />
						</Box>
					</Grid>
					<Grid item md={3} className="border-l-1 h-full pl-10 p-12">
						<Box className="flex space-x-4 px-12 py-10">
							<Skeleton variant="rounded" className="w-92 h-20" />
						</Box>
						<Box className="flex space-x-4 mt-4 px-12">
							<Skeleton variant="rounded" className="w-88 h-20" />
						</Box>
					</Grid>
				</Grid>
			</Paper>
		</StyledStoreHeader>
	);
};
