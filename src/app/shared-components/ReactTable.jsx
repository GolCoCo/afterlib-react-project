import React, {useEffect, useRef, useState} from 'react';
import Table from '@mui/material/Table';
import TableRow from '@mui/material/TableRow';
import TableBody from '@mui/material/TableBody';
import TableHead from '@mui/material/TableHead';
import TableCell from '@mui/material/TableCell';
import Skeleton from '@mui/material/Skeleton';
import Box from '@mui/material/Box';
import {styled} from '@mui/system';
import {ArrowDownIcon, ArrowUpIcon} from './svgs';
import {Paper, Typography} from '@mui/material';
import {useTable, useSortBy} from 'react-table';
import LazyLoad from 'react-lazyload';
import {useDispatch, useSelector} from 'react-redux';
import StyledTooltip from 'app/shared-components/StyledTooltip';
import {userTabState} from 'app/theme-layouts/store/internalTabSlice';

const StyledTable = styled(Paper)(({theme, headersticky, max_height, min_height, ...props}) => ({
	width: '100%',
	borderRadius: 0,
	background: theme.palette.background.paper,
	boxShadow: 'none',
	overflowX: 'scroll',
	...(headersticky === 'true' && {
		overflowY: 'scroll',
		maxHeight: max_height,
		// minHeight: min_height,
		position: 'relative',
	}),

	'& .MuiTable-root': {
		borderCollapse: 'separate',
		borderRadius: 'inherit',
		'& .MuiTableHead-root .MuiTableRow-root .MuiTableCell-root': {
			fontWeight: 500,
			fontSize: '14px',
			lineHeight: '20px',
			letterSpacing: '0.1px',
			color: theme.palette.text.primary_30,
			minHeight: 36,
			height: 36,
			padding: '4px',
			background: theme.palette.background.paper,
			borderBottom: `1px solid ${theme.palette.divider}`,
			borderRight: `1px solid ${theme.palette.divider}`,
			...(headersticky === 'true' && {
				position: 'sticky',
				top: 0,
				zIndex: 5,
			}),
		},
		'& .MuiTableHead-root .MuiTableRow-root .MuiTableCell-root:first-of-type': {
			position: 'sticky',
			top: 0,
			left: 0,
			zIndex: 10,
		},
		'& .MuiTableRow-root .MuiTableCell-root:first-of-type': {
			position: 'sticky',
			left: 0,
			background: theme.palette.background.paper,
			zIndex: 5,
		},
		'& .header-hover': {
			borderRadius: 6,
			'& svg path': {
				stroke: '#9696B3',
			},
		},
		'& .header-hover:hover': {
			cursor: 'pointer',
			textDecoration: 'underline',
			'& .MuiTypography-root': {
				color: theme.palette.text.secondary,
			},
			'& svg path': {
				stroke: '#3E3E66',
			},
		},
		'& .header-active': {
			cursor: 'pointer',
			'& .MuiTypography-root': {
				color: theme.palette.text.secondary,
			},
			'& svg path': {
				stroke: '#3E3E66',
			},
		},

		'& .MuiTableCell-body': {
			overflowX: 'auto',
		},
		'& .MuiTableBody-root .MuiTableRow-root .MuiTableCell-root': {
			fontWeight: 400,
			fontSize: '14px',
			lineHeight: '20px',
			textAlign: 'left',
			letterSpacing: '0.1px',
			color: theme.palette.text.secondary,
			minHeight: 36,
			height: 36,
			padding: '8px 12px',
			alignItems: 'center',
			borderBottom: `1px solid ${theme.palette.divider}`,
			borderRight: `1px solid ${theme.palette.divider}`,
		},
	},
}));

const StyledBorderedTable = styled(Paper)(({theme, headersticky}) => ({
	width: '100%',
	borderRadius: '8px',
	background: theme.palette.background.paper,
	boxShadow: 'none',
	// maxHeight: max_height,
	// minHeight: min_height,
	'& .MuiTable-root': {
		'& .MuiTableCell-root': {
			border: `1px solid ${theme.palette.divider}`,
		},
		'& .MuiTableCell-body': {
			overflowX: 'auto',
		},
		'& .MuiTableHead-root .MuiTableRow-root .MuiTableCell-root': {
			fontWeight: 500,
			fontSize: '14px',
			lineHeight: '20px',
			letterSpacing: '0.1px',
			color: theme.palette.text.primary_30,
			minHeight: 48,
			height: 48,
			padding: 'auto 10px',
			background: theme.palette.background.paper,
			borderBottom: `1px solid ${theme.palette.divider}`,
			borderRight: `1px solid ${theme.palette.divider}`,
			...(headersticky === 'true' && {
				position: 'sticky',
				top: 0,
			}),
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
			borderRight: `1px solid ${theme.palette.divider}`,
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

const StyledPagesTable = styled(Paper)(({theme, headersticky, max_height, min_height, ...props}) => ({
	width: '100%',
	borderRadius: 12,
	boxShadow: 'none',
	overflowX: 'scroll',
	// ...(headersticky === 'true' && {
	// 	overflowY: 'scroll',
	// 	maxHeight: max_height,
	// 	// minHeight: min_height,
	// 	position: 'relative',
	// }),

	'& .MuiTable-root': {
		background: '#F5F5F5',
		borderCollapse: 'separate',
		borderRadius: 'inherit',
		cursor: 'pointer',
		'& .MuiTableHead-root .MuiTableRow-root .MuiTableCell-root': {
			fontWeight: 500,
			fontSize: '14px',
			lineHeight: '20px',
			letterSpacing: '0.1px',
			color: theme.palette.text.primary_30,
			minHeight: 32,
			height: 32,
			padding: '4px',
			background: theme.palette.background.paper,
			borderTop: `1px solid ${theme.palette.divider}`,
			borderBottom: `1px solid ${theme.palette.divider}`,
			borderRight: `1px solid ${theme.palette.divider}`,
			...(headersticky === 'true' && {
				position: 'sticky',
				top: 0,
				zIndex: 5,
				width: 200,
				minWidth: 200,
			}),
		},
		'& .MuiTableHead-root .MuiTableRow-root .MuiTableCell-root:first-of-type': {
			position: 'sticky',
			top: 0,
			left: 0,
			zIndex: 10,
		},
		'& .MuiTableHead-root .MuiTableCell-root:nth-of-type(1)': {
			width: 255,
			minWidth: 255,
			borderLeft: `1px solid ${theme.palette.divider}`,
		},
		'& .MuiTableHead-root .MuiTableCell-root:nth-of-type(2)': {
			width: 276,
			minWidth: 276,
		},
		'& .MuiTableHead-root .MuiTableCell-root:nth-of-type(3)': {
			width: 276,
			minWidth: 276,
		},
		'& .MuiTableRow-root .MuiTableCell-root:first-of-type': {
			position: 'sticky',
			left: 0,
			background: theme.palette.background.paper,
			zIndex: 5,
			borderTopLeftRadius: 12,
			borderBottomLeftRadius: 12,
		},
		'& .MuiTableRow-root .MuiTableCell-root:last-of-type': {
			position: 'sticky',
			left: 0,
			background: theme.palette.background.paper,
			zIndex: 5,
			borderTopRightRadius: 12,
			borderBottomRightRadius: 12,
		},
		'& .header-hover': {
			borderRadius: 6,
			'& svg path': {
				stroke: '#9696B3',
			},
		},
		'& .header-hover:hover': {
			cursor: 'pointer',
			textDecoration: 'underline',
			'& .MuiTypography-root': {
				color: theme.palette.text.secondary,
			},
			'& svg path': {
				stroke: '#3E3E66',
			},
		},
		'& .header-active': {
			cursor: 'pointer',
			'& .MuiTypography-root': {
				color: theme.palette.text.secondary,
			},
			'& svg path': {
				stroke: '#3E3E66',
			},
		},

		'& .MuiTableCell-body': {
			overflowX: 'hidden',
		},
		'& .MuiTableBody-root .MuiTableRow-root .MuiTableCell-root': {
			fontWeight: 400,
			fontSize: '14px',
			lineHeight: '20px',
			textAlign: 'left',
			letterSpacing: '0.1px',
			background: '#FFFFFF',
			color: theme.palette.text.secondary,
			minHeight: 36,
			height: 36,
			padding: '8px 12px',
			alignItems: 'center',
			// border: `1px solid ${theme.palette.divider}`,
			borderRight: `1px solid ${theme.palette.divider}`,
			width: 200,
			minWidth: 200,
		},
	},
}));

const StyledIcon = styled('span')(({theme}) => ({
	'& svg path': {
		stroke: theme.palette.text.primary_30,
	},
}));

export default function ReactTable({
	columns = [],
	data = [],
	headerSticky = false,
	handleRowClick = () => {},
	dialogState,
	border = false,
	bordered = false,
	disableSorting = false,
	setSortBy,
	setSortDirection,
	sortBy,
	sortDirection,
	setShowSortLabel = () => {},
	type,
}) {
	const defaultMaxHeight = 'calc(100vh - 250px)';
	const defaultMinHeight = 'calc(100vh - 250px)';
	const [maxHeight, setMaxHeight] = useState(defaultMaxHeight);
	const [minHeight, setMinHeight] = useState(defaultMinHeight);
	const dispatch = useDispatch();

	const headerStickyStyle = headerSticky
		? {
				position: 'sticky',
				top: 0,
		  }
		: {};

	const CustomTable = bordered ? StyledBorderedTable : StyledTable;

	useEffect(() => {
		var ro = new ResizeObserver((entries) => {
			for (let entry of entries) {
				const cr = entry.contentRect;

				setMaxHeight(`${cr.height - 33 - 56}px`);
				setMinHeight(`${cr.height - 33 - 56}px`);
			}
		});

		// Observe one or multiple elements
		document.querySelector('.page-wrapper') ? ro.observe(document.querySelector('.page-wrapper')) : '';

		// if (sortBy && sortDirection) {
		//   dispatch(setSortBy(sortBy));
		//   dispatch(setSortDirection(sortDirection));
		// }
	}, []);

	const {getTableProps, getTableBodyProps, headerGroups, rows, prepareRow} = disableSorting
		? useTable({
				columns,
				data,
		  })
		: useTable(
				{
					columns,
					data,
				},
				useSortBy,
		  );

	const headerScrollRef = useRef(null);
	const bodyScrollRef = useRef(null);

	// This function synchronizes the scroll position of the header and body.
	const syncScroll = (sourceRef, targetRef) => {
		if (sourceRef.current && targetRef.current) {
			targetRef.current.scrollLeft = sourceRef.current.scrollLeft;
		}
	};

	// Use effect hook to add event listeners to the header and body for scroll events
	useEffect(() => {
		const handleHeaderScroll = () => syncScroll(headerScrollRef, bodyScrollRef);
		const handleBodyScroll = () => syncScroll(bodyScrollRef, headerScrollRef);

		const headerScroll = headerScrollRef.current;
		const bodyScroll = bodyScrollRef.current;

		if (headerScroll) {
			headerScroll.addEventListener('scroll', handleHeaderScroll);
		}
		if (bodyScroll) {
			bodyScroll.addEventListener('scroll', handleBodyScroll);
		}

		// Cleanup function to remove event listeners
		return () => {
			if (headerScroll) {
				headerScroll.removeEventListener('scroll', handleHeaderScroll);
			}
			if (bodyScroll) {
				bodyScroll.removeEventListener('scroll', handleBodyScroll);
			}
		};
	}, []);

	return (
		<>
			{type == 'pagesLibrary' ? (
				<>
					<StyledPagesTable
						headersticky={headerSticky ? 'true' : 'false'}
						className={`${border ? 'border-1 sticky top-6' : 'sticky top-0 z-999'}`}
						max_height={maxHeight}
						min_height={minHeight}
						id="tableScrolling"
					>
						<div className="w-full h-6 bg-[#F5F5F5] rounded-0"></div>
						<div className="overflow-auto overflow-y-hidden" ref={headerScrollRef}>
							<Table {...getTableProps()} key="sortedTable" data={data}>
								<TableHead>
									{headerGroups.map((headerGroup, index) => (
										<React.Fragment key={index}>
											<TableRow {...headerGroup.getHeaderGroupProps()} key={index}>
												{headerGroup.headers.map((column, key) => {
													let columnDisableSorting = disableSorting || (column.disableSorting ?? false);

													const handleSort = (type = '') => {
														if (columnDisableSorting) return;
														// if (!sortBy || !sortDirection) return;
														let sortItem = type == '' ? column.id : column.changeAccessor;

														if (sortBy === sortItem) {
															dispatch(setSortBy(sortItem));
															dispatch(setSortDirection(sortDirection === 'desc' ? 'asc' : 'desc'));
														} else {
															dispatch(setSortBy(sortItem));
															dispatch(setSortDirection('desc'));
														}

														// dispatch(setShowSortLabel(true));
													};

													return (
														<TableCell key={key} style={headerStickyStyle}>
															<Box className={'flex ' + (key === 0 ? 'justify-between' : 'justify-center')}>
																<Box
																	className={`flex items-center p-4 space-x-6 ${sortBy === column.id ? 'header-active' : 'header-hover'}`}
																	onClick={() => handleSort()}
																>
																	{column.render('Header')}
																	{columnDisableSorting ? (
																		<></>
																	) : (
																		<span className="w-12 ml-5 mt-2">
																			{sortDirection !== 'desc' || sortBy !== column.id ? <ArrowDownIcon /> : <ArrowUpIcon />}
																		</span>
																	)}
																</Box>
																{column.isChange ? (
																	<Box
																		className={`flex items-center p-4 space-x-6 ${sortBy === column.changeAccessor ? 'header-active' : 'header-hover'}`}
																		onClick={() => handleSort('change')}
																	>
																		<Typography color="text.primary_30" className="mr-1 font-medium text-12">
																			Changes
																		</Typography>
																		<span className="w-12">{sortDirection === 'desc' ? <ArrowDownIcon /> : <ArrowUpIcon />}</span>
																	</Box>
																) : (
																	<></>
																)}
															</Box>
														</TableCell>
													);
												})}
											</TableRow>
											<TableRow className="h-4" />
										</React.Fragment>
									))}
								</TableHead>
							</Table>
						</div>
					</StyledPagesTable>
					<StyledPagesTable
						headersticky={headerSticky ? 'true' : 'false'}
						className={`${border ? 'border-1' : ''}`}
						max_height={maxHeight}
						min_height={minHeight}
						id="tableScrolling"
					>
						<div className="overflow-hidden" ref={bodyScrollRef}>
							<Table {...getTableProps()} key="sortedTable" data={data}>
								<TableBody {...getTableBodyProps()}>
									{rows.map((row, i) => {
										prepareRow(row);
										return (
											<React.Fragment key={i}>
												<TableRow {...row.getRowProps()}>
													{row.cells.map((cell, index) => {
														if (index == 0) {
															return (
																<TableCell
																	{...cell.getCellProps()}
																	// onClick={(e) => handleRowClick(e, cell, row.original)}
																	className={
																		dialogState?.data?.pageId === cell.row.original.pageId ? '!border-2 !border-[#D0D0D0]' : '!border-1 !border-[#D0D0D0]'
																	}
																>
																	{cell.render('Cell')}
																</TableCell>
															);
														} else if (index == row.cells.length - 1) {
															return (
																<TableCell
																	{...cell.getCellProps()}
																	className={
																		dialogState?.data?.pageId === cell.row.original.pageId
																			? '!border-b-2 !border-t-2 !border-r-2 !border-[#D0D0D0]'
																			: '!border-b-1 !border-t-1 !border-r-1 !border-[#D0D0D0]'
																	}
																	onClick={(e) => handleRowClick(e, cell, row.original)}
																>
																	{cell.render('Cell')}
																</TableCell>
															);
														} else {
															return (
																<TableCell
																	{...cell.getCellProps()}
																	className={
																		dialogState?.data?.pageId === cell.row.original.pageId
																			? '!border-b-2 !border-t-2 border-[#D0D0D0]'
																			: '!border-b-1 !border-t-1 border-[#D0D0D0]'
																	}
																	onClick={(e) => {
																		handleRowClick(e, cell, row.original);
																	}}
																>
																	{cell.render('Cell')}
																</TableCell>
															);
														}
													})}
												</TableRow>
												<TableRow className="h-4" />
											</React.Fragment>
										);
									})}
								</TableBody>
							</Table>
						</div>
					</StyledPagesTable>
				</>
			) : (
				<CustomTable
					headersticky={headerSticky ? 'true' : 'false'}
					className={`${border ? 'border-1' : ''}`}
					max_height={maxHeight}
					min_height={minHeight}
					id="tableScrolling"
					sx={{borderRadius: '12px', overflow: 'hidden'}}
				>
					<Table {...getTableProps()} key="sortedTable" data={data}>
						<TableHead>
							{headerGroups.map((headerGroup) => (
								<TableRow {...headerGroup.getHeaderGroupProps()}>
									{headerGroup.headers.map((column, key) => {
										let columnDisableSorting = disableSorting || (column.disableSorting ?? false);

										const handleSort = (type = '') => {
											if (columnDisableSorting) return;
											// if (!sortBy || !sortDirection) return;
											let sortItem = type == '' ? column.id : column.changeAccessor;

											if (sortBy === sortItem) {
												dispatch(setSortBy(sortItem));
												dispatch(setSortDirection(sortDirection === 'desc' ? 'asc' : 'desc'));
											} else {
												dispatch(setSortBy(sortItem));
												dispatch(setSortDirection('desc'));
											}

											// dispatch(setShowSortLabel(true));
										};

										return (
											<TableCell key={key} style={headerStickyStyle}>
												<Box className={'flex ' + (type == 'features' ? 'justify-center' : key === 0 ? 'justify-between' : 'justify-center')}>
													<Box
														className={`flex items-center p-4 space-x-6 ${sortBy === column.id ? 'header-active' : 'header-hover'}`}
														onClick={() => handleSort()}
													>
														{column.render('Header')}
														{columnDisableSorting ? (
															<></>
														) : (
															<span className="w-12 ml-5 mt-2">
																{sortDirection !== 'desc' || sortBy !== column.id ? <ArrowDownIcon /> : <ArrowUpIcon />}
															</span>
														)}
													</Box>
													{column.isChange ? (
														<Box
															className={`flex items-center p-4 space-x-6 ${sortBy === column.changeAccessor ? 'header-active' : 'header-hover'}`}
															onClick={() => handleSort('change')}
														>
															<Typography color="text.primary_30" className="mr-1 font-medium text-12">
																Changes
															</Typography>
															<span className="w-12">{sortDirection === 'desc' ? <ArrowDownIcon /> : <ArrowUpIcon />}</span>
														</Box>
													) : (
														<></>
													)}
												</Box>
											</TableCell>
										);
									})}
								</TableRow>
							))}
						</TableHead>
						<TableBody {...getTableBodyProps()}>
							{rows.map((row, i) => {
								prepareRow(row);
								return (
									<TableRow {...row.getRowProps()}>
										{row.cells.map((cell) => {
											return (
												<TableCell
													{...cell.getCellProps()}
													// onClick={(e) => handleRowClick(e, cell, row.original)}
													className={cell.column.className}
												>
													{cell.render('Cell')}
													{/* <LazyLoad
                        placeholder={
                          <Skeleton variant="rounded" className="h-14" />
                        }
                        offset={[-120, 0]}
                        once
                        scrollContainer="#tableScrolling"
                      >
                        {cell.render("Cell")}
                      </LazyLoad> */}
												</TableCell>
											);
										})}
									</TableRow>
								);
							})}
						</TableBody>
					</Table>
				</CustomTable>
			)}
		</>
	);
}

export const HeaderIconCell = ({Icon, name, title, className = '', ...props}) => {
	return title ? (
		<StyledTooltip title={title} placement="bottom" {...props}>
			<Box className={`flex space-x-4 items-center whitespace-pre ${className}`}>
				{Icon && (
					<StyledIcon>
						<Icon />
					</StyledIcon>
				)}
				<Typography color="text.primary_30" className="font-medium text-12">
					{name}
				</Typography>
			</Box>
		</StyledTooltip>
	) : (
		<Box className={`flex space-x-4 items-center whitespace-pre ${className}`} {...props}>
			{Icon && (
				<StyledIcon>
					<Icon />
				</StyledIcon>
			)}
			<Typography color="text.primary_30" className="font-medium text-12">
				{name}
			</Typography>
		</Box>
	);
};

export const ReactTableRowSkelton = () => {
	return (
		<TableRow>
			<TableCell>
				<Box className="flex items-center space-x-12 min-w-60">
					<Skeleton variant="rounded" className="w-40 h-40" />
					<Box className="w-6/12">
						<Skeleton variant="rounded" className="w-10/12 mb-12 h-14" />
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
					{[1, 1, 1, 1, 1, 1, 1, 1].map((val, key) => (
						<ReactTableRowSkelton key={key} />
					))}
				</TableBody>
			</Table>
		</StyledTable>
	);
};

export const ReactPageTableSkelton = () => {
	return (
		<StyledPagesTable>
			<Table>
				<TableHead>
					<TableRow>
						{[1, 1, 1, 1, 1, 1, 1, 1, 1, 1].map((thc, key) => (
							<TableCell key={key} className="border-1">
								<Skeleton variant="rounded" className="h-14" />
							</TableCell>
						))}
					</TableRow>
					<TableRow className="h-4" />
				</TableHead>
				<TableBody>
					{[1, 1, 1, 1, 1, 1, 1].map((val, key) => (
						<React.Fragment key={key}>
							<TableRow key={key}>
								{[1, 1, 1, 1, 1, 1, 1, 1, 1, 1].map((thc, key) => (
									<TableCell key={key} className="border-1">
										<Skeleton variant="rounded" className="h-60" />
									</TableCell>
								))}
							</TableRow>
							<TableRow className="h-4" />
						</React.Fragment>
					))}
				</TableBody>
			</Table>
		</StyledPagesTable>
	);
};
