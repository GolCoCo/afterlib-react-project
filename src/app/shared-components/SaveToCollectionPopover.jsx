import React, {useEffect, useState} from 'react';
import {CheckIcon, PlusIcon, SearchIcon} from 'app/shared-components/svgs';
import {Box, styled, InputBase} from '@mui/material';
import {useDispatch} from 'react-redux';
import {changeIsShowNewFirst, saveMenuType} from 'app/main/Mylibrary/store/collectionSlice';
import {useSelector} from 'react-redux';
import {selectPagesData} from '../main/pages-page/store/pagesSlice';
import {SaveToCollectionDropDown} from './SaveToCollectionDropDown';
import {useGetCollectionQuery} from '../main/Mylibrary/api';
import {useSavePageCollectionMutation} from '../main/pages-page/api';
import { useSaveAdCollectionMutation } from '../main/ads/api';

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
	borderTopRightRadius: 8,
	borderTopLeftRadius: 8,
}));

const StyledSaveButton = styled(Box)(({isSelected = false}) => ({
	display: 'flex',
	alignItems: 'center',
	gap: 4,
	padding: 4,
	cursor: 'pointer',
	borderRadius: 4,
	height: 20,
	border: isSelected ? '1px solid #BFBFBF' : 'none',
}));

const StyledSearchBox = styled(Box)(({theme}) => ({
	display: 'flex',
	flexDirection: 'row',
	alignItems: 'center',
	padding: 8,
	gap: 6,
	width: 258,
	height: 32,
	borderRadius: 8,
	border: '1px solid #ECEEF5',
	backgroundColor: theme.palette.secondary.main,
}));

const StyledSearchInput = styled(InputBase)(() => ({
	width: 200,
	height: 16,
	fontFamily: 'Roboto',
	fontWeight: 400,
	fontSize: 12,
	borderRadius: 8,
	color: '#9696B2',
}));

export const SaveToCollectionPopover = ({type, activeId, handleClose}) => {
	const [search, setSearch] = useState('');
	const dispatch = useDispatch();

	const [pagesCheckedList, setPagesCheckedList] = useState([]);
	const [tempPagesCheckedList, setTempPagesCheckedList] = useState([]);

	const {data, isSuccess: isCollectionSuccess} = useGetCollectionQuery();
	const [savePageCollection] = useSavePageCollectionMutation();
	const [saveAdCollection] = useSaveAdCollectionMutation();

	useEffect(() => {
		if (isCollectionSuccess) {
			const updateCheckedList = data?.map((item, index) => {
				return {
					id: item.id,
					title: item.title,
					isChecked: false,
				};
			});
			setPagesCheckedList(updateCheckedList);
		}
	}, [isCollectionSuccess]);

	useEffect(() => {
		setTempPagesCheckedList(pagesCheckedList);
	}, [pagesCheckedList]);

	useEffect(() => {
		if (search !== '') {
			const updateItemList = pagesCheckedList.filter((item) => item.title?.toLowerCase().includes(search.toLowerCase()));
			setTempPagesCheckedList(updateItemList);
		} else {
			setTempPagesCheckedList(pagesCheckedList);
		}
	}, [search]);

	const handleSave = () => {
		const saveArray = pagesCheckedList.filter((item) => item.isChecked === true).map((item) => item.id);
		if (type == 'ads') {
			saveAdCollection({collectionIds: saveArray, adId: activeId});
		} else if (type == 'page') savePageCollection({collectionIds: saveArray, pageId: activeId});
		handleClose();
	};

	const handleCreateCollection = () => {
		dispatch(changeIsShowNewFirst(true));
		if(type === 'ads') {
			dispatch(saveMenuType('ads'));
		} else if(type == 'page') {
			dispatch(saveMenuType('pages'));
		}
	};

	return (
		<Box className="rounded-8 w-[28.2rem] border-[0.5px] border-[#D0D0D0]">
			<StyledTitleBox>
				<p
					className="flex items-center justify-center cursor-pointer h-[2rem] p-4 gap-4 text-[#3D3D3D]"
					onClick={handleCreateCollection}
				>
					<PlusIcon />
					Create collection
				</p>
				<StyledSaveButton onClick={handleSave}>
					<CheckIcon size={12} stroke="#3D3D3D" />
					Save
				</StyledSaveButton>
			</StyledTitleBox>
			<Box className="flex flex-col items-start p-4">
				<Box className="flex flex-col items-center justify-center p-6 gap-16">
					<StyledSearchBox>
						<SearchIcon stroke="#9F9FCB" />
						<StyledSearchInput onChange={(e) => setSearch(e.target.value)} placeholder="Placeholder" />
					</StyledSearchBox>
				</Box>
				<Box className="flex flex-col w-full">
					{tempPagesCheckedList?.map((item, index) => (
						<SaveToCollectionDropDown item={item} key={index} pagesCheckedList={pagesCheckedList} setPagesCheckedList={setPagesCheckedList} />
					))}
				</Box>
			</Box>
		</Box>
	);
};
