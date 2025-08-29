import React, {useState, useEffect, useRef} from 'react';
import {styled, useTheme} from '@mui/material/styles';
import themesConfig from 'app/configs/themesConfig';
import {Typography, Box, Button, InputBase, Dialog, DialogContent, DialogTitle, DialogActions} from '@mui/material';
import {useDispatch, useSelector} from 'react-redux';
import {changeFuseTheme} from 'app/store/fuse/settingsSlice';
import {PlusIcon, SearchIcon, GoBackAdsStore, CollectionsCloseIcon} from 'app/shared-components/svgs';
import {useAddCollectionLinksMutation, useValidCollectionLinksMutation} from 'app/main/Mylibrary/api';
import {
	collectionState,
	changeIsShowAdsStore,
	saveCheckedList,
	saveCollectionDataTemp,
	saveAdsPageCount,
	changeIsEmptyCollection,
} from 'app/main/Mylibrary/store/collectionSlice';
import {TempStoreLinkItem} from 'app/shared-components/collectionPageComponents/TempComponent/TempStoreLinkItem';
import TempAddLink from 'app/shared-components/collectionPageComponents/TempComponent/TempAddLink';
import TempUpload from 'app/shared-components/collectionPageComponents/TempComponent/TempUpload';
import TempButton from 'app/shared-components/collectionPageComponents/TempComponent/TempButton';
import TempUploadItem from 'app/shared-components/collectionPageComponents/TempComponent/TempUploadItem';
import TempInput from 'app/shared-components/collectionPageComponents/TempComponent/TempInput';
import _ from 'lodash';
import * as XLSX from 'xlsx';

const StyledSearchBox = styled(Box)(({theme}) => ({
	display: 'flex',
	flexDirection: 'row',
	alignItems: 'center',
	padding: 8,
	gap: 6,
	width: 226,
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

export const AdsStore = () => {
	const darkTheme = themesConfig['defaultDark'];
	const lightTheme = themesConfig['default'];

	const dispatch = useDispatch();
	const theme = useTheme();

	// load default theme from local storage
	useEffect(() => {
		const afterLibTheme = window.localStorage.getItem('afterlib-theme');
		dispatch(changeFuseTheme(afterLibTheme === 'dark' ? darkTheme : lightTheme));
	}, []);

	const {isShowAdsStore} = useSelector(collectionState);

	const {collectionDataTemp, checkedAll, checkedList} = useSelector(collectionState);

	const [addCollectionLinks, {isSuccess: addCollectionSuccess, isError, error, data}] = useAddCollectionLinksMutation();
	const [validCollectionLinks, {isSuccess: validIsSuccess, isLoading: validIsLoading, data: validData}] = useValidCollectionLinksMutation();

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
	const [percent, setPercent] = useState(0);
	const allLinkStatus = useRef(null);

	useEffect(() => {
		if (isShowAdsStore || addCollectionSuccess) {
			const validArray = [];
			checkedList.map((item) => {
				validArray.push(item.link);
			});
			if (validArray.length > 0) validCollectionLinks({links: validArray, collectionId: collectionDataTemp?.id});
		}
	}, [isShowAdsStore, addCollectionSuccess]);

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

	const handleOpenAddStore = () => {
		setIsShowEditLink(true);
	};

	useEffect(() => {
		if (addCollectionSuccess) {
			setIsShowEditLink(false);
			dispatch(saveAdsPageCount([data.ads, data.pages]));
			if (data.ads == 0) dispatch(changeIsEmptyCollection(true));
			else dispatch(changeIsEmptyCollection(false));
		}
		setLinkList([]);
	}, [addCollectionSuccess]);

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
	}, [search, checkedList]);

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
			collectionId: collectionDataTemp.id,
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

	const handleCloseDialog = () => {
		setIsShowEditLink(false);
		setFileNameList([]);
		setLinkList([]);
	};

	const handleFocus = () => {
		setLinkList([...linkList, '']);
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

	return (
		<>
			<Box className="flex flex-col items-start w-full bg-[#EBEBEB] rounded-12 border-[0.5px] solid border-[#D0D0D0]">
				<Box className="flex flex-col items-start p-8 gap-8 w-full border-b-[0.5px] solid border-[#D0D0D0]">
					<Box className="flex justify-end w-full p-8 gap-8">
						<Box className="flex flex-col w-full items-start">
							<p className={`text-${theme.palette.background.bg_color} text-[12px] font-medium`}>Stores in this collections</p>
							<p className="text-[#999999] text-[12px] font-normal">
								Select stores to show ads & pages <br></br>that we found on AfterLib
							</p>
						</Box>
						<Box className="cursor-pointer" onClick={() => dispatch(changeIsShowAdsStore(false))}>
							<GoBackAdsStore />
						</Box>
					</Box>
					<Box className="flex flex-col items-start w-full gap-8">
						<StyledSearchBox>
							<SearchIcon stroke="#999999" />
							<StyledSearchInput onChange={(e) => setSearch(e.target.value)} placeholder="Search" />
						</StyledSearchBox>
						<Button
							className="flex h-32 border rounded-8 cursor-pointer"
							startIcon={<PlusIcon stroke="#242424" />}
							style={{
								width: '100%',
								padding: '8px',
								position: 'relative',
							}}
							onClick={handleOpenAddStore}
							color="primary"
							variant="outlined"
						>
							<Typography color={theme.palette.background.bg_color} className="font-medium text-12" style={{lineHeight: '14px'}}>
								Add Store
							</Typography>
						</Button>
					</Box>
				</Box>

				<Box className="flex flex-col w-full items-start p-8 gap-8">
					<TempStoreLinkItem flag={false} type="link" checked={checkedAll} name="Select all" />
					{filteredLinks &&
						filteredLinks.map((item, index) => (
							<TempStoreLinkItem
								key={index}
								type="link"
								number={index}
								flag={true}
								name={item.link}
								collectionLink={item.link}
								checked={item.checked}
								valid={item?.valid}
								validIsLoading={validIsLoading}
							/>
						))}
				</Box>
			</Box>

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
					<Box className="flex flex-col w-full items-start px-12 border-[1.5px] border-solid border-[#BFBFBF] rounded-8">
						{linkList.map((link, linkIndex) => (
							<TempInput
								key={linkIndex}
								placeholder="https://example.org"
								stroke="#12121F"
								color={theme.palette.secondary.main}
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
						<TempAddLink onClick={() => handleFocus()} />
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
		</>
	);
};
