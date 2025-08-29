import React, {useEffect, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {Box, Dialog, DialogContent, Button, styled, useTheme} from '@mui/material';
import {StoreDeleteIcon} from 'app/shared-components/svgs';
import {
	changeIsOpenDeleteDialog,
	changeIsOpenDeleteToast,
	collectionState,
	saveCollectionData,
	saveCollectionDataTemp,
	saveCollectionDeleteItem,
	saveRemoveChecked,
	saveCheckedList,
} from 'app/main/Mylibrary/store/collectionSlice';

const StyledDialog = styled(Dialog)(() => ({
	borderRadius: 'none',

	'& .muiltr-15cra0c-MuiPaper-root-MuiDialog-paper': {
		borderRadius: '8px',
		margin: '0',
		boxShadow: 'none',
	},
}));

export default function DeleteDialog() {
	const {deleteText,collectionTitle, deleteType, deleteId, deleteLink, isOpenDeleteDialog, checkedList, collectionDataList, collectionDataTemp} =
		useSelector(collectionState);
	const dispatch = useDispatch();
	const theme = useTheme();

	const deleteData = () => {
		if (deleteType == 'collection') {
			const updatedCollectionList = collectionDataList.filter((item) => item.id !== deleteId);
			const CollectionDeleteItem = collectionDataList.filter((item) => item.id == deleteId);
			dispatch(saveCollectionDeleteItem(CollectionDeleteItem));
			dispatch(saveCollectionData(updatedCollectionList));
			dispatch(changeIsOpenDeleteDialog(false));
			dispatch(changeIsOpenDeleteToast(true));
		} else if (deleteType == 'link') {
			const updatedLinks = collectionDataTemp.links.filter((item) => item !== deleteLink);
			const updatedcollectionDataTemp = {
				...collectionDataTemp,
				links: updatedLinks,
			};
			dispatch(saveCollectionDataTemp(updatedcollectionDataTemp));
			const updatedCheckedList = checkedList.filter((item) => item.link !== deleteLink);
			const removeCheckedItem = checkedList.filter((item) => item.link == deleteLink);
			dispatch(saveRemoveChecked(removeCheckedItem));
			dispatch(saveCheckedList(updatedCheckedList));
			dispatch(changeIsOpenDeleteDialog(false));
			dispatch(changeIsOpenDeleteToast(true));
		}
	};

	return (
		<StyledDialog open={isOpenDeleteDialog} onClose={() => dispatch(changeIsOpenDeleteDialog(false))}>
			<DialogContent className="p-0 border-solid border-b-[1px] border-[#ECEFF5] flex">
				<Box className="flex flex-col items-center p-16 gap-16 w-[30rem]">
					<Box className="text-center font-normal text-18 text-[#3E3E66]">
						<span>
							Are you sure you want to<br></br> delete {deleteText == 'this Store' ? deleteText : '"' + collectionTitle + '"'} collection?
						</span>
					</Box>
					<Box className="flex flex-row justify-center items-start gap-8 w-[22rem] h-[3.2rem]">
						<Button
							className={`flex flex-row justify-center px-12 py-8 gap-4 w-[10.6rem] border-solid border-1 border-[#D0D0D0] rounded-8 text-${theme.palette.background.bg_color}`}
							onClick={() => dispatch(changeIsOpenDeleteDialog(false))}
						>
							Cancel
						</Button>
						<Button
							startIcon={<StoreDeleteIcon />}
							className="flex flex-row justify-center px-12 py-8 gap-4 w-[10.6rem] border-solid border-1 border-[#D0D0D0] rounded-8 text-[#D12626]"
							onClick={deleteData}
						>
							Delete
						</Button>
					</Box>
				</Box>
			</DialogContent>
		</StyledDialog>
	);
}
