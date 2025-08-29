import React, {useState, memo, useEffect, Suspense} from 'react';
import {useSelector, useDispatch} from 'react-redux';
import {Box, Popover, styled, Button, useTheme} from '@mui/material';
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
} from 'app/main/Mylibrary/store/collectionSlice';
import {
	AdsLibraryIcon,
	MetaPagesLibraryIcon,
	CollectionStoreInfoIcon,
	AddStoreOptionIcon,
	StoreWebsiteIcon,
	StoreDeleteIcon,
} from 'app/shared-components/svgs';
import TempTooltip from 'app/shared-components/collectionPageComponents/TempComponent/TempTooltip';

const StyleIconBox = styled(Box)(() => ({
	width: 20,
	height: 20,
	border: 'none',
	borderRadius: 4,
	'&:hover.option svg path': {
		fill: 'white',
	},
}));

export const TempStoreLinkItem = ({type, name, collectionLink, flag, checked, number, valid, validIsLoading}) => {
	const {collectionDataTemp, collectionDeleteItem, checkedList, checkedAll} = useSelector(collectionState);
	const [anchorEl, setAnchorEl] = useState(null);
	const open = Boolean(anchorEl);
	const [isChecked, setIsChecked] = useState(checked);
	const [linkArray, setLinkArray] = useState([]);
	const dispatch = useDispatch();
	const theme = useTheme();

	useEffect(() => {
		if (collectionDataTemp?.links?.length != 0) {
			setLinkArray(collectionDataTemp?.links);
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
		<Box className="flex flex-col items-start p-8 gap-6 w-full rounded-8">
			<Box className="flex items-center w-full gap-8 h-[3.2rem]">
				<>
					{!flag ? (
						<>
							<p className={`text-${theme.palette.background.bg_color} w-full text-[14px] font-medium cursor-pointer`} onClick={check}>
								{name}
							</p>
							<div className="check-icon h-full pr-0">
								<StyledCheckBox checked={isChecked} />
							</div>
						</>
					) : (
						<Box className="flex items-center justify-between w-full">
							<div className="flex items-center w-full">
								{valid?.ads == 0 ? (
									<IconDiv>
										<div className="check-icon h-full">
											<StyledCheckBox className="pl-4" checked={isChecked} />
										</div>
										<TempTooltip title="We can't find content from this store" placement="left">
											<div className="info-icon flex pt-10 pl-4 h-[3.2rem] w-[2.7rem]">
												<CollectionStoreInfoIcon />
											</div>
										</TempTooltip>
									</IconDiv>
								) : (
									<div className="check-icon h-full">
										<StyledCheckBox className="pl-4" checked={isChecked} />
									</div>
								)}

								<p className={`w-full text-${theme.palette.background.bg_color} text-[14px] font-medium cursor-pointer`} onClick={check}>
									{name}
								</p>
							</div>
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
						</Box>
					)}
				</>
			</Box>
			{flag && (
				<>
					{valid?.topAd?.url !== undefined && (
						<Box className="h-[12.2rem] relative rounded-4 w-full">
							<Box
								style={{
									backgroundImage: `url("${'https://cdn.afterLib.com/' + valid?.topAd?.url}")`,
									backgroundSize: 'cover',
									width: '100%',
									height: '100%',
									borderRadius: 4,
								}}
							/>

							<Box className="flex items-start gap-2 absolute left-8 top-96 h-[1.8rem]">
								<Box
									className={`flex justify-center items-center gap-2 px-4 py-2 border-[0.5x] solid border-[#DADADA] rounded-8 h-full`}
									sx={{
										backgroundColor: theme.palette.secondary.main,
									}}
								>
									<AdsLibraryIcon size={14} />
									<p className="text-[10px] font-medium" style={{color: theme.palette.background.bg_color}}>
										{valid?.ads}
									</p>
								</Box>
								<Box
									className={`flex justify-center items-center gap-2 px-4 py-2 border-[0.5x] solid border-[#DADADA] rounded-8 h-full`}
									sx={{
										backgroundColor: theme.palette.secondary.main,
									}}
								>
									<MetaPagesLibraryIcon size={14} />
									<p className="text-[10px] font-medium" style={{color: theme.palette.background.bg_color}}>
										{valid?.pages}
									</p>
								</Box>
							</Box>
						</Box>
					)}
				</>
			)}
		</Box>
	);
};
