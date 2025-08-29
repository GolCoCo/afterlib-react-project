import React from 'react';
import {Box, DialogContent, useTheme, Dialog, styled} from '@mui/material';
import {HiddenIcon} from 'app/shared-components/svgs';
import {useSelector, useDispatch} from 'react-redux';
import {useNavigate} from 'react-router-dom';
import {metaPageState, changeIsOpenSuccessToast, changeIsShowHiddenContentPage} from '../main/meta-page/store/metaPageSlice';

const TempStyledDialog = styled(Dialog)(({theme}) => ({
	borderRadius: 'none',

	'& .MuiDialog-paper': {
		borderRadius: '8px',
		margin: '0',
		boxShadow: 'none',
		height: '48px',
		backgroundColor: theme.palette.background.bg_color,
	},

	'& .MuiDialogContent-root': {
		padding: 20,
	},
}));

export default function HiddenSuccessToast({type}) {
	const dispatch = useDispatch();
	const theme = useTheme();
	const {isOpenSuccessToast} = useSelector(metaPageState);

	// go hiddenPage tab

	const handleClose = () => {
		dispatch(changeIsOpenSuccessToast(false));
	};

	const editHiddenPage = () => {
		dispatch(changeIsShowHiddenContentPage(true));
		dispatch(changeIsOpenSuccessToast(false));
	};

	return (
		<TempStyledDialog open={isOpenSuccessToast} onClose={() => handleClose()} sx={{position: 'fixed', top: '80%'}}>
			<DialogContent className="flex flex-row gap-8 ">
				<Box className="flex flex-row items-center gap-8">
					<HiddenIcon stroke={'#FFFFFF'} />
					<p className="font-normal text-12" style={{color: theme.palette.secondary.main}}>
						{type.startsWith('page') ? 'Page is hidden' : 'Ad is hidden'}
					</p>
					<p className="font-normal text-12 text-[#50CD89] cursor-pointer" onClick={editHiddenPage}>
						Edit hidden content
					</p>
				</Box>
			</DialogContent>
		</TempStyledDialog>
	);
}
