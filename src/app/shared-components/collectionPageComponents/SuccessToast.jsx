import React from 'react';
import {Box, DialogContent, useTheme} from '@mui/material';
import {CheckIcon} from 'app/shared-components/svgs';
import {changeIsOpenSuccessToast, collectionState} from 'app/main/Mylibrary/store/collectionSlice';
import {useSelector, useDispatch} from 'react-redux';
import TempStyledDialog from './TempComponent/TempStyledDialog';

export default function SuccessToast() {
	const dispatch = useDispatch();
	const theme = useTheme();
	const {isOpenSuccessToast, successType} = useSelector(collectionState);

	return (
		<TempStyledDialog
			open={isOpenSuccessToast}
			onClose={() => dispatch(changeIsOpenSuccessToast(false))}
			sx={{position: 'fixed', top: '80%'}}
		>
			<DialogContent className="flex flex-row gap-8 ">
				<Box className="flex flex-row items-center gap-8">
					<CheckIcon size={16} stroke="#FFFFFF" />
					<p className="font-normal text-12" style={{color: theme.palette.secondary.main}}>
						{successType == 'collection' ? 'Collection created' : 'Title saved'}
					</p>
				</Box>
			</DialogContent>
		</TempStyledDialog>
	);
}
