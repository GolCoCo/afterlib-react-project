import React, {useEffect, useState} from 'react';
import {useSelector} from 'react-redux';
import {Box, DialogContent, useTheme} from '@mui/material';
import {CollectionSecondPersonIcon, CollectionShareIcon} from 'app/shared-components/svgs';
import {useDispatch} from 'react-redux';
import {changeIsOpenTeamToast, changeIsPublished, collectionState} from 'app/main/Mylibrary/store/collectionSlice';
import {useChangeCollectionMutation} from 'app/main/Mylibrary/api';
import TempStyledDialog from './TempComponent/TempStyledDialog';

export default function TeamToast() {
	const dispatch = useDispatch();
	const theme = useTheme();
	const {isOpenTeamToast, shareType, deleteId, isPublished} = useSelector(collectionState);
	const [changeCollection, {isSuccess, isError}] = useChangeCollectionMutation();

	const closeTeamToast = () => {
		if (shareType == 'publish') {
			changeCollection({id: deleteId, isPublished: !isPublished});
		} else {
		}
		dispatch(changeIsOpenTeamToast(false));
	};

	const undone = () => {
		dispatch(changeIsOpenTeamToast(false));
	};

	useEffect(() => {
		if (isSuccess) {
			if (isPublished) dispatch(changeIsPublished(false));
			else dispatch(changeIsPublished(true));
		}
	}, [isSuccess]);

	return (
		<TempStyledDialog open={isOpenTeamToast} onClose={closeTeamToast} sx={{position: 'fixed', top: '80%'}}>
			<DialogContent className="flex flex-row p-16 gap-8 pt-820 rounded-0">
				<Box className="flex flex-row items-center gap-8">
					{shareType == 'publish' ? <CollectionSecondPersonIcon stroke="#FFFFFF" /> : <CollectionShareIcon size={20} stroke="#FFFFFF" />}
					<p className="font-normal text-12" style={{color: theme.palette.secondary.main}}>
						{shareType == 'publish' ? (isPublished ? 'Collection removed from team' : 'Collection published for team') : 'Collection link copied'}
					</p>
				</Box>
				{shareType == 'publish' && (
					<div className="w-[4.2rem] font-medium text-12 font-Roboto text-red cursor-pointer" onClick={() => undone()}>
						Undone
					</div>
				)}
			</DialogContent>
		</TempStyledDialog>
	);
}
