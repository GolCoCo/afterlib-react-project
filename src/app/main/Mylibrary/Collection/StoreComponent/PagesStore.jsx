import React, {useEffect, useState, useRef} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {Box, Dialog, DialogContent, Button, styled, Popover, DialogActions, DialogTitle, useTheme} from '@mui/material';
import TempSearch from '../../../../shared-components/collectionPageComponents/TempComponent/TempSearch';
import TempDropDown from '../../../../shared-components/collectionPageComponents/TempComponent/TempDropDown';
import TempTooltip from '../../../../shared-components/collectionPageComponents/TempComponent/TempTooltip';
import TempInput from '../../../../shared-components/collectionPageComponents/TempComponent/TempInput';
import TempAddLink from '../../../../shared-components/collectionPageComponents/TempComponent/TempAddLink';
import TempUpload from '../../../../shared-components/collectionPageComponents/TempComponent/TempUpload';
import TempButton from '../../../../shared-components/collectionPageComponents/TempComponent/TempButton';
import TempUploadItem from '../../../../shared-components/collectionPageComponents/TempComponent/TempUploadItem';
import {CollectionStorePlusIcon, SearchIcon, CollectionDoneIcon, CollectionsCloseIcon} from 'app/shared-components/svgs';
import {useAddCollectionLinksMutation, useValidCollectionLinksMutation} from '../../api';
import {
	saveCollectionDataTemp,
	saveCheckedList,
	saveAdsPageCount,
	changeIsEmptyCollection,
	collectionState,
	changeIsShowAdsStore,
} from '../../store/collectionSlice';
import {CollectionsOptionStoreIcon} from 'app/shared-components/svgs';
import * as XLSX from 'xlsx';

const StyledButton = styled(Button)(({theme}) => ({
	display: 'flex',
	flexDirection: 'row',
	justifyContent: 'center',
	alignItems: 'center',
	gap: 4,
	background: theme.palette.secondary.main,
	borderRadius: 8,
	fontFamily: 'Roboto',
	fontWeight: 500,
	fontSize: 12,
	lineHeight: 16,
	color: theme.palette.background.bg_color,
	cursor: 'pointer',
	border: '0.5px solid #D0D0D0',
}));

const StyledDialog = styled(Dialog)(() => ({
	borderRadius: 'none',

	'& .MuiDialog-paper': {
		borderRadius: '8px',
		margin: '0',
		boxShadow: 'none',
	},

	'& .MuiDialogContent-root': {
		width: 446,
		display: 'flex',
		flexDirection: 'column',
		alignItems: 'flex-start',
		padding: 12,
		gap: 12,
	},

	'& .MuiDialogTitle-root+.MuiDialogContent-root': {
		paddingTop: 12,
	},

	'& .MuiTypography-root': {
		display: 'flex',
		flexDirection: 'row',
		alignItems: 'center',
		padding: '8px 12px',
		gap: 12,
		height: 40,
		backgroundColor: '#F5F5F5',
	},
}));

export default function PagesStore({item, type}) {
	const dispatch = useDispatch();
	const {collectionDataTemp, checkedAll, checkedList} = useSelector(collectionState);

	const [addCollectionLinks, {isSuccess, isError, error, isLoading, data}] = useAddCollectionLinksMutation();
	const [validCollectionLinks, {isSuccess: validIsSuccess, data: validData}] = useValidCollectionLinksMutation();

	const [isShowUploadFile, setIsShowUploadFile] = useState(false);
	const [linkList, setLinkList] = useState([]);
	const [xlsLink, setXlsLink] = useState([]);
	const [uploadError, setUploadError] = useState(false);

	const fileInputRef = useRef(null);
	const [fileNameList, setFileNameList] = useState([]);
	const reader = new FileReader();

	const [search, setSearch] = useState('');
	const [filteredLinks, setFilteredLinks] = useState([]);
	const [isShowLinkError, setIsShowLinkError] = useState(true);
	const [isShowEditLink, setIsShowEditLink] = useState(false);
	const [activeNumber, setActiveNumber] = useState(0);
	const [percent, setPercent] = useState(0);
	const theme = useTheme();

	const [anchorEl, setAnchorEl] = useState(null);
	const open = Boolean(anchorEl);
	const allLinkStatus = useRef(null);

	const handleClick = (event) => {
		if (type == 'pages') {
			setAnchorEl(event.currentTarget);
			const validArray = [];
			checkedList.map((item) => {
				validArray.push(item.link);
			});
			if (validArray.length > 0) validCollectionLinks({links: validArray, collectionId: collectionDataTemp?.id});
		} else if (type == 'ads') dispatch(changeIsShowAdsStore(true));
	};

	useEffect(() => {
		if (validIsSuccess) {
			const updateFilteredLinks = checkedList.map((item, index) => ({
				...item,
				valid: validData.result[index],
			}));
			allLinkStatus.current = updateFilteredLinks;
			setFilteredLinks(updateFilteredLinks);
		}
	}, [validIsSuccess]);

	const handleClose = () => {
		setAnchorEl(null);
	};

	const handleCloseDialog = () => {
		setIsShowEditLink(false);
		setFileNameList([]);
		setLinkList([]);
	};

	const handleFocus = () => {
		setLinkList([...linkList, '']);
	};

	const handleDelete = (removeIndex) => {
		const updatelinkList = linkList.filter((_, index) => index !== removeIndex);
		setLinkList(updatelinkList);
	};

	const fileUpload = () => {
		const fileInput = fileInputRef.current;
		if (fileInput) {
			fileInput.value = null;
			fileInput.click();
		}
	};

	const handleFileChange = (e) => {
		const file = e.target.files[0];

		reader.onload = function (event) {
			const binaryData = event.target.result;
			const workbook = XLSX.read(binaryData, {type: 'array'});
			const sheetName = workbook.SheetNames[0];
			const worksheet = workbook.Sheets[sheetName];

			const urls = [];
			for (const cellAddress in worksheet) {
				if (worksheet[cellAddress].v && worksheet[cellAddress].v.startsWith('https://')) {
					urls.push(worksheet[cellAddress].v);
				}
			}
			setXlsLink([...xlsLink, ...urls]);
		};

		reader.onerror = function () {
			setUploadError(true);
		};

		reader.readAsArrayBuffer(file);
		setIsShowUploadFile(true);
		setFileNameList([...fileNameList, file.name]);

		reader.onprogress = function (event) {
			if (event.lengthComputable) {
				const percentLoaded = Math.round((event.loaded / event.total) * 100);
				setPercent(percentLoaded);
			}
		};

		if (fileInputRef && fileInputRef.current) {
			fileInputRef.current.value = null;
		}
	};

	const deleteFile = (removeIndex) => {
		const updatefileNameList = fileNameList.filter((_, index) => index !== removeIndex);
		setFileNameList(updatefileNameList);
	};

	const handleOpenAddStore = () => {
		setIsShowEditLink(true);
		handleClose();
	};

	useEffect(() => {
		if (isSuccess) {
			setIsShowEditLink(false);
			dispatch(saveAdsPageCount([data.ads, data.pages]));
			if (data.ads == 0) dispatch(changeIsEmptyCollection(true));
			else dispatch(changeIsEmptyCollection(false));
		}
		setLinkList([]);
	}, [isSuccess]);

	const handleChange = (e) => {
		setSearch(e.target.value);
	};

	useEffect(() => {
		const updatedCheckedList = checkedList.filter((item) => item.link?.toLowerCase().includes(search.toLowerCase()));
		const updateFilteredLinks = updatedCheckedList.map((item2) => {
			const foundItem = allLinkStatus.current?.find((item1) => item1.link === item2.link);
			if (foundItem) {
				return {
					link: item2.link,
					checked: item2.checked,
					valid: foundItem.valid,
				};
			} else {
				return item2;
			}
		});
		setFilteredLinks(updateFilteredLinks);
		let initialNumber = 0;
		checkedList.map((item, index) => {
			if (item.checked == true) initialNumber++;
			return initialNumber;
		});
		setActiveNumber(initialNumber);
	}, [search, checkedList, isShowEditLink]);

	useEffect(() => {
		if (linkList.length > 0 && linkList[0] !== '') {
			setIsShowLinkError(false);
		} else setIsShowLinkError(true);
	}, [linkList]);

	const editCollection = () => {
		const allLinks = linkList.concat(xlsLink);
		const changelinkList = allLinks.map((item) => {
			if (item.startsWith('https://')) return new URL(item).hostname;
			else return item;
		});
		addCollectionLinks({
			collectionId: item.id,
			storeLinks: changelinkList,
		});
		const updatedLinks = [...collectionDataTemp.links, ...changelinkList];
		const updatedCollectionData = {
			...collectionDataTemp,
			links: updatedLinks,
		};
		const addCheckedList = changelinkList.map((item) => ({
			link: item,
			checked: true,
		}));
		const mergedArray = [...addCheckedList, ...checkedList];
		const updatedCheckedList = Array.from(mergedArray.reduce((acc, obj) => acc.set(obj.link, obj), new Map()).values());
		dispatch(saveCheckedList(updatedCheckedList));
		dispatch(saveCollectionDataTemp(updatedCollectionData));
		setFileNameList([]);
	};

	return (
		<Box>
			<TempTooltip title="You can add stores & turn them off here" placement="bottom">
				<StyledButton onClick={handleClick}>
					<CollectionsOptionStoreIcon />
					Stores {checkedList.length} / {activeNumber}
				</StyledButton>
			</TempTooltip>
			<Popover
				id="popover"
				anchorEl={anchorEl}
				open={open}
				onClose={handleClose}
				anchorOrigin={{
					vertical: 'top',
					horizontal: 'left',
					paddingTop: 100,
				}}
				PaperProps={{
					style: {
						width: 282,
						paddingLeft: 0,
						marginTop: 38,
					},
				}}
			>
				<Box className="flex flex-col items-start rounded-8 w-full">
					<Box className="flex items-center justify-between w-full p-4 h-[4rem] border-b border-solid border-#ECEFF5">
						<div
							className="flex flex-row items-center gap-4 px-8 pt-12 pb-8 h-[3.2rem] rounded-4 font-medium text-14 hover:bg-[#ECEFF5] cursor-pointer"
							onClick={handleOpenAddStore}
						>
							<Box className="pb-2">
								<CollectionStorePlusIcon />
							</Box>
							Add store
						</div>
						<div
							className="flex flex-row items-center gap-4 px-8 py-12 h-[3.2rem] rounded-4 font-medium text-14 hover:bg-[#ECEFF5] cursor-pointer"
							onClick={handleClose}
						>
							<CollectionDoneIcon />
							Done
						</div>
					</Box>
					<Box className="flex flex-col items-start p-4 w-full">
						<Box className="flex flex-col items-center justify-center w-full h-[4.4rem]">
							<TempSearch disableUnderline onChange={(e) => handleChange(e)} />
						</Box>
						<Box className="flex flex-col items-start w-full">
							<TempDropDown name="Select all" flag={false} type="link" checked={checkedAll} />
							{filteredLinks &&
								filteredLinks.map((item, index) => (
									<TempDropDown
										key={index}
										type="link"
										number={index}
										flag={true}
										name={item.link}
										collectionLink={item.link}
										checked={item.checked}
										valid={item?.valid}
									/>
								))}
						</Box>
					</Box>
				</Box>
			</Popover>

			<StyledDialog open={isShowEditLink} onClose={handleCloseDialog}>
				<DialogTitle>
					<Box className="flex items-center justify-between h-[4rem] w-full">
						<p className={`text-${theme.palette.background.bg_color} font-medium text-[12px] tracking-[.01em]`}>Add store to collection</p>
						<Box className="cursor-pointer" onClick={handleCloseDialog}>
							<CollectionsCloseIcon />
						</Box>
					</Box>
				</DialogTitle>
				<DialogContent>
					<Box className="flex flex-col items-start gap-2 h-[4rem] w-full">
						<p className="font-normal text-14 flex flex-col text-[#12121F]">
							<span>Attach competitors store websites and we’ll find</span>
							<span>all the ads & pages related to those stores</span>
						</p>
					</Box>
					<Box className="flex flex-col w-full items-start px-12 border-solid border-1 #ECEFF5 rounded-8">
						{linkList.map((link, linkIndex) => (
							<TempInput
								key={linkIndex}
								placeholder="https://example.org"
								stroke="#12121F"
								color="#12121F"
								value={link}
								onChange={(e) => {
									setLinkList((linkList) => {
										const _linkList = [...linkList];
										_linkList[linkIndex] = e.target.value;
										return _linkList;
									});
								}}
								onDelete={() => handleDelete(linkIndex)}
							/>
						))}
						<TempAddLink onClick={handleFocus} />
					</Box>
					<Box className="flex flex-col w-full gap-8 items-start rounded-4">
						<TempUpload onUpload={fileUpload} fileInputRef={fileInputRef} handleFileChange={handleFileChange} />
						{isShowUploadFile && (
							<Box className="flex flex-row flex-wrap items-center content-start gap-4">
								{fileNameList.map((uploadFileName, index) => (
									<TempUploadItem
										key={index}
										fileName={uploadFileName}
										onDelete={() => deleteFile(index)}
										uploadError={uploadError}
										percent={percent}
									/>
								))}
							</Box>
						)}
					</Box>
				</DialogContent>
				<DialogActions className="bg-[#D0D0D0] gap-8 py-8 px-12 h-[4rem]">
					<TempButton
						stroke={!isShowLinkError ? theme.palette.background.bg_color : '#999999'}
						textcolor={theme.palette.secondary.main}
						text="Add Stores"
						onClick={() => {
							!isShowLinkError && editCollection();
						}}
					/>
				</DialogActions>
			</StyledDialog>
		</Box>
	);
}
