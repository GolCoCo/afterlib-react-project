import React, {useState, useEffect} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {Box, styled, Popover, Button} from '@mui/material';
import {AddStoreOptionIcon, StoreWebsiteIcon, StoreDeleteIcon, CollectionStoreInfoIcon} from 'app/shared-components/svgs';
import StyledCheckBox from 'app/shared-components/StyledCheckbox';
import {
	changeCheckedAll,
	collectionState,
	saveCheckedList,
	saveCollectionDataTemp,
	saveDeleteType,
	saveDeleteText,
	changeIsOpenDeleteDialog,
	saveDeleteLink,
} from '../../../main/Mylibrary/store/collectionSlice';
import TempTooltip from './TempTooltip';

const StyleP = styled('p')(({theme}) => ({
	width: '100%',
	height: 20,
	fontFamily: 'Roboto',
	fontStyle: 'normal',
	fontWeight: 400,
	fontSize: 14,
	display: 'flex',
	alignItems: 'center',
	color: theme.palette.secondary,
	whiteSpace: 'nowrap',
	overflow: 'hidden',
	textOverflow: 'ellipsis',
	cursor: 'pointer',
}));

const StyleBox = styled(Box)(({theme}) => ({
	display: 'flex',
	flexDirection: 'row',
	alignItems: 'center',
	padding: 8,
	gap: 8,
	width: '100%',
	height: 36,
	border: 'none',
	borderRadius: 4,
	backgroundColor: theme.palette.primary,
	'&:hover': {
		backgroundColor: '#F5F5FA',
	},
	'&:hover .option svg path': {
		fill: 'none',
	},
}));

const StyleIconBox = styled(Box)(({theme}) => ({
	width: 20,
	height: 20,
	border: 'none',
	borderRadius: 4,
	'&:hover.option svg path': {
		fill: 'white',
	},
}));

const TempDropDown = ({type, name, collectionLink, flag, checked, number, valid}) => {
	const {collectionDataTemp, collectionDeleteItem, checkedList, checkedAll} = useSelector(collectionState);
	const [anchorEl, setAnchorEl] = useState(null);
	const open = Boolean(anchorEl);
	const [isChecked, setIsChecked] = useState(checked);
	const [linkArray, setLinkArray] = useState([]);
	const dispatch = useDispatch();

	useEffect(() => {
		if (collectionDataTemp.links.length != 0) {
			setLinkArray(collectionDataTemp.links);
		}
	}, [collectionDataTemp]);

	useEffect(() => {
		setIsChecked(checked);
	}, [checked]);

	const handleClick = (event) => {
		setAnchorEl(event.currentTarget);
	};
	const handleClose = () => {
		setAnchorEl(null);
	};

	const openDelDialog = () => {
		dispatch(saveDeleteType('link'));
		dispatch(saveDeleteText('this Store'));
		dispatch(saveDeleteLink(collectionLink));
		dispatch(changeIsOpenDeleteDialog(true));
		handleClose();
	};

	const gowebsite = () => {
		const fullUrl = 'https://' + collectionLink;
		window.open(`${fullUrl}`, '_blank', 'noreferrer,nofollow,noopener');
		handleClose();
	};

	const validationAllCheck = () => {
		for (let i = 0; i < checkedList.length; i++) {
			if (!checkedList[i].checked && i !== number) return false;
		}
		return true;
	};

	const check = () => {
		setIsChecked(!isChecked);
		if (type == 'link') {
			if (!flag) {
				if (checkedAll) {
					const updatedCheckedList = checkedList.map((item) => ({
						...item,
						checked: false,
					}));
					dispatch(saveCheckedList(updatedCheckedList));
					dispatch(changeCheckedAll(false));

					const updatedcollectionDataTemp = {
						...collectionDataTemp,
						links: [],
					};
					dispatch(saveCollectionDataTemp(updatedcollectionDataTemp));
				} else {
					const updatedCheckedList = checkedList.map((item) => ({
						...item,
						checked: true,
					}));
					dispatch(saveCheckedList(updatedCheckedList));
					dispatch(changeCheckedAll(true));

					const updatedcollectionDataTemp = {
						...collectionDataTemp,
						links: linkArray,
					};
					dispatch(saveCollectionDataTemp(updatedcollectionDataTemp));
				}
			} else {
				if (isChecked) {
					const updatedCheckedList = checkedList.map((item) => {
						if (item.link === name) {
							return {...item, checked: false};
						} else {
							return item;
						}
					});
					dispatch(saveCheckedList(updatedCheckedList));

					const updateLinks = collectionDataTemp.links.filter((link) => link !== name);
					const updatedcollectionDataTemp = {
						...collectionDataTemp,
						links: updateLinks,
					};
					dispatch(saveCollectionDataTemp(updatedcollectionDataTemp));
					dispatch(changeCheckedAll(false));
				} else {
					const updatedCheckedList = checkedList.map((item) => {
						if (item.link === name) {
							return {...item, checked: true};
						} else {
							return item;
						}
					});
					dispatch(saveCheckedList(updatedCheckedList));

					const updateLinks = [...collectionDataTemp.links, name];
					const updatedcollectionDataTemp = {
						...collectionDataTemp,
						links: updateLinks,
					};
					dispatch(saveCollectionDataTemp(updatedcollectionDataTemp));
					dispatch(changeCheckedAll(validationAllCheck()));
				}
			}
		} else {
		}
	};

	const IconDiv = styled('div')({
		cursor: 'pointer',
		'.info-icon': {
			display: 'none',
		},
		'&:hover .check-icon': {
			display: 'none',
		},
		'&:hover .info-icon': {
			display: 'inline-block',
		},
	});

	return (
		<StyleBox>
			{valid?.ads == 0 ? (
				<IconDiv>
					<div className="check-icon">
						<StyledCheckBox className="pl-4" checked={isChecked} />
					</div>
					<TempTooltip title="We can't find content from this store" placement="left">
						<div className="info-icon pl-4 pt-4">
							<CollectionStoreInfoIcon />
						</div>
					</TempTooltip>
				</IconDiv>
			) : (
				<div className="check-icon">
					<StyledCheckBox className="pl-4" checked={isChecked} />
				</div>
			)}
			<StyleP onClick={check}>{name}</StyleP>
			{flag && (
				<>
					<Box
						sx={{
							':hover': {
								border: '1px solid #ECEFF5',
							},
							width: 22,
							height: 22,
							borderRadius: 1,
						}}
					>
						<StyleIconBox aria-describedby="popover" onClick={handleClick}>
							<AddStoreOptionIcon />
						</StyleIconBox>
					</Box>
					<Popover
						id="popover"
						open={open}
						anchorEl={anchorEl}
						onClose={handleClose}
						anchorOrigin={{
							vertical: 'top',
							horizontal: 'left',
						}}
						PaperProps={{
							style: {
								flex: 'flex',
								flexDirection: 'column',
								alignItems: 'center',
								width: 138,
								height: 72,
								padding: '4px',
								borderRadius: 8,
							},
						}}
					>
						<Button
							className="flex flex-row items-center px-8 py-6 gap-8 w-[13rem] h-[3.2rem] rounded-4 font-medium text-14"
							startIcon={<StoreWebsiteIcon />}
							onClick={gowebsite}
						>
							Go to website
						</Button>
						<Button
							className="flex flex-row items-center justify-start px-8 py-6 gap-8 w-[13rem] h-[3.2rem] rounded-4 font-medium text-14 color-[#D12626]"
							startIcon={<StoreDeleteIcon />}
							onClick={openDelDialog}
						>
							Delete
						</Button>
					</Popover>
				</>
			)}
		</StyleBox>
	);
};

export default TempDropDown;
