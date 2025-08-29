import React from 'react';
import Table from '@mui/material/Table';
import TableRow from '@mui/material/TableRow';
import TableBody from '@mui/material/TableBody';
import TableHead from '@mui/material/TableHead';
import TableCell from '@mui/material/TableCell';
import Skeleton from '@mui/material/Skeleton';
import Box from '@mui/material/Box';
import {styled} from '@mui/system';
import {ArrowDownIcon, ArrowUpIcon} from './svgs';
import {useTable, useSortBy} from 'react-table';

const StyledTable = styled(Box)(({theme}) => ({
	width: '100%',
	boxShadow: 'none',
	overflowX: 'scroll',
	'& .MuiTable-root': {
		'& .MuiTableHead-root .MuiTableRow-root .MuiTableCell-root': {
			fontWeight: 500,
			fontSize: '14px',
			lineHeight: '20px',
			letterSpacing: '0.1px',
			color: theme.palette.text.primary,
			minHeight: 48,
			height: 48,
			padding: 'auto 10px',
			borderBottom: `1px solid ${theme.palette.divider}`,
		},
		'& .MuiTableBody-root .MuiTableRow-root .MuiTableCell-root': {
			fontWeight: 400,
			fontSize: '14px',
			lineHeight: '20px',
			textAlign: 'left',
			letterSpacing: '0.1px',
			color: theme.palette.text.secondary,
			minHeight: 48,
			height: 48,
			alignItems: 'center',
			borderBottom: `1px solid ${theme.palette.divider}`,
		},
		'& .MuiTableBody-root .MuiTableRow-root:hover': {
			transition: 'all ease 0.4s',
			'&:hover': {
				boxShadow: '0px 4px 5px rgba(10, 19, 53, 0.08)',
				cursor: 'pointer',
			},
		},
	},
}));

export default function ReactTablePaperLess({columns = [], data = []}) {
	const {getTableProps, getTableBodyProps, headerGroups, rows, prepareRow} = useTable(
		{
			columns,
			data,
		},
		useSortBy,
	);
	return (
		<StyledTable>
			<Table {...getTableProps()}>
				<TableHead>
					{headerGroups.map((headerGroup) => (
						<TableRow {...headerGroup.getHeaderGroupProps()}>
							{headerGroup.headers.map((column, key) => (
								<TableCell key={key} {...column.getHeaderProps(column.getSortByToggleProps())}>
									<Box sx={{color: 'text.primary_30'}} className="flex items-center space-x-6 font-medium">
										{column.render('Header')}
										<span className="w-12">{column.isSorted ? column.isSortedDesc ? <ArrowDownIcon /> : <ArrowUpIcon /> : ''}</span>
									</Box>
								</TableCell>
							))}
						</TableRow>
					))}
				</TableHead>
				<TableBody {...getTableBodyProps()}>
					{rows.map((row, i) => {
						prepareRow(row);
						return (
							<TableRow {...row.getRowProps()}>
								{row.cells.map((cell) => {
									return <TableCell {...cell.getCellProps()}>{cell.render('Cell')}</TableCell>;
								})}
							</TableRow>
						);
					})}
				</TableBody>
			</Table>
		</StyledTable>
	);
}

export const HeaderIconCell = ({Icon, name, className = '', ...props}) => {
	return (
		<Box className={`flex space-x-4 items-center whitespace-pre ${className}`} {...props}>
			{Icon && <Icon />}
			<span>{name}</span>
		</Box>
	);
};

export const ReactTableSkelton = () => {
	return (
		<StyledTable>
			<Table>
				<TableHead>
					<TableRow>
						{[1, 1, 1, 1, 1, 1, 1, 1, 1, 1].map((thc, key) => (
							<TableCell key={key}>
								<Skeleton variant="rounded" className="h-14" />
							</TableCell>
						))}
					</TableRow>
				</TableHead>
				<TableBody>
					{[1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1].map((val, key) => (
						<TableRow key={key}>
							<TableCell>
								<Box className="flex items-center space-x-12 min-w-60">
									<Skeleton variant="rounded" className="w-40 h-40" />
									<Box className="w-6/12">
										<Skeleton variant="rounded" className="w-10/12 h-14 mb-12" />
										<Skeleton variant="rounded" className="w-8/12 h-10" />
									</Box>
								</Box>
							</TableCell>
							<TableCell className="max-w-60">
								<Box className="flex space-x-10">
									<Skeleton variant="circular" className="w-20 h-20" />
									<Skeleton variant="circular" className="w-20 h-20" />
									<Skeleton variant="circular" className="w-20 h-20" />
								</Box>
							</TableCell>
							<TableCell>
								<Skeleton variant="rounded" className="w-12/12 h-14" />
							</TableCell>
							<TableCell>
								<Skeleton variant="rounded" className="w-12/12 h-14" />
							</TableCell>
							<TableCell>
								<Skeleton variant="rounded" className="w-12/12 h-14" />
							</TableCell>
							<TableCell>
								<Skeleton variant="rounded" className="w-12/12 h-14" />
							</TableCell>
							<TableCell>
								<Skeleton variant="rounded" className="w-12/12 h-14" />
							</TableCell>
							<TableCell>
								<Skeleton variant="rounded" className="w-12/12 h-14" />
							</TableCell>
							<TableCell>
								<Skeleton variant="rounded" className="w-12/12 h-14" />
							</TableCell>
							<TableCell>
								<Skeleton variant="rounded" className="w-12/12 h-14" />
							</TableCell>
						</TableRow>
					))}
				</TableBody>
			</Table>
		</StyledTable>
	);
};
