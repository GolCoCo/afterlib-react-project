import React, {useEffect, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {Box, Dialog, DialogContent, useTheme} from '@mui/material';
import {CollectionDeleteIcon} from 'app/shared-components/svgs';
import {
	changeIsOpenDeleteToast,
	saveCollectionData,
	saveCollectionDataTemp,
	saveCheckedList,
	collectionState,
	saveAdsPageCount,
	changeIsEmptyCollection,
	saveDeleteCollection,
} from 'app/main/Mylibrary/store/collectionSlice';
import {useDeleteCollectionMutation, useDeleteCollectionLinksMutation} from 'app/main/Mylibrary/api';
import {useDeleteUserTabMutation} from 'app/theme-layouts/layout1/api';
import {useSnackbar} from 'notistack';
import {setIsIncrement, userTabState} from 'app/theme-layouts/store/internalTabSlice';
import TempStyledDialog from './TempComponent/TempStyledDialog';

export default function DeleteToast() {
	const {
		isOpenDeleteToast,
		deleteType,
		deleteId,
		deleteLink,
		deleteText,
		cardIn,
		removeChecked,
		checkedList,
		collectionDataTemp,
		collectionDataList,
		collectionDeleteItem,
		collectionTitle,
	} = useSelector(collectionState);

	const [deleteCollection, {isSuccess}] = useDeleteCollectionMutation();
	const [deleteCollectionLinks, {isSuccess: isSuccessLink, data: dataLink}] = useDeleteCollectionLinksMutation();

	const {tempTabId} = useSelector(userTabState);
	const {enqueueSnackbar} = useSnackbar();
	const dispatch = useDispatch();
	const theme = useTheme();

	const undone = () => {
		if (deleteType == 'collection') {
			const updatedCollectionList = [...collectionDataList, ...collectionDeleteItem];
			dispatch(saveCollectionData(updatedCollectionList));
		} else if (deleteType == 'link') {
			const updatedLinks = [...collectionDataTemp.links, deleteLink];
			const updatedcollectionDataTemp = {
				...collectionDataTemp,
				links: updatedLinks,
			};
			dispatch(saveCollectionDataTemp(updatedcollectionDataTemp));
			const updatedCheckedList = [...checkedList, ...removeChecked];
			dispatch(saveCheckedList(updatedCheckedList));
		}
		dispatch(changeIsOpenDeleteToast(false));
	};

	const deleteLinkData = {
		collectionId: collectionDataTemp && collectionDataTemp.id,
		storeLink: deleteLink,
	};

	const onCloseToast = () => {
		dispatch(changeIsOpenDeleteToast(false));
		if (deleteType == 'collection') {
			deleteCollection(deleteId);
			if (cardIn) dispatch(saveDeleteCollection({type: 'cardIn', isDeleted: true}));
			else dispatch(saveDeleteCollection({type: 'cardOut', isDeleted: true, title: collectionTitle}));
		} else if (deleteType == 'link') {
			deleteCollectionLinks(deleteLinkData);
		}
	};

	useEffect(() => {
		if (isSuccessLink) {
			dispatch(saveAdsPageCount([dataLink.ads, dataLink.pages]));
			if (dataLink.ads == 0) dispatch(changeIsEmptyCollection(true));
			else dispatch(changeIsEmptyCollection(false));
		}
	}, [isSuccessLink]);

	return (
		<TempStyledDialog open={isOpenDeleteToast} onClose={onCloseToast} sx={{position: 'fixed', top: '80%'}}>
			<DialogContent className="flex flex-row items-start  p-16 gap-8 pt-820 rounded-0">
				<Box className="flex flex-row items-start gap-8 w-[13rem]">
					<CollectionDeleteIcon />
					<p className="font-normal text-12" style={{color: theme.palette.secondary.main}}>
						{deleteType == 'collection' ? 'Collection deleted' : 'Store deleted'}
					</p>
				</Box>
				<div className="w-[4.2rem] font-medium text-12 font-Roboto text-red cursor-pointer" onClick={() => undone()}>
					Undone
				</div>
			</DialogContent>
		</TempStyledDialog>
	);
}
