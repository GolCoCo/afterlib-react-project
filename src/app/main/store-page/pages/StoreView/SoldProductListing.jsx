import React, {useEffect, useState} from 'react';
import {Box, Paper, Typography, Button, Skeleton, Popover} from '@mui/material';
import {DownloadIcon, DuplicationIcon, RedirectIcon} from 'app/shared-components/svgs';
import ReactTable from 'app/shared-components/ReactTable';
import PopupState, {bindPopover, bindTrigger} from 'material-ui-popup-state';
import * as XLSX from 'xlsx';

const columns = [
	{
		Header: 'Product',
		className: '',
		accessor: 'title',
		Cell: ({row}) => <ProductCell row={row} />,
	},
	{
		Header: 'Sold',
		className: '',
		accessor: 'total_orders',
	},
	{
		Header: 'Average Price',
		className: '',
		accessor: 'price',
		Cell: ({row}) => {
			const amountTransform = row.original.price?.toLocaleString('en-US', {
				style: 'currency',
				currency: 'USD',
				minimumFractionDigits: 0,
			});
			return <span>{amountTransform}</span>;
		},
	},
	{
		Header: 'Total Price',
		className: '',
		accessor: 'total_revenue',
		Cell: ({row}) => {
			const amountTransform = row.original.total_revenue?.toLocaleString('en-US', {
				style: 'currency',
				currency: 'USD',
				minimumFractionDigits: 0,
			});
			return <span>{amountTransform}</span>;
		},
	},
];

const LoadingColumns = [
	{
		Header: 'Product',
		className: '',
		accessor: 'title',
		Cell: ({row}) => <Skeleton variant="rounded" className="w-88 h-20" />,
	},
	{
		Header: 'Sold',
		className: '',
		accessor: 'total_orders',
		Cell: ({row}) => <Skeleton variant="rounded" className="w-88 h-20" />,
	},
	{
		Header: 'Average Price',
		className: '',
		accessor: 'price',
		Cell: ({row}) => <Skeleton variant="rounded" className="w-88 h-20" />,
	},
	{
		Header: 'Total Price',
		className: '',
		accessor: 'total_revenue',
		Cell: ({row}) => <Skeleton variant="rounded" className="w-88 h-20" />,
	},
];

export default function SoldProductListing({tableData, isLoading}) {
	const [visibleItems, setVisibleItems] = useState([]);

	const showMoreItems = () => {
		const startIndex = visibleItems.length;
		const endIndex = startIndex + 10;
		const newVisibleItems = tableData.slice(startIndex, endIndex);
		setVisibleItems([...visibleItems, ...newVisibleItems]);
	};
	useEffect(() => {
		setVisibleItems(tableData?.slice(0, 10));
	}, [tableData]);

	return (
		<Box className="p-32">
			<Paper className="rounded-8 shadow-0 border-1">
				{/* Section Header */}
				<Box className="flex items-center justify-between p-16">
					<Typography className="text-18 font-bold leading-4  border-b-1 border-gray-200">Sold products</Typography>
					<DownloadOptions prods={visibleItems}></DownloadOptions>
				</Box>
				{/* Section table */}
				<ReactTable data={visibleItems} columns={isLoading ? LoadingColumns : columns} />
			</Paper>
			<Box className="text-center py-32">
				<Button color="secondary" variant="outlined" onClick={showMoreItems}>
					Load more
				</Button>
			</Box>
		</Box>
	);
}

const ProductCell = ({row}) => {
	return (
		<Box className="flex items-center space-x-6">
			<img
				className="w-64 h-64"
				src={`${import.meta.env.REACT_APP_CDN_URL}/${row.original.image_url}`}
				alt={row.original.variant_title}
				onError={(e) => (e.target.src = '/assets/afterlib/images/meta-images/page-default.png')}
			/>
			<Box className="flex flex-col items-start space-y-6">
				<Typography color="text.secondary" className="text-14 font-bold leading-3">
					{row.original.variant_title}
				</Typography>
				<Box className="flex items-center space-x-3">
					<RedirectIcon />
					<Typography color="text.primary" href={row.original.handle} className="font-medium text-12 leading-3 underline">
						{row.original.handle}
					</Typography>
				</Box>
			</Box>
		</Box>
	);
};

export function DownloadOptions({prods}) {
	const downloadChoices = [{label: 'Download XLSX'}, {label: 'Download CSV'}];

	const handleDownload = (label) => {
		if (label === 'Download CSV') {
			const csvData = [
				['Title', 'Total Orders', 'Price', 'Total Revenue'],
				...prods.map((dataPoint) => [dataPoint.title, dataPoint.total_orders, dataPoint.price, dataPoint.total_revenue]),
			];

			const csvString = csvData.map((row) => row.join(',')).join('\n');
			const csvBlob = new Blob([csvString], {type: 'text/csv;charset=utf-8'});
			const csvURL = URL.createObjectURL(csvBlob);

			const link = document.createElement('a');
			link.href = csvURL;
			link.download = `Sold Products.csv`;
			link.click();
			URL.revokeObjectURL(csvURL);
		} else if (label === 'Download XLSX') {
			prods.map((item) => [item.price, item.total_revenue, item.total_orders, item.title]);

			const workbook = XLSX.utils.book_new();
			const worksheet = XLSX.utils.aoa_to_sheet(prods);
			XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');

			// Generate the XLSX file
			const excelBuffer = XLSX.write(workbook, {bookType: 'xlsx', type: 'array'});

			// Convert the array buffer to a Blob object
			const excelData = new Blob([excelBuffer], {type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});

			// Create a temporary anchor element to trigger the download
			const link = document.createElement('a');
			link.href = window.URL.createObjectURL(excelData);
			link.download = 'Sold Products.xlsx';
			link.click();
		}
	};

	return (
		<div>
			<PopupState variant="popover" popupId="demo-popup-popover">
				{(popupState) => (
					<>
						<Button {...bindTrigger(popupState)} sx={{color: 'text.primary'}} className="text-12" endIcon={<DownloadIcon />}>
							Download
						</Button>
						<Popover
							{...bindPopover(popupState)}
							className="mt-6"
							anchorOrigin={{
								vertical: 'bottom',
								horizontal: 'center',
							}}
							transformOrigin={{
								vertical: 'top',
								horizontal: 'center',
							}}
						>
							<Paper className="rounded-8 min-w-92">
								{downloadChoices.map((option) => (
									<Box
										key={`option-${option.label}`}
										onClick={() => handleDownload(option.label)}
										className="flex items-center space-x-10 px-14 py-8 hover:bg-grey-100 cursor-pointer"
									>
										<Typography className="text-12">{option.label}</Typography>
									</Box>
								))}
							</Paper>
						</Popover>
					</>
				)}
			</PopupState>
		</div>
	);
}
