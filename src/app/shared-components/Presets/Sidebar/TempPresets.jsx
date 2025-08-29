import {Box, styled, Menu, MenuItem, Divider, useTheme, Dialog} from '@mui/material';
import {
	MoreHorizentalIcon,
	EditFiltersIcon,
	EditIcon,
	MakeCopyIcon,
	ReceiveUpdateIcon,
	StoreDeleteIcon,
	PresetsEditIcon,
} from 'app/shared-components/svgs';
import {PresetsFilter} from './PresetsFilters';
import {useDispatch} from 'react-redux';
import {pagesSetAllState, pageInitialState} from 'app/main/pages-page/store/filterSlice';
import {useRef, useState, useEffect} from 'react';
import {useCreatePresetMutation, useUpdatePresetMutation} from 'app/main/presets/api';
import {ChangeNamePopover} from 'app/main/presets/PresetCard';
import {EditFilterPopover} from 'app/main/presets/EditFilterPopover';
import {DeletePresetConfirmDialog} from 'app/main/presets/PresetCard';
import {setCurrentPagePresetName} from 'app/main/presets/store/filterSlice';

const StyledBox = styled(Box)(() => ({
	display: 'flex',
	flexDirection: 'column',
	padding: 8,
	gap: 6,
	borderRadius: 8,
	cursor: 'pointer',
	':hover': {
		background: 'rgba(255, 255, 255, 0.5)',
	},
}));

const StyledTitleBox = styled(Box)(() => ({
	display: 'flex',
	flexDirection: 'column',
	alignItems: 'flex-start',
	gap: 2,
}));

const StyledContent = styled(Box)(() => ({
	display: 'flex',
	flexDirection: 'row',
	flexWrap: 'wrap',
	alignItems: 'flex-start',
	gap: 4,
}));

const StyledFilterMenu = styled(({minWidth, overFlow, ...otherProps}) => <Menu {...otherProps} />)(({theme, minWidth, overFlow}) => ({
	left: '-18px',
	'& .MuiPaper-root': {
		boxShadow: '0px 0px 1px rgba(0, 0, 0, 0.5), 0px 4px 5px rgba(10, 19, 53, 0.08)',
		borderRadius: '8px',
		minWidth: minWidth,
		padding: '4px',
		marginTop: '4px',
		left: '482px',
		overflow: overFlow,
	},
	'& .MuiList-root': {
		padding: '0px',
	},
}));

const StyledMenuItem = styled(MenuItem)(({theme, itemstate}) => ({
	fontSize: 14,
	fontWeight: 500,
	lineHeight: '20px',
	minHeight: 32,
	padding: '6px 8px',
	borderRadius: '4px',
	gap: '8px',
	'&:hover': {
		background: theme.palette.text.primary_5,
	},
	'&.disabled': {
		opacity: 0.38,
		cursor: 'default',
		'&:hover': {
			background: 'none',
		},
	},
	...(itemstate === 'active' && {
		background: theme.palette.text.primary_5,
	}),
}));

const StyledDialog = styled(Dialog)(() => ({
	borderRadius: 'none',
	'& .muiltr-15cra0c-MuiPaper-root-MuiDialog-paper': {
		borderRadius: '8px',
		margin: '0',
		boxShadow: 'none',
		position: 'fixed',
		top: '90%',
		background: 'transparent',
	},
}));

const NotificationDialog = ({open, handleClose, text, handleUndo, icon}) => {
	return (
		<StyledDialog open={open} onClose={handleClose}>
			<div className="text-[12px] font-[400] leading-[16px] flex flex-row p-[16px] gap-[8px] bg-[#242424] rounded-[8px]">
				{icon}
				<span className="text-[#FFF]">{text}</span>
				{handleUndo && (
					<span className="text-[#50CD89] cursor-pointer" onClick={handleUndo}>
						Undo
					</span>
				)}
			</div>
		</StyledDialog>
	);
};

export const TempPresets = ({item, updatePresets, type}) => {
	const theme = useTheme();
	const dispatch = useDispatch();

	const [showActionMenu, setShowActionMenu] = useState(false);

	const createdAt = item.createdAt;
	const lastUpdatedAt = new Date();
	const createdAtDate = new Date(createdAt);
	const lastUpdatedAtDate = new Date(lastUpdatedAt);
	const timeDifferenceInMs = Math.abs(createdAtDate.getTime() - lastUpdatedAtDate.getTime());

	const timeDifferenceInTimes = timeDifferenceInMs / (1000 * 3600);
	const timeDifferenceInDays = timeDifferenceInTimes / 24;
	const timeDifferenceInMonths = timeDifferenceInDays / 30;
	const timeDifferenceInYears = timeDifferenceInDays / 365;

	const timesDifference = Math.floor(timeDifferenceInTimes);
	const daysDifference = Math.floor(timeDifferenceInDays);
	const monthsDifference = Math.floor(timeDifferenceInMonths);
	const yearsDifference = Math.floor(timeDifferenceInYears);

	const setPresetsFilter = () => {
		dispatch(pagesSetAllState({...pageInitialState, ...item.setting}));
		dispatch(setCurrentPagePresetName(item.name));
	};

	// active Menu

	const [anchorEl, setAnchorEl] = useState(null);
	const open = Boolean(anchorEl);

	const handleClose = (e) => {
		setAnchorEl(null);
	};

	const [showNotification, setShowNotification] = useState({
		show: false,
		handleClose: null,
		text: '',
	});

	const [
		duplicatePreset,
		{
			data: duplicatePresetData,
			isSuccess: isSuccessCreatePreset,
			isLoading: isCreatingPreset,
			error: errorCreatePreset,
			isError: isErrorCreatePreset,
		},
	] = useCreatePresetMutation();

	const handleMakeCopy = () => {
		duplicatePreset({
			presetName: `${item.name} (duplicated)`,
			isPagePreset: item.isPageSetting,
			isGeneralRecomm: false,
			setting: item.setting,
		});

		setShowNotification({
			show: true,
			handleClose: () => {
				setShowNotification((state) => ({
					...state,
					show: false,
					handleClose: null,
				}));
			},
			icon: (
				<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
					<path d="M4.66675 8.38063L6.88897 10.6663L11.3334 5.33301" stroke="white" strokeLinecap="round" strokeLinejoin="round" />
				</svg>
			),
			text: 'Preset duplicated',
		});
		setShowActionMenu(false);
	};

	useEffect(() => {
		if (isSuccessCreatePreset && duplicatePresetData) {
			updatePresets('DUPLICATE', {
				originId: item.id,
				duplicateData: duplicatePresetData,
			});
		}
	}, [isSuccessCreatePreset, duplicatePresetData, isCreatingPreset, errorCreatePreset, isErrorCreatePreset]);

	// change Name
	const [updatePresetNameMutation, {data, isSuccess, isLoading, error, isError}] = useUpdatePresetMutation();

	const [changeNamePopoverStatus, setChangeNamePopoverStatus] = useState({
		open: false,
		anchorEl: null,
	});

	const handleCloseChangeNamePopover = () => {
		setChangeNamePopoverStatus({
			open: false,
			anchorEl: null,
		});
	};

	const handleChangeNameClick = (e) => {
		setChangeNamePopoverStatus({
			open: true,
			anchorEl: anchorEl,
		});
		setShowActionMenu(false);
	};

	const handleChangeName = (changedName) => {
		if (changedName) {
			updatePresetNameMutation({
				id: item.id,
				presetName: changedName,
				setting: item.setting,
			});
			setChangeNamePopoverStatus({
				open: false,
				anchorEl: null,
			});
		}
	};

	useEffect(() => {
		if (isSuccess && data) {
			updatePresets('UPDATE NAME', data);
			setShowNotification({
				show: true,
				handleClose: () => {
					setShowNotification((state) => ({
						...state,
						show: false,
						handleClose: null,
					}));
				},
				icon: (
					<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
						<path d="M4.66675 8.38063L6.88897 10.6663L11.3334 5.33301" stroke="white" strokeLinecap="round" strokeLinejoin="round" />
					</svg>
				),
				text: 'Name saved',
			});
		}
	}, [isSuccess, data, isLoading, error, isError]);

	// edit

	const [
		updatePresetMutation,
		{
			data: updatedPresetData,
			isSuccess: isSuccessUpdatePreset,
			isLoading: isUpdatingPreset,
			error: errorUpdatePreset,
			isError: isErrorUpdatePreset,
		},
	] = useCreatePresetMutation();

	const [editFilterPopoverStatus, setEditFilterPopoverStatus] = useState({
		open: false,
		anchorEl: null,
	});

	const handleCloseEditFilterPopover = () => {
		setEditFilterPopoverStatus({
			open: false,
			anchorEl: null,
		});
	};

	const handleEditFilters = (e) => {
		setEditFilterPopoverStatus({
			open: true,
			anchorEl: anchorEl,
		});
		setShowActionMenu(false);
	};

	const handleSavePresetFilters = (changedPreset) => {
		updatePresetMutation({
			presetName: changedPreset.name,
			isPagePreset: changedPreset.isPageSetting,
			isGeneralRecomm: false,
			setting: changedPreset.setting,
		});
		setEditFilterPopoverStatus({
			open: false,
			anchorEl: null,
		});
		setShowNotification({
			show: true,
			handleClose: () => {
				setShowNotification((state) => ({
					...state,
					show: false,
					handleClose: null,
				}));
			},
			icon: (
				<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
					<path d="M4.66675 8.38063L6.88897 10.6663L11.3334 5.33301" stroke="white" strokeLinecap="round" strokeLinejoin="round" />
				</svg>
			),
			text: 'Preset filter updated',
		});
		setShowActionMenu(false);
	};

	useEffect(() => {
		if (isSuccessUpdatePreset && updatedPresetData) {
			updatePresets('UPDATE FILTER', {
				originId: item.id,
				updatedData: updatedPresetData,
			});
		}
	}, [isSuccessCreatePreset, updatedPresetData, isUpdatingPreset, errorUpdatePreset, isErrorUpdatePreset]);

	// delete

	const [showDeleteConfirmDialog, setShowDeleteConfirmDialog] = useState(false);

	const handleDeletePresetConfirm = (e) => {
		setAnchorEl(null);
		setShowDeleteConfirmDialog(true);
	};

	return (
		<>
			<StyledBox onClick={setPresetsFilter}>
				<StyledTitleBox>
					<Box className="flex w-full justify-between items-center">
						<p className={`font-medium text-14 text-[${theme.palette.background.bg_color}]`}>{item.name}</p>
						<Box
							onClick={(event) => {
								setAnchorEl(event.currentTarget);
								event.stopPropagation();
							}}
							sx={{
								cursor: 'pointer',
								width: 20,
								height: 20,
								display: 'flex',
								alignItems: 'center',
								justifyContent: 'center',
								borderRadius: '4px !important',
								':hover': {
									border: '1.5px solid #BFBFBF',
								},
							}}
							anchorEl={anchorEl}
						>
							<MoreHorizentalIcon />
						</Box>
					</Box>
					<p className="font-medium text-12 text-[#999999]">
						{yearsDifference > 0 ? (
							<>
								Last updated {yearsDifference} <span>years ago</span>
							</>
						) : monthsDifference > 0 ? (
							<>
								Last updated {monthsDifference} <span>months ago</span>
							</>
						) : daysDifference > 0 ? (
							<>
								Last updated {daysDifference} <span>days ago</span>
							</>
						) : timesDifference > 0 ? (
							<>
								Last updated {timesDifference} <span>hours ago</span>
							</>
						) : (
							<span>No updates</span>
						)}
					</p>
				</StyledTitleBox>
				<StyledContent>
					<PresetsFilter preset={item} type={type} />
				</StyledContent>
			</StyledBox>

			<StyledFilterMenu
				id="basic-menu"
				anchorEl={anchorEl}
				open={open}
				overFlow="visible"
				onClose={handleClose}
				disableAutoFocus
				MenuListProps={{
					'aria-labelledby': 'basic-button',
				}}
			>
				<StyledMenuItem className="rounded-[4px] font-[500] text-[14px] text-[#242424]" theme={theme} onClick={handleMakeCopy}>
					<MakeCopyIcon />
					<span>Make a copy</span>
				</StyledMenuItem>
				<Divider style={{marginTop: 4, marginBottom: 4}} />
				<StyledMenuItem className="rounded-[4px] font-[500] text-[14px] text-[#242424]" theme={theme}>
					<ReceiveUpdateIcon stroke={'#242424'} />
					<span>Receive updates</span>
				</StyledMenuItem>
				<StyledMenuItem className="rounded-[4px] font-[500] text-[14px] text-[#242424]" theme={theme} onClick={handleChangeNameClick}>
					<PresetsEditIcon />
					<span>Change name</span>
				</StyledMenuItem>
				<StyledMenuItem className="rounded-[4px] font-[500] text-[14px] text-[#242424]" theme={theme} onClick={handleEditFilters}>
					<EditFiltersIcon />
					<span>Edit filters</span>
				</StyledMenuItem>
				<Divider style={{marginTop: 4, marginBottom: 4}} />
				<StyledMenuItem className="rounded-[4px] font-[500] text-[14px] text-[#D12626]" theme={theme} onClick={handleDeletePresetConfirm}>
					<StoreDeleteIcon />
					<span>Delete</span>
				</StyledMenuItem>
			</StyledFilterMenu>

			{changeNamePopoverStatus.open && (
				<ChangeNamePopover
					open={changeNamePopoverStatus.open}
					anchorEl={changeNamePopoverStatus.anchorEl}
					handleClose={handleCloseChangeNamePopover}
					handleChangeName={handleChangeName}
					defaultvalue={item.name}
				/>
			)}

			{editFilterPopoverStatus.open && (
				<EditFilterPopover
					open={editFilterPopoverStatus.open}
					anchorEl={editFilterPopoverStatus.anchorEl}
					handleClose={handleCloseEditFilterPopover}
					handleSave={handleSavePresetFilters}
					preset={item}
				/>
			)}

			{showDeleteConfirmDialog && (
				<DeletePresetConfirmDialog
					open={showDeleteConfirmDialog}
					presetName={item.name}
					presetId={item.id}
					updatePresets={updatePresets}
					handleClose={() => {
						setShowDeleteConfirmDialog(() => false);
						setAnchorEl(null);
					}}
				/>
			)}

			<NotificationDialog
				open={showNotification.show}
				handleClose={showNotification.handleClose}
				text={showNotification.text}
				icon={showNotification.icon}
			/>
		</>
	);
};
