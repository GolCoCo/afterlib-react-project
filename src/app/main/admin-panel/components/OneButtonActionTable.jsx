import React, {useMemo, useState} from 'react';
import {Box, Button, Paper, Popover, Typography} from '@mui/material';
import {DownloadIcon, PlusIcon, SearchIcon} from 'app/shared-components/svgs';
import StyledSearch from 'app/shared-components/StyledSearch';
import cardsData from './cardsData';
import ReactTablePaperLess from 'app/shared-components/ReactTablePaperLess';
import {ActionMenuCell, CheckBoxCell, CheckBoxHeader, PaymentMethodCell, StatusCell} from './TableComponents';
import {isDarkMode} from 'app/utils/index';

export default function OneButtonActionTable() {
	const [searchVal, setSearchVal] = useState('');
	const [rowSelection, setRowSelection] = useState([]);
	const [anchorEl, setAnchorEl] = React.useState(null);

	const handleClick = (event) => {
		setAnchorEl(event.currentTarget);
	};

	const handleClose = () => {
		setAnchorEl(null);
	};

	const open = Boolean(anchorEl);
	const id = open ? 'simple-popover' : undefined;
	const handleSearch = (e) => {
		if (e.key === 'Enter') {
		}
	};

	const handleToggleRow = (id) => {
		const isExist = rowSelection.includes(id);
		if (isExist) {
			setRowSelection(rowSelection.filter((val) => val !== id));
			return;
		}
		setRowSelection([...rowSelection, id]);
	};
	const handleToggleAll = () => {
		if (rowSelection.length === cardsData.length) {
			setRowSelection([]);
			return;
		}
		setRowSelection(cardsData.map((val) => val.id));
	};

	const columns = useMemo(() => {
		const checked = rowSelection.length === cardsData.length;
		const indeterminate = rowSelection.length !== cardsData.length && rowSelection.length > 0;
		return [
			{
				Header: ({table}) => (
					<CheckBoxHeader title="Customer name" checked={checked} indeterminate={indeterminate} onChange={handleToggleAll} />
				),
				className: '',
				accessor: 'customer_name',
				disableSortBy: true,
				Cell: ({row}) => <CheckBoxCell row={row} onChange={handleToggleRow} checked={rowSelection.includes(row.original.id)} />,
			},
			{
				Header: 'Email',
				className: '',
				accessor: 'email',
			},
			{
				Header: 'Company',
				className: '',
				accessor: 'company',
			},
			{
				Header: 'Payment method',
				className: '',
				accessor: 'payment_method',
				Cell: ({row}) => <PaymentMethodCell row={row} />,
			},
			{
				Header: 'Status',
				className: '',
				accessor: 'status',
				Cell: ({row}) => <StatusCell row={row} />,
			},
			{
				Header: 'Created date',
				className: '',
				accessor: 'created_date',
			},
			{
				Header: 'Actions',
				className: '',
				accessor: 'id',
				Cell: ({row}) => <ActionMenuCell row={row} />,
			},
		];
	}, [cardsData, rowSelection]);

	return (
		<Paper className="shadow-0 rounded-8 border-1">
			{/* Selection header */}
			{rowSelection.length > 0 ? (
				<Box className="flex items-center justify-between p-12">
					<Typography className="text-18 font-bold">Selected- {rowSelection.length}</Typography>

					<Button aria-describedby={id} variant="contained" color="cta" onClick={handleClick}>
						Actions
					</Button>
					<Popover
						id={id}
						open={open}
						anchorEl={anchorEl}
						onClose={handleClose}
						anchorOrigin={{
							vertical: 'bottom',
							horizontal: 'left',
						}}
					>
						<Box sx={{p: 2}}>Delete</Box>
						<Box sx={{p: 2}}>Update</Box>
					</Popover>
				</Box>
			) : (
				<Box className="flex justify-between items-center p-12">
					<Typography className="text-18 font-bold">Table header. Rows with one action button</Typography>
					<Box className="flex space-x-10 items-center">
						<StyledSearch
							startAdornment={<SearchIcon stroke={isDarkMode() ? '#9F9FCB' : '#3E3E66'} />}
							disableUnderline
							placeholder="Type what you looking for..."
							className="h-32 w-200"
							value={searchVal}
							onKeyPress={handleSearch}
							onChange={({target}) => setSearchVal(target.value)}
						/>
						<Button startIcon={<DownloadIcon />} variant="outlined" color="cta">
							Download table
						</Button>
						<Button endIcon={<PlusIcon />} variant="contained" color="cta">
							Add Customer
						</Button>
					</Box>
				</Box>
			)}

			{/* Table header */}

			<Box>
				<ReactTablePaperLess data={cardsData} columns={columns} />
			</Box>
		</Paper>
	);
}
