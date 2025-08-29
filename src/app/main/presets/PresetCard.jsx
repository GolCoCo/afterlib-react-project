import React, {useEffect, useRef, useState} from 'react';
import {Box, Divider, Menu, MenuItem, Button, Dialog, DialogActions, DialogContent, Popover, Skeleton} from '@mui/material';
import {ImageWithSkeleton} from '../homepage/components/Common';
import styled from 'styled-components';
import {useTheme} from '@mui/styles';
import {FilterContainer} from './PresetFilterContainer';
import {EditFilterPopover} from './EditFilterPopover';
import {useCreatePresetMutation, useDeletePresetMutation, useUpdatePresetMutation} from './api';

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

export const DeletePresetConfirmDialog = ({open, handleClose, presetName, presetId, updatePresets}) => {
	const [deletePreset, {data, isSuccess, error, isError, isLoading}] = useDeletePresetMutation();
	const preventDelete = useRef(false);
	const [showUndoDialog, setShowUndoDialog] = useState(false);

	useEffect(() => {
		if ((isSuccess && data) || (isError && error)) {
			updatePresets('DELETE', {presetId});
			handleClose();
		}
	}, [isSuccess, data, isError, error]);

	const handleDeletePresetConfirm = () => {
		setShowUndoDialog(true);
		setTimeout(() => {
			if (preventDelete.current == false) {
				handleDeletePreset();
			}
		}, 5000);
	};

	const handleDeletePreset = () => {
		deletePreset({id: presetId});
		preventDelete.current = true;
		setShowUndoDialog(false);
		// updatePresets('DELETE', {presetId});
	};

	const handleUndo = () => {
		preventDelete.current = true;
		setShowUndoDialog(false);
		handleClose();
	};

	const UndoDialog = ({open, handleClose}) => {
		return (
			<NotificationDialog
				open={open}
				handleClose={handleClose}
				text={'Preset deleted'}
				handleUndo={handleUndo}
				icon={
					<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
						<path
							d="M4 3.33333H12M6 3.33333V3.33333C7.05128 2.10684 8.94872 2.10684 10 3.33333V3.33333M6.66667 13.3333H9.33333C10.4379 13.3333 11.3333 12.4379 11.3333 11.3333V6.33333C11.3333 5.78105 10.8856 5.33333 10.3333 5.33333H5.66667C5.11438 5.33333 4.66667 5.78105 4.66667 6.33333V11.3333C4.66667 12.4379 5.5621 13.3333 6.66667 13.3333Z"
							stroke="white"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
					</svg>
				}
			/>
		);
	};
	return (
		<>
			<Dialog
				open={open}
				onClose={handleClose}
				className={`font-[550] p-0 ${showUndoDialog || isLoading || isSuccess || isError ? 'hidden' : ''}`}
			>
				<DialogContent className="p-[16px] min-w-[300px] m-0">
					<div className="text-[#242424] font-500 text-center text-[18px] select-none">
						Are you sure you want to <br />
						delete “{presetName}” <br />
						preset?
					</div>
				</DialogContent>
				<DialogActions className="flex flex-row p-[16px] pt-[0px] items-center justify-center gap-[8px]">
					<Button
						className="flex flex-row justify-center items-center p-[8px] gap-[4px] border-solid border-[#D0D0D0] rounded-[8px] bg-[#FFF] text-[#242424] font-550 border-[1px] hover:border-[2px] hover:p-[7px] min-h-[37px] w-1/2 text-[12px]"
						onClick={handleClose}
					>
						<span>Cancel</span>
					</Button>
					<Button
						className="flex flex-row justify-center items-center p-[8px] gap-[4px] border-solid border-[#D0D0D0] rounded-[8px] bg-[#FFF] text-[#D12626] font-550 border-[1px] hover:border-[2px] hover:p-[7px] min-h-[37px] w-1/2 text-[12px]"
						onClick={handleDeletePresetConfirm}
					>
						<svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
							<path
								d="M4.5 3.33333H12.5M6.5 3.33333V3.33333C7.55128 2.10684 9.44872 2.10684 10.5 3.33333V3.33333M7.16667 13.3333H9.83333C10.9379 13.3333 11.8333 12.4379 11.8333 11.3333V6.33333C11.8333 5.78105 11.3856 5.33333 10.8333 5.33333H6.16667C5.61438 5.33333 5.16667 5.78105 5.16667 6.33333V11.3333C5.16667 12.4379 6.0621 13.3333 7.16667 13.3333Z"
								stroke="currentColor"
								strokeWidth="1.5"
								strokeLinecap="round"
								strokeLinejoin="round"
							/>
						</svg>

						<span>Delete</span>
					</Button>
				</DialogActions>
			</Dialog>
			{showUndoDialog && <UndoDialog open={showUndoDialog} handleClose={handleDeletePreset} />}
		</>
	);
};

export const ChangeNamePopover = ({open, anchorEl, handleClose, handleChangeName, defaultvalue}) => {
	const [name, setName] = useState(defaultvalue);
	return (
		<Popover
			anchorOrigin={{
				vertical: 'bottom',
				horizontal: 'center',
			}}
			transformOrigin={{
				vertical: 'top',
				horizontal: 'center',
			}}
			open={open}
			anchorEl={anchorEl}
			onClose={() => handleClose()}
			PaperProps={{
				style: {marginTop: '5px'},
			}}
		>
			<div className="flex w-full flex-col justify-center items-start p-0 max-h-[500px] bg-[#FFF] border-[1px] border-solid border-[#D0D0D0] rounded-[8px] overflow-hidden top-[10px]">
				<div className="w-full flex flex-row justify-between items-center p-[6px] gap-[6px] text-[#3D3D3D] font-[600] leading-[14px] text-[11px] bg-[#F5F5F5] border-b-[1px] border-solid border-[#D0D0D0] rounded-t-[8px]">
					<div
						className="p-[4px] gap-[4px] m-0 rounded-[4px] cursor-pointer border-0 hover:border-[2px] border-solid border-[#BFBFBF] hover:p-[2px] hover:bg-[#FFF] select-none"
						onClick={() => handleClose()}
					>
						Cancel
					</div>
					<div
						className="flex flex-row justify-center items-center p-[4px] gap-[4px] m-0 rounded-[4px] cursor-pointer border-0 hover:border-[2px] border-solid border-[#BFBFBF] hover:p-[2px] hover:bg-[#FFF] select-none"
						onClick={() => handleChangeName(name)}
					>
						<svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
							<path d="M3.5 6.28571L5.16667 8L8.5 4" stroke="#242424" strokeLinecap="round" strokeLinejoin="round" />
						</svg>
						<span>Save</span>
					</div>
				</div>
				<div className="p-[12px]">
					<input
						className="bg-[#FFF] border-[1px] border-solid border-[#D0D0D0] rounded-[8px] p-[8px] font-[450] text-[12px] leading-[16px] text-[#242424]"
						value={name}
						onChange={(e) => setName(e.target.value)}
					/>
				</div>
			</div>
		</Popover>
	);
};

export const StyledFilterMenu = styled(({minWidth, overFlow, ...otherProps}) => <Menu {...otherProps} />)(
	({theme, minWidth, overFlow}) => ({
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
	}),
);

export const StyledMenuItem = styled(MenuItem)(({theme, itemstate}) => ({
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

export const PresetCard = ({preset, updatePresets, isSuggested}) => {
	const theme = useTheme();
	const [anchorEl, setAnchorEl] = useState(null);
	const open = Boolean(anchorEl);
	const [showActionMenuButton, setShowActionMenuButton] = useState(false);
	const [showActionMenu, setShowActionMenu] = useState(false);
	const [showDeleteConfirmDialog, setShowDeleteConfirmDialog] = useState(false);
	const [changeNamePopoverStatus, setChangeNamePopoverStatus] = useState({
		open: false,
		anchorEl: null,
	});
	const [editFilterPopoverStatus, setEditFilterPopoverStatus] = useState({
		open: false,
		anchorEl: null,
	});
	const [showNotification, setShowNotification] = useState({
		show: false,
		handleClose: null,
		text: '',
	});

	const [updatePresetNameMutation, {data, isSuccess, isLoading, error, isError}] = useUpdatePresetMutation();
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

	useEffect(() => {
		if (isSuccessCreatePreset && duplicatePresetData) {
			updatePresets('DUPLICATE', {
				originId: preset.id,
				duplicateData: duplicatePresetData,
			});
		}
	}, [isSuccessCreatePreset, duplicatePresetData, isCreatingPreset, errorCreatePreset, isErrorCreatePreset]);

	useEffect(() => {
		if (isSuccessUpdatePreset && updatedPresetData) {
			updatePresets('UPDATE FILTER', {
				originId: preset.id,
				updatedData: updatedPresetData,
			});
		}
	}, [isSuccessCreatePreset, updatedPresetData, isUpdatingPreset, errorUpdatePreset, isErrorUpdatePreset]);

	useEffect(() => {
		if (!anchorEl) {
			setChangeNamePopoverStatus({
				open: false,
				anchorEl: null,
			});
			setShowActionMenu(false);
		}
	}, [anchorEl]);

	const handleClick = (e) => {
		setShowActionMenu(true);
		setAnchorEl(e.currentTarget);
	};
	const handleClose = (e) => {
		setAnchorEl(null);
		setShowActionMenu(false);
	};
	const handleDeletePresetConfirm = (e) => {
		setAnchorEl(null);
		setShowDeleteConfirmDialog(true);
	};
	const handleMouseLeave = (e) => {
		setShowActionMenuButton(false);
	};
	const handleMouseEnter = () => {
		setShowActionMenuButton(true);
		setAnchorEl(null);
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
				id: preset.id,
				presetName: changedName,
				setting: preset.setting,
			});
			setChangeNamePopoverStatus({
				open: false,
				anchorEl: null,
			});
		}
	};
	const handleCloseChangeNamePopover = () => {
		setChangeNamePopoverStatus({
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
	const handleCloseEditFilterPopover = () => {
		setEditFilterPopoverStatus({
			open: false,
			anchorEl: null,
		});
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
	const handleMakeCopy = () => {
		duplicatePreset({
			presetName: `${preset.name} (duplicated)`,
			isPagePreset: preset.isPageSetting,
			isGeneralRecomm: false,
			setting: preset.setting,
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
		// setShowDuplicatesNotification(true);
		setShowActionMenu(false);
	};
	return (
		<Box
			className="flex flex-col h-fit p-0 bg-[#FFF] border-[0.5px] border-solid border-[#D0D0D0] rounded-[8px] select-none"
			onMouseEnter={handleMouseEnter}
			onMouseLeave={handleMouseLeave}
		>
			<Box className="flex flex-row justify-between items-center p-[8px] gap-[8px] h-fit border-b-[0.5px] border-solid border-[#D0D0D0]">
				{showDeleteConfirmDialog && (
					<DeletePresetConfirmDialog
						open={showDeleteConfirmDialog}
						presetName={preset.name}
						presetId={preset.id}
						updatePresets={updatePresets}
						handleClose={() => {
							setShowDeleteConfirmDialog(() => false);
							setAnchorEl(null);
						}}
					/>
				)}
				{changeNamePopoverStatus.open && (
					<ChangeNamePopover
						open={changeNamePopoverStatus.open}
						anchorEl={changeNamePopoverStatus.anchorEl}
						handleClose={handleCloseChangeNamePopover}
						handleChangeName={handleChangeName}
						defaultvalue={preset.name}
					/>
				)}
				{editFilterPopoverStatus.open && (
					<EditFilterPopover
						open={editFilterPopoverStatus.open}
						anchorEl={editFilterPopoverStatus.anchorEl}
						handleClose={handleCloseEditFilterPopover}
						handleSave={handleSavePresetFilters}
						preset={preset}
					/>
				)}
				<NotificationDialog
					open={showNotification.show}
					handleClose={showNotification.handleClose}
					text={showNotification.text}
					icon={showNotification.icon}
				/>
				<div className="flex flex-row justify-start items-center gap-[8px] p-0">
					{preset.isPageSetting ? (
						// Page Icon
						<svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg">
							<rect x="0.333374" width="24" height="24" rx="4" fill="#F2F2F2" />
							<path
								d="M7.00006 10.0001L17.6667 10.0001M12.3334 17.3334V10.0001M17.6667 16.0001V8.00008C17.6667 7.2637 17.0698 6.66675 16.3334 6.66675L8.33339 6.66675C7.59701 6.66675 7.00006 7.2637 7.00006 8.00008L7.00006 16.0001C7.00006 16.7365 7.59702 17.3334 8.33339 17.3334H16.3334C17.0698 17.3334 17.6667 16.7365 17.6667 16.0001Z"
								stroke="#3D3D3D"
								strokeWidth="1.5"
								strokeLinecap="round"
								strokeLinejoin="round"
							/>
						</svg>
					) : (
						// Ad Icon
						<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
							<rect width="24" height="24" rx="4" fill="#F2F2F2" />
							<path
								d="M10 14H8C6.89543 14 6 13.1046 6 12V8C6 6.89543 6.89543 6 8 6H12C13.1046 6 14 6.89543 14 8V10M12 18H16C17.1046 18 18 17.1046 18 16V12C18 10.8954 17.1046 10 16 10H12C10.8954 10 10 10.8954 10 12V16C10 17.1046 10.8954 18 12 18Z"
								stroke="#3D3D3D"
								strokeWidth="1.5"
								strokeLinecap="round"
								strokeLinejoin="round"
							/>
						</svg>
					)}
					<span className="font-[700] text-[18px] text-[#242424]">{preset.name}</span>
				</div>
				{!isSuggested && (
					<button
						aria-controls={open ? 'basic-menu' : undefined}
						aria-haspopup="true"
						aria-expanded={open ? 'true' : undefined}
						onClick={handleClick}
						className={`flex items-center justify-center gap-[4px] p-[4px] bg-[#fff] ${
							!!anchorEl ? 'border-[2px]' : 'border-[1px]'
						} hover:border-[2px] hover:p-[3px] border-solid border-[#BFBFBF] rounded-[4px] w-[20px] h-[20px] ${
							showActionMenuButton ? '' : ' opacity-0'
						}`}
					>
						<svg width="13" height="12" viewBox="0 0 13 12" fill="none" xmlns="http://www.w3.org/2000/svg" className="min-h-[12px] min-w-[12px]">
							<path
								d="M3.33325 6.5C3.60825 6.5 3.83325 6.275 3.83325 6C3.83325 5.725 3.60825 5.5 3.33325 5.5C3.05825 5.5 2.83325 5.725 2.83325 6C2.83325 6.275 3.05825 6.5 3.33325 6.5Z"
								stroke="#242424"
								strokeLinecap="round"
								strokeLinejoin="round"
							/>
							<path
								d="M6.33325 6.5C6.60825 6.5 6.83325 6.275 6.83325 6C6.83325 5.725 6.60825 5.5 6.33325 5.5C6.05825 5.5 5.83325 5.725 5.83325 6C5.83325 6.275 6.05825 6.5 6.33325 6.5Z"
								stroke="#242424"
								strokeLinecap="round"
								strokeLinejoin="round"
							/>
							<path
								d="M9.33325 6.5C9.60825 6.5 9.83325 6.275 9.83325 6C9.83325 5.725 9.60825 5.5 9.33325 5.5C9.05825 5.5 8.83325 5.725 8.83325 6C8.83325 6.275 9.05825 6.5 9.33325 6.5Z"
								stroke="#242424"
								strokeLinecap="round"
								strokeLinejoin="round"
							/>
						</svg>
					</button>
				)}

				{!!anchorEl && showActionMenuButton && (
					<StyledFilterMenu
						id="basic-menu"
						anchorEl={anchorEl}
						open={showActionMenu}
						overFlow="visible"
						onClose={handleClose}
						disableAutoFocus
						MenuListProps={{
							'aria-labelledby': 'basic-button',
						}}
					>
						<StyledMenuItem className="rounded-[4px] font-[500] text-[14px] text-[#242424]" theme={theme} onClick={handleMakeCopy}>
							<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
								<path
									d="M7.5 12.5H4.5C3.39543 12.5 2.5 11.6046 2.5 10.5V4.5C2.5 3.39543 3.39543 2.5 4.5 2.5H10.5C11.6046 2.5 12.5 3.39543 12.5 4.5V7.5M9.5 17.5H15.5C16.6046 17.5 17.5 16.6046 17.5 15.5V9.5C17.5 8.39543 16.6046 7.5 15.5 7.5H9.5C8.39543 7.5 7.5 8.39543 7.5 9.5V15.5C7.5 16.6046 8.39543 17.5 9.5 17.5Z"
									stroke="#242424"
									strokeWidth="1.5"
									strokeLinecap="round"
									strokeLinejoin="round"
								/>
							</svg>
							<span>Make a copy</span>
						</StyledMenuItem>
						<Divider style={{marginTop: 4, marginBottom: 4}} />
						<StyledMenuItem className="rounded-[4px] font-[500] text-[14px] text-[#242424]" theme={theme}>
							<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
								<path
									d="M10.0001 4.58333C12.3012 4.58333 14.1667 6.44881 14.1667 8.75V10.4896C14.1667 10.9794 14.3465 11.4522 14.6719 11.8183L15.2809 12.5035C16.1408 13.4708 15.4541 15 14.1598 15H5.84031C4.54604 15 3.85933 13.4708 4.7192 12.5035L5.3282 11.8183C5.65362 11.4522 5.83338 10.9794 5.83338 10.4896L5.83339 8.75C5.83339 6.44881 7.69887 4.58333 10.0001 4.58333ZM10.0001 4.58333V2.5M9.16668 17.5H10.8333"
									stroke="#242424"
									strokeWidth="1.5"
									strokeLinecap="round"
									strokeLinejoin="round"
								/>
							</svg>

							<span>Receive updates</span>
						</StyledMenuItem>
						<StyledMenuItem className="rounded-[4px] font-[500] text-[14px] text-[#242424]" theme={theme} onClick={handleChangeNameClick}>
							<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
								<path
									d="M3.3335 5.8335H16.6668M5.83345 10.0002H14.1668M9.16678 14.1668H10.8334"
									stroke="#242424"
									strokeWidth="1.5"
									strokeLinecap="round"
									strokeLinejoin="round"
								/>
							</svg>

							<span>Change name</span>
						</StyledMenuItem>
						<StyledMenuItem className="rounded-[4px] font-[500] text-[14px] text-[#242424]" theme={theme} onClick={handleEditFilters}>
							<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
								<path
									d="M12.5 5.4165L14.5833 7.49984M3.33331 16.6665V14.5832L13.9583 3.95817C14.5336 3.38287 15.4664 3.38287 16.0416 3.95817V3.95817C16.6169 4.53347 16.6169 5.46621 16.0416 6.0415L5.41665 16.6665H3.33331Z"
									stroke="#242424"
									strokeWidth="1.5"
									strokeLinecap="round"
									strokeLinejoin="round"
								/>
							</svg>

							<span>Edit filters</span>
						</StyledMenuItem>
						<Divider style={{marginTop: 4, marginBottom: 4}} />
						<StyledMenuItem className="rounded-[4px] font-[500] text-[14px] text-[#D12626]" theme={theme} onClick={handleDeletePresetConfirm}>
							<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
								<path
									d="M7.5 12.5H4.5C3.39543 12.5 2.5 11.6046 2.5 10.5V4.5C2.5 3.39543 3.39543 2.5 4.5 2.5H10.5C11.6046 2.5 12.5 3.39543 12.5 4.5V7.5M9.5 17.5H15.5C16.6046 17.5 17.5 16.6046 17.5 15.5V9.5C17.5 8.39543 16.6046 7.5 15.5 7.5H9.5C8.39543 7.5 7.5 8.39543 7.5 9.5V15.5C7.5 16.6046 8.39543 17.5 9.5 17.5Z"
									stroke="currentColor"
									strokeWidth="1.5"
									strokeLinecap="round"
									strokeLinejoin="round"
								/>
							</svg>
							<span>Delete</span>
						</StyledMenuItem>
					</StyledFilterMenu>
				)}
			</Box>
			<Box className="flex flex-wrap p-[8px] gap-[6px]">
				<FilterContainer preset={preset} />
			</Box>
			<Box className="flex flex-wrap">
				<ImageWithSkeleton
					width={'50%'}
					imageRandom={false}
					src={`https://cdn.afterlib.com/${preset.imageUrls[0]}`}
					className="w-1/2 border-1 border-t-0 border-l-0 border-[#FFFFFF]"
				/>
				<ImageWithSkeleton
					width={'50%'}
					imageRandom={false}
					src={`https://cdn.afterlib.com/${preset.imageUrls[1]}`}
					className="w-1/2 border-1 border-t-0 border-r-0  border-[#FFFFFF]"
				/>
				<ImageWithSkeleton
					width={'50%'}
					imageRandom={false}
					src={`https://cdn.afterlib.com/${preset.imageUrls[2]}`}
					className="w-1/2 border-1 border-b-0 border-l-0 border-[#FFFFFF]"
				/>
				<ImageWithSkeleton
					width={'50%'}
					imageRandom={false}
					src={`https://cdn.afterlib.com/${preset.imageUrls[3]}`}
					className="w-1/2 border-1 border-b-0 border-r-0  border-[#FFFFFF]"
				/>
			</Box>
			<Box className="flex flex-row align-middle justify-center p-[12px] gap-[6px] border-t-[0.5px] border-solid border-[#D0D0D0]">
				<button className="flex flex-row gap-[8px] w-full p-[16px] align-middle justify-center rounded-[8px] bg-[#242424] hover:bg-[#3D3D3D] transition-all">
					<svg width="21" height="21" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg">
						<path
							d="M11.6576 11.8176L16.3333 16.4934M8.41665 13.1601C10.948 13.1601 13 11.108 13 8.57674C13 6.04544 10.948 3.99341 8.41665 3.99341C5.88534 3.99341 3.83331 6.04544 3.83331 8.57674C3.83331 11.108 5.88534 13.1601 8.41665 13.1601Z"
							stroke="white"
							strokeWidth="1.5"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
					</svg>

					<span className="text-[14px] font-[700] text-[#FFF]">Try this preset</span>
				</button>
			</Box>
		</Box>
	);
};

export const PresetCardSkeleton = () => {
	return (
		<Box className="flex flex-col h-fit p-0 bg-[#FFF] border-[0.5px] border-solid border-[#D0D0D0] rounded-[8px] select-none">
			<Box className="flex flex-row justify-between items-center p-[8px] gap-[8px] h-fit border-b-[0.5px] border-solid border-[#D0D0D0]">
				<div className="flex flex-row justify-start items-center gap-[8px] p-0">
					<Skeleton variant="rectangular" width={24} height={24} />
					<Skeleton variant="rounded" width={150} height={20} />
				</div>
			</Box>
			<Box className="flex flex-wrap p-[8px] gap-[6px]">
				<Skeleton variant="rounded" width={50} height={24} />
				<Skeleton variant="rounded" width={100} height={24} />
				<Skeleton variant="rounded" width={50} height={24} />
				<Skeleton variant="rounded" width={80} height={24} />
				<Skeleton variant="rounded" width={130} height={24} />
			</Box>
			<Box className="flex flex-wrap">
				<ImageWithSkeleton width={'50%'} onlySkeleton={true} className="w-1/2 border-1 border-t-0 border-l-0 border-[#FFFFFF]" />
				<ImageWithSkeleton width={'50%'} onlySkeleton={true} className="w-1/2 border-1 border-t-0 border-r-0  border-[#FFFFFF]" />
				<ImageWithSkeleton width={'50%'} onlySkeleton={true} className="w-1/2 border-1 border-b-0 border-l-0 border-[#FFFFFF]" />
				<ImageWithSkeleton width={'50%'} onlySkeleton={true} className="w-1/2 border-1 border-b-0 border-r-0  border-[#FFFFFF]" />
			</Box>
			<Box className="flex flex-row align-middle justify-center p-[12px] gap-[6px] border-t-[0.5px] border-solid border-[#D0D0D0]">
				<Skeleton variant="rounded" width={'100%'} height={50} />
			</Box>
		</Box>
	);
};
