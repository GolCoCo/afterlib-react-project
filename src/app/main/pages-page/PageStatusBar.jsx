import React, {useEffect, useRef, useState} from 'react';
import {Box, Typography, Divider, Button, styled, Popover, useMediaQuery} from '@mui/material';
import {HoverMenu, StyledMenu, StyledMenuItem} from 'app/shared-components/StyleMenuComponents';
import StyledTooltip, {ComingSoonTooltip} from 'app/shared-components/StyledTooltip';
import {
	ArrowDownIcon,
	SmallTickIcon,
	DragDropIcon,
	StarFilledIcon,
	StarIcon,
	HiddenEyeIcon,
	OpenEyeIcon,
	ColumnIcon,
	EuropeIcon,
	InfoIcon,
	ReachIcon,
	DuplicationIcon,
} from 'app/shared-components/svgs';
import {
	selectPagesFilter,
	setRowsPerPage,
	setPage,
	toggleFavouritesOnly,
	toggleHiddenOnly,
	toggleEUOnly,
	setInfiniteScroll,
} from './store/filterSlice';
import {useDispatch, useSelector} from 'react-redux';
import {selectPagesData, setVisibleCols} from './store/pagesSlice';
import {formatNumberWithSpaces /*saveRowsPerPage*/} from 'app/utils/index';
import {selectIsAdmin} from 'app/store/userSlice';
import StyledCheckBox from 'app/shared-components/StyledCheckbox';
import {DragDropContext, Draggable, Droppable} from 'react-beautiful-dnd';
import {useTheme} from '@mui/material/styles';

const pageList = [
	{
		label: '20',
		value: 20,
	},
	{
		label: '40',
		value: 40,
	},
	{
		label: '60',
		value: 60,
	},
	{
		label: '80',
		value: 80,
	},
];

const StyledButton = styled(Button)(({theme}) => ({
	color: theme.palette.text.primary_30,
	height: 20,
	minHeight: 20,
	maxHeight: 20,
	'&:focus': {
		boxShadow: 'none',
	},
	'&:hover': {
		boxShadow: 'none',
		background: 'none',
		textDecoration: 'underline',
		color: theme.palette.text.secondary,
		'& svg path': {
			stroke: '#3E3E66',
		},
	},
	'&.selected': {
		textDecoration: 'underline',
		color: theme.palette.text.secondary,
	},
}));

const StyledEUButton = styled(Button)(({theme}) => ({
	height: 32,
	minHeight: 32,
	padding: '6px 16px',
	'&:hover, &:active, &:focus': {
		background: theme.palette.background.bg_5,
	},
}));

const StyledBox = styled(Box)(({theme}) => ({
	backgroundColor: theme.palette.background.paper,
	'@media (min-width: 767px)': {
		width: 340,
	},
	height: 36,
	borderTopLeftRadius: 8,
	borderTopRightRadius: 8,
	borderBottom: `1px solid ${theme.palette.divider}`,
}));

export default function PageStatusBar() {
	const theme = useTheme();
	const matchesXS = useMediaQuery(theme.breakpoints.down(420));
	const {pages, visibleCols} = useSelector(selectPagesData);
	const {rowsPerPage, hiddenPagesOnly, favoritesOnly, EUOnly, infiniteScroll} = useSelector(selectPagesFilter);
	const dispatch = useDispatch();
	const [anchorEl, setAnchorEl] = useState(null);
	const [pageSize, setPageSize] = useState(pageList[0]);
	const [selectedColumns, setSelectedColumns] = useState(visibleCols);
	const [colAnchorEl, setColAnchorEl] = useState(null);

	const handleOptionsClick = (event) => {
		setColAnchorEl(event.currentTarget);
	};

	const handleOptionsClose = () => {
		setColAnchorEl(null);
	};

	const handleColumnSelection = (columnAccessor) => {
		setSelectedColumns((prevColumns) => {
			return prevColumns.map((col) => {
				if (col.accessor === columnAccessor) {
					return {...col, visible: !col.visible};
				}
				return col;
			});
		});
	};

	const handleClick = (event) => {
		setAnchorEl(event.currentTarget);
	};

	const handleClose = () => {
		setAnchorEl(null);
	};

	useEffect(() => {
		const selectedPageObject = pageList.filter((pageObj) => pageObj.value === (rowsPerPage === -1 ? 20 : rowsPerPage))[0];
		setPageSize(selectedPageObject || pageList[0]);
	}, [rowsPerPage]);

	const handleApplyColumns = () => {
		dispatch(setVisibleCols(selectedColumns));
		handleOptionsClose();
	};

	const onDragEnd = (result) => {
		if (!result.destination) return;

		const reorderedCols = [...selectedColumns];
		const [removed] = reorderedCols.splice(result.source.index, 1);
		reorderedCols.splice(result.destination.index, 0, removed);

		setSelectedColumns([...reorderedCols]);
	};

	const open = Boolean(anchorEl);
	const id = open ? 'simple-popover' : undefined;

	const isAdmin = useSelector(selectIsAdmin);

	return (
		<Box className="flex items-center justify-between ">
			<Box className="flex md:w-full">
				<Box className="flex flex-1 space-y-10 md:flex-row md:space-y-0 md:items-center md:space-x-16">
					<StyledBox className="flex">
						{isAdmin && !matchesXS && (
							<Typography color="text.primary_30" variant="body2" className="flex items-center flex-1 pl-16 text-12">
								{formatNumberWithSpaces(pages?.filteredPagesCount)} pages found
							</Typography>
						)}

						<Typography
							color="text.primary"
							variant="body2"
							className={
								'flex items-center px-16 space-x-4 font-medium cursor-pointer text-12 hover:underline underline-offset-2 ' +
								(isAdmin ? '' : 'flex-1')
							}
							onClick={handleClick}
							style={{whiteSpace: 'nowrap'}}
						>
							{infiniteScroll ? <span>Infinite Scrolling</span> : <span>{pageSize?.label} per page</span>}
							<ArrowDownIcon />
						</Typography>
						<Divider orientation="vertical" flexItem style={{marginTop: 0, marginBottom: -8}} />
						<StyledMenu
							id={id}
							open={open}
							anchorEl={anchorEl}
							onClose={handleClose}
							anchorOrigin={{
								vertical: 'bottom',
								horizontal: 'left',
							}}
						>
							{pageList.map((page, key) => (
								<StyledMenuItem
									key={key}
									className="flex items-center justify-between"
									onClick={() => {
										// saveRowsPerPage("page", page.value);
										dispatch(setRowsPerPage(page.value));
										dispatch(setInfiniteScroll(false));
										handleClose();
									}}
								>
									<span>{page.label} ads per page</span>
									{pageSize.value === page.value && !infiniteScroll && (
										<span>
											<SmallTickIcon />
										</span>
									)}
								</StyledMenuItem>
							))}
							{/* <StyledMenuItem
                key="infinite-scrolling"
                className="flex items-center justify-between"
                onClick={() => {
                  dispatch(setInfiniteScroll(true));
                  dispatch(setPage(1));
                  handleClose();
                }}
              >
                <span>Infinite Scrolling</span>
                {infiniteScroll && (
                  <span>
                    <SmallTickIcon />
                  </span>
                )}
              </StyledMenuItem> */}
						</StyledMenu>

						<Typography
							color="text.primary"
							variant="body2"
							className="flex items-center px-8 space-x-4 font-medium cursor-pointer text-12 hover:underline underline-offset-2"
							onClick={handleOptionsClick}
							style={{whiteSpace: 'nowrap'}}
						>
							<ColumnIcon stroke={theme.palette.text.primary} />
							<span>Edit table</span>
						</Typography>

						<StyledMenu anchorEl={colAnchorEl} open={Boolean(colAnchorEl)} onClose={handleOptionsClose} id="edit-table" key="edit-table">
							<DragDropContext onDragEnd={onDragEnd}>
								<Droppable droppableId="columns">
									{(provided) => (
										<div {...provided.droppableProps} ref={provided.innerRef}>
											<Box className={`flex items-center justify-between h-32 px-12`}>
												<Typography className="text-10" color="text.secondary">
													<span>Column order</span>
												</Typography>
												<Typography className="text-10" color="text.secondary">
													<span>Visible</span>
												</Typography>
											</Box>
											{selectedColumns.map((column, index) => (
												<Draggable key={column.accessor} draggableId={column.accessor} index={index} isDragDisabled={column.disabled}>
													{(provided, snapshot) => (
														<StyledMenuItem
															ref={provided.innerRef}
															{...provided.draggableProps}
															{...provided.dragHandleProps}
															className={`flex items-center justify-between h-32 ${column.disabled ? 'opacity-80' : ''}`}
														>
															<Box className="flex items-center space-x-12">
																<span className="w-20" {...provided.dragHandleProps}>
																	{column.disabled ? <DragDropIcon /> : <DragDropIcon fill="#3E3E66" />}
																</span>
																<span className="w-20">{<column.icon size="20" />}</span>
																<span>{column.label}</span>
															</Box>
															<Box>
																<StyledCheckBox
																	checked={column.disabled || column.visible}
																	disabled={column.disabled}
																	onChange={() => handleColumnSelection(column.accessor)}
																/>
															</Box>
														</StyledMenuItem>
													)}
												</Draggable>
											))}
										</div>
									)}
								</Droppable>
							</DragDropContext>
							<Box className="flex items-center justify-between px-2 mt-12 space-x-6">
								<Divider />
								<Button fullWidth color="primary" variant="contained" onClick={handleOptionsClose}>
									Cancel
								</Button>
								<Button color="cta" variant="contained" fullWidth onClick={handleApplyColumns}>
									Apply
								</Button>
							</Box>
						</StyledMenu>
					</StyledBox>
					<Box className="hidden sm:block">
						{/* <StyledTooltip
              title={
                <Box
                  className="flex flex-col"
                  sx={{
                    width: 282,
                    padding: "12px 8px 8px 12px",
                    borderRadius: "6px",
                  }}
                >
                  <Box className="flex items-center">
                    <ReachIcon />
                    <Typography className="flex items-center px-4 text-14 font-500">
                      Reach & Reach Change
                    </Typography>
                  </Box>
                  <Box className="flex items-center">
                    <DuplicationIcon />
                    <Typography className="flex items-center px-4 text-14 font-500">
                      Ads Reach Change
                    </Typography>
                  </Box>
                  <Typography className="flex items-center px-4 pt-12 text-12">
                    These filters are tried to European region-targeted pages,
                    giving results solely on European countries
                  </Typography>
                </Box>
              }
              placement="bottom"
            >
            </StyledTooltip> */}
						<ComingSoonTooltip disabled={true}>
							<StyledEUButton
								startIcon={<EuropeIcon size={'16'} />}
								endIcon={<InfoIcon size={'16'} stroke={theme.palette.text.primary} />}
								color="primary"
								variant="contained"
								className="flex items-center justify-between mb-6 mr-6 hover:border"
								// onClick={() => dispatch(toggleEUOnly())}
							>
								European region filters
							</StyledEUButton>
						</ComingSoonTooltip>
					</Box>
				</Box>
				<Box className="flex items-center">
					{/* Hidden & Favorite ads */}
					<StyledButton
						startIcon={hiddenPagesOnly ? <HiddenEyeIcon fill="#50CD89" /> : <OpenEyeIcon size="16" fill="#9696B3" />}
						className={hiddenPagesOnly ? 'selected' : ''}
						variant="text"
						onClick={() => dispatch(toggleHiddenOnly())}
					>
						Hidden
					</StyledButton>
					<StyledButton
						startIcon={favoritesOnly ? <StarFilledIcon /> : <StarIcon />}
						variant="text"
						onClick={() => dispatch(toggleFavouritesOnly())}
						className={favoritesOnly ? 'selected' : ''}
					>
						Favorites
					</StyledButton>
				</Box>
			</Box>
		</Box>
	);
}
