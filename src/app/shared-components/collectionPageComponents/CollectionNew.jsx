import {Dialog, DialogContent, Box, styled, useTheme, DialogTitle, DialogActions} from '@mui/material';
import {CheckIcon, CollectionsCloseIcon, PrivateIcon, SearchIcon, TeamCollectionIcon} from 'app/shared-components/svgs';
import TempButton from './TempComponent/TempButton';
import {useState, useRef, useEffect} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {
	changeIsOpenSuccessToast,
	changeIsShowNewFirst,
	changeIsShowNewSecond,
	collectionState,
	saveSuccessType,
	changeIsShowMylibrary,
	saveCollectionDataTemp,
	saveAdsPageCount,
	saveCheckedList,
	changeCardIn,
	changeIsEmptyCollection,
	changeIsShowNavigation,
} from 'app/main/Mylibrary/store/collectionSlice';
import TempAddLink from './TempComponent/TempAddLink';
import TempUpload from './TempComponent/TempUpload';
import TempInput from './TempComponent/TempInput';
import TempUploadItem from './TempComponent/TempUploadItem';
import {useCreateCollectionMutation} from 'app/main/Mylibrary/api';
import {useAddUserTabMutation} from 'app/theme-layouts/layout1/api';
import {setTempTab, setIsIncrement, setTempTabType, setTempTabId} from 'app/theme-layouts/store/internalTabSlice';
import {selectUserProps} from 'app/store/userSlice';
import * as XLSX from 'xlsx';
import packageData from 'app/shared-components/static/packageData';
import {adsFilterInitialState} from 'app/main/Mylibrary/store/adsfilterSlice';
import {pageInitialState} from 'app/main/Mylibrary/store/pagesfilterSlice';

const StyleDiv1 = styled(Box)(({bgcolor}) => ({
	display: 'flex',
	alignItems: 'center',
	padding: 8,
	gap: 4,
	height: 32,
	width: 207,
	borderRadius: 8,
	border: '1px solid #ECEFF5',
	backgroundColor: bgcolor,
}));

const StyleP = styled('p')(() => ({
	height: 16,
	width: 151,
	display: 'flex',
	alignItems: 'center',
	fontFamily: 'Roboto',
	fontStyle: 'medium',
	fontWeight: 500,
	fontSize: 12,
	color: '#052C17',
	lineHeight: '20px',
	cursor: 'pointer',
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

export default function CollectionNew() {
	const [createCollection, {isSuccess, isError, data}] = useCreateCollectionMutation();
	const [addUserTab, {data: addTabData, isSuccess: addUserIsSuccess}] = useAddUserTabMutation();
	const dispatch = useDispatch();
	const theme = useTheme();
	const {subModel} = useSelector(selectUserProps);

	const {isShowNewFirst, isShowNewSecond, collectionDataList, menuType} = useSelector(collectionState);

	const [collectionName, setCollectionName] = useState('');
	const [status, setStatus] = useState(false);
	const [showFlag, setShowFlag] = useState(true);
	const [isShowError, setIsShowError] = useState(false);
	const [isShowUploadFile, setIsShowUploadFile] = useState(false);
	const [percent, setPercent] = useState(0);

	const [createBtnText, setCreateBtnText] = useState('Skip & Create Collection');
	const [createBtnColor, setCreateBtnColor] = useState(theme.palette.secondary.main);
	const [createTextColor, setCreateTextColor] = useState(theme.palette.secondary.main);
	const [activeArray, setActiveArray] = useState([]);
	const [activeNumber, setActiveNumber] = useState(0);

	const [linkList, setLinkList] = useState([]);
	const [xlsLink, setXlsLink] = useState([]);
	const [uploadError, setUploadError] = useState(false);

	const fileInputRef = useRef(null);
	const [fileNameList, setFileNameList] = useState([]);
	const reader = new FileReader();

	useEffect(() => {
		const updateArray = [1, 1].map((item, index) => {
			if (activeNumber == index) return true;
			else return false;
		});
		setActiveArray(updateArray);
	}, [activeNumber]);

	const changeCollectionName = (value) => {
		setIsShowError(false);
		setCollectionName(value);
	};

	const ValidationCollectionName = () => {
		const sameCollectionDataList = collectionDataList.filter((item) => item.title == collectionName);
		const filteredCollectionDataList = collectionDataList.filter((item) => item.title.startsWith(collectionName));
		if (sameCollectionDataList.length == 1 && filteredCollectionDataList.length > 0) {
			let newNumber = 1;
			filteredCollectionDataList.map((item) => {
				if (item.title.includes(collectionName + (newNumber > 1 ? `(${newNumber})` : ''))) {
					newNumber++;
				}
			});
			const updateCollectionName = collectionName + (newNumber > 1 ? `(${newNumber})` : '');
			setCollectionName(updateCollectionName);
		}
	};

	const goNext = () => {
		if (collectionName.trim() == '') {
			setIsShowError(true);
		} else {
			ValidationCollectionName();
			setShowFlag(false);
			dispatch(changeIsShowNewFirst(false));
			setCreateBtnColor('#D0D0D0');
			setCreateTextColor('#3D3D3D');
		}
	};

	const handleFocus = () => {
		setLinkList([...linkList, '']);
	};

	const handleDelete = (removeIndex) => {
		const updatelinkList = linkList.filter((_, index) => index !== removeIndex);
		if (updatelinkList.length == 0) {
			setCreateBtnText('Skip & Create Collection');
			setCreateBtnColor('#D0D0D0');
		}
		setLinkList(updatelinkList);
	};

	const fileUpload = () => {
		fileInputRef.current.click();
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

	const formData = {
		title: collectionName,
		storeLinks: linkList.concat(xlsLink),
	};

	useEffect(() => {
		if (linkList.length > 0 && linkList[0] !== '') {
			setCreateBtnColor('#50CD89');
			setCreateTextColor('#052C17');
			setCreateBtnText('Add stores & Create Collection');
		} else {
			setCreateBtnText('Skip & Create Collection');
			setCreateTextColor('#3D3D3D');
			setCreateBtnColor('#D0D0D0');
		}
	}, [linkList]);

	const newTab = {
		tabType: 'collection',
		lastFilter: {name: collectionName, adsLastFilter: adsFilterInitialState, pagesLastFilter: pageInitialState},
	};

	const CreateNewCollection = () => {
		if (createBtnText == 'Skip & Create Collection') {
			createCollection({
				title: collectionName,
				isPublished: status,
			});
		} else {
			const changelinkList = formData.storeLinks.map((item) => {
				if (item.startsWith('https://')) return new URL(item).hostname;
				else return item;
			});
			createCollection({
				title: collectionName,
				storeLinks: changelinkList,
				isPublished: status,
			});
		}
	};

	useEffect(() => {
		if (addUserIsSuccess) {
			dispatch(setTempTabType(addTabData.data.result.tabType));
			dispatch(setTempTabId(addTabData.data.result.id));
			dispatch(setIsIncrement(true));
			dispatch(changeIsShowMylibrary(false));
		}
	}, [addUserIsSuccess]);

	useEffect(() => {
		if (isSuccess) {
			dispatch(saveSuccessType('collection'));
			dispatch(saveCollectionDataTemp(data.collection));
			dispatch(saveAdsPageCount([data?.collection.ads, data?.collection.pages]));
			if (data?.collection.ads == 0) dispatch(changeIsEmptyCollection(true));
			const initialState = [];
			data &&
				data.collection &&
				data.collection.links &&
				data.collection.links.map((data) => {
					initialState.push({link: data, checked: true});
				});
			dispatch(saveCheckedList(initialState));
			if (menuType == 'collection') {
				dispatch(changeIsOpenSuccessToast(true));
				dispatch(setTempTab(newTab));
				addUserTab(newTab);
			}

			dispatch(changeCardIn(true));

			formatAllState();
			dispatch(changeIsShowNavigation(false));
		} else if (isError) {
			console.log('same name');
			formatAllState();
		}
	}, [isSuccess, isError]);

	const formatAllState = () => {
		dispatch(changeIsShowNewFirst(false));
		dispatch(changeIsShowNewSecond(true));
		setLinkList([]);
		setFileNameList([]);
		setXlsLink([]);
		setCollectionName('');
		setShowFlag(true);
		setCreateBtnText('Skip & Create Collection');
		setCreateBtnColor(theme.palette.secondary.main);
		setCreateTextColor(theme.palette.secondary.main);
		setIsShowError(false);
	};

	return (
		<div>
			{showFlag ? (
				<StyledDialog open={isShowNewFirst} onClose={formatAllState}>
					<DialogTitle>
						<Box className="flex items-center justify-between h-[4rem] w-full">
							<p className={`text-${theme.palette.background.bg_color} font-medium text-[12px] tracking-[.01em]`}>Collection Name & privacy</p>
							<Box className="cursor-pointer" onClick={formatAllState}>
								<CollectionsCloseIcon />
							</Box>
						</Box>
					</DialogTitle>
					<DialogContent>
						<Box className="flex flex-col w-full items-start gap-8">
							<p className="text-[#3D3D3D] font-medium text-[12px]">Collection Name</p>
							<input
								className="p-8 gap-6 w-full h-[3.2rem] text-[12px] rounded-8 border-solid border-1"
								onChange={(e) => changeCollectionName(e.target.value)}
								placeholder="Dropshipping"
							/>
							{isShowError && <p className="text-12 w-full text-[#D12626]">Enter collection name</p>}
						</Box>
						<Box className="flex flex-col w-full items-start justify-end gap-8">
							<p className="text-[#3D3D3D] font-medium text-[12px]">Collection privacy</p>
							<Box className="flex flex-col gap-8 h-[3.2rem]">
								<Box className="flex gap-8">
									<StyleDiv1 bgcolor={activeArray[0] ? '#50CD89' : '#F5F5F5'}>
										<PrivateIcon />
										<StyleP
											onClick={() => {
												setStatus(false);
												setActiveNumber(0);
											}}
										>
											Private
										</StyleP>
										{!status && <CheckIcon size={16} stroke="#052C17" />}
									</StyleDiv1>
									<StyleDiv1 bgcolor={activeArray[1] ? '#50CD89' : '#F5F5F5'}>
										<TeamCollectionIcon />
										<StyleP
											onClick={() => {
												if (subModel > packageData[0].packages[3].id) {
													setStatus(true);
													setActiveNumber(1);
												} else {
													window.open('https://afterlib.com', '_blank', 'noreferrer,nofollow,noopener');
												}
											}}
										>
											Team Collection
										</StyleP>
										{status && <CheckIcon size={16} stroke="#052C17" />}
									</StyleDiv1>
								</Box>
							</Box>
							{subModel < packageData[0].packages[3].id && (
								<p className="font-normal text-[10px] text-[3E3E66] h-[1.4rem]">
									Team collection avalible only for <a style={{color: '#50CD89', cursor: 'pointer'}}>Pro Plan</a> and above
								</p>
							)}
						</Box>
					</DialogContent>
					<DialogActions className="bg-[#D0D0D0] gap-8 py-8 px-12 h-[4rem]">
						<TempButton stroke="#242424" text="Next" textcolor={theme.palette.secondary.main} onClick={() => goNext()} />
					</DialogActions>
				</StyledDialog>
			) : (
				<StyledDialog open={isShowNewSecond} onClose={formatAllState}>
					<DialogTitle>
						<Box className="flex items-center justify-between h-[4rem] w-full">
							<p className={`text-${theme.palette.background.bg_color} font-medium text-[12px] tracking-[.01em]`}>Add store to collection</p>
							<Box className="cursor-pointer" onClick={formatAllState}>
								<CollectionsCloseIcon />
							</Box>
						</Box>
					</DialogTitle>
					<DialogContent>
						<Box className="flex flex-col items-start gap-2 h-[4rem]">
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
						<TempButton stroke={createBtnColor} textcolor={createTextColor} text={createBtnText} onClick={() => CreateNewCollection()} />
					</DialogActions>
				</StyledDialog>
			)}
		</div>
	);
}
