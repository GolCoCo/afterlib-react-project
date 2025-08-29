import React, {useState, useEffect} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {Box, Button, InputBase, Popover, styled, useTheme} from '@mui/material';
import {useChangeCollectionMutation} from '../api';
import {changeIsOpenSuccessToast, collectionState, saveEditCollectionData} from '../store/collectionSlice';
import {CheckIcon} from 'app/shared-components/svgs';
import {saveSuccessType, saveCollectionTitle} from '../store/collectionSlice';
import {userTabState} from 'app/theme-layouts/store/internalTabSlice';

const StyledTitleBox = styled(Box)(({theme}) => ({
	display: 'flex',
	flexDirection: 'row',
	alignItems: 'center',
	justifyContent: 'space-between',
	width: '100%',
	height: 32,
	padding: 6,
	gap: 6,
	color: theme.palette.background.bg_color,
	fontSize: 10,
	fontWeight: 500,
	fontFamily: 'Roboto',
	backgroundColor: '#F5F5F5',
}));

const StyledContentBox = styled(Box)(() => ({
	display: 'flex',
	flexDirection: 'column',
	alignItems: 'flex-start',
	width: '100%',
	height: 56,
	padding: 12,
	borderRadius: 8,
	gap: 10,
}));

const StyledInput = styled(InputBase)(() => ({
	display: 'flex',
	flexDirection: 'col',
	alignItems: 'flex-start',
	width: 258,
	height: 32,
	minHeight: 32,
	gap: 8,
	fontStyle: 'normal',
	fontSize: 12,
	fontWeight: 400,
	color: '#242424',
	'& .MuiInputBase-input': {
		borderRadius: 8,
		paddingLeft: 8,
		border: '2px solid #BFBFBF',
	},
}));

const StyledSaveButton = styled(Box)(({theme}) => ({
	display: 'flex',
	alignItems: 'center',
	gap: 4,
	padding: 4,
	cursor: 'pointer',
	borderRadius: 4,
	height: 20,
	width: 56,
	':hover': {
		backgroundColor: theme.palette.secondary.main,
		border: '2px solid #BFBFBF',
	},
}));

export default function CollectionEditName({open_changeName, changeNameId, anchorElChangeName, handleCloseChangeName, title}) {
	const dispatch = useDispatch();
	const theme = useTheme();
	const [changeCollection, {isSuccess}] = useChangeCollectionMutation();

	const {tempTabId} = useSelector(userTabState);

	const [changeCollectionName, setChangeCollectionName] = useState('');

	const changeName = (value) => {
		setChangeCollectionName(value);
	};

	const saveCollectionName = () => {
		if (changeCollectionName !== '') {
			changeCollection({id: changeNameId, title: changeCollectionName});
			dispatch(changeIsOpenSuccessToast(true));
			handleCloseChangeName();
		}
	};

	useEffect(() => {
		if (isSuccess) {
			dispatch(saveSuccessType('name'));
			dispatch(saveCollectionTitle(changeCollectionName));
			dispatch(saveEditCollectionData({isEdited: true, tabId: tempTabId}));
		}
	}, [isSuccess]);

	return (
		<Box>
			<Popover
				id="popover"
				open={open_changeName}
				anchorEl={anchorElChangeName}
				onClose={handleCloseChangeName}
				anchorOrigin={{
					vertical: 'top',
					horizontal: 'left',
				}}
				PaperProps={{
					style: {
						marginTop: 40,
						borderRadius: 4,
					},
				}}
			>
				<StyledTitleBox theme={theme}>
					<p className="flex items-center justify-center cursor-pointer h-[2rem] p-4 gap-4" onClick={handleCloseChangeName}>
						Cancel
					</p>
					<StyledSaveButton onClick={saveCollectionName}>
						<CheckIcon size={12} stroke="#242424" />
						Save
					</StyledSaveButton>
				</StyledTitleBox>
				<StyledContentBox>
					<StyledInput onChange={(e) => changeName(e.target.value)} placeholder="Placeholder" />
				</StyledContentBox>
			</Popover>
		</Box>
	);
}
