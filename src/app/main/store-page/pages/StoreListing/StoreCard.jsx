import React from 'react';
import {Box, Button, Divider, Grid, Paper, Typography, styled} from '@mui/material';
import {DeleteIcon, RedirectIcon, CurrentProgressionIcon} from 'app/shared-components/svgs';

const StyledPaper = styled(Paper)(({theme}) => ({
	minHeight: '370px',
	borderRadius: 8,
	border: `1px solid ${theme.palette.divider}`,
	background: theme.palette.background.paper,
	marginBottom: '16px',
}));

const InfoBox = ({heading, value = 0, type = 'text', element = <></>}) => {
	return (
		<Box className="w-full mb-16">
			<Typography className="text-14 font-medium mb-4">{heading}</Typography>
			{type === 'text' ? (
				<Typography className="text-14" color="text.secondary">
					{value}
				</Typography>
			) : (
				element
			)}
		</Box>
	);
};

export default function StoreCard({store}) {
	return (
		<StyledPaper>
			<Box className="p-12">
				<Typography className="text-14 font-bold leading-3" color="text.secondary">
					{store.name}
				</Typography>
				<Typography className="text-12 leading-2" color="text.primary">
					{store.myshopify_domain}
				</Typography>
				<Typography className="text-12 leading-2 flex items-center space-x-4 underline" color="text.primary">
					<RedirectIcon />
					<span>{store.store_domain}</span>
				</Typography>
			</Box>
			<Divider />
			<Box className="p-12 w-full">
				<InfoBox
					heading="Location"
					type="element"
					element={
						<Box className="flex items-center space-x-6 ">
							<img src="assets/afterlib/images/country-flags/usa.png" alt="location-flag" />
							<Typography className="text-14 leading-3" color="text.secondary">
								{store.city} {', '}
								{store.province}
								{', '}
								{store.country}
							</Typography>
						</Box>
					}
				/>

				<Grid container>
					<Grid item xs={6} md={4}>
						<InfoBox heading="Product" value={store.published_products_count} />
					</Grid>
					<Grid item xs={6} md={4}>
						<InfoBox heading="Collection" value={store.published_collections_count} />
					</Grid>
					<Grid item xs={6} md={4}>
						<InfoBox heading="Sales today" value={store.d0} />
					</Grid>
					<Grid item xs={6} md={4}>
						<InfoBox heading="Yesterday" value={store.d1} />
					</Grid>
					<Grid item xs={6} md={4}>
						<InfoBox heading="7 days ago" value={store.d7} />
					</Grid>
					<Grid item xs={6} md={4}>
						<InfoBox heading="30 day ago" value={store.d30} />
					</Grid>
				</Grid>
			</Box>
			<Divider />
			<Box className="p-12 w-full flex items-center space-x-12">
				<Button variant="outlined" style={{color: '#D12626'}} startIcon={<DeleteIcon fill="#D12626" />} className="w-full">
					Delete
				</Button>
				<Button variant="contained" color="primary" startIcon={<CurrentProgressionIcon />} className="w-full">
					See all details
				</Button>
			</Box>
		</StyledPaper>
	);
}
