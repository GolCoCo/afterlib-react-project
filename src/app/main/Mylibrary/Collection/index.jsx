import React, {useEffect, useState} from 'react';
import CollectionCard from 'app/shared-components/collectionPageComponents/CollectionCard';
import {styled, Box, Grid, useTheme, useMediaQuery, Button} from '@mui/material';
import {CollectionSkelton} from 'app/shared-components/collectionPageComponents/CollectionCard';
import {saveCollectionData, collectionState, changeIsShowNewFirst, changeIsShowNavigation, saveMenuType} from '../store/collectionSlice';
import {useGetCollectionQuery} from '../api';
import {useDispatch, useSelector} from 'react-redux';
import {CollectionPlusIcon, PlusIcon, SearchIcon, SortIcon} from 'app/shared-components/svgs';
import {adsFilterInitialState} from '../store/adsfilterSlice';
import {pageInitialState} from '../store/pagesfilterSlice';
import {userTabState, setIndex} from 'app/theme-layouts/store/internalTabSlice';
import {useAddUserTabMutation} from 'app/theme-layouts/layout1/api';
import {setTempTab, setCountlist} from 'app/theme-layouts/store/internalTabSlice';
import _ from 'lodash';
import {useNavigate} from 'react-router-dom';

const StyledButton = styled(Button)(({bgcolor, textcolor}) => ({
	display: 'flex',
	flexDirection: 'row',
	justifyContent: 'center',
	alignItems: 'center',
	gap: 4,
	backgroundColor: bgcolor,
	borderRadius: 4,
	fontFamily: 'Roboto',
	fontWeight: 500,
	fontSize: 12,
	lineHeight: 16,
	color: textcolor,
	cursor: 'pointer',
}));

const StyledDiv = styled(Box)(({theme}) => ({
	display: 'flex',
	flexDirection: 'row',
	justifyContent: 'center',
	alignItems: 'center',
	gap: 4,
	padding: 4,
	height: 32,
	backgroundColor: theme.palette.secondary.main,
	borderRadius: 8,
	border: '0.5px solid #BFBFBF',
	fontFamily: 'Roboto',
	fontWeight: 500,
	fontSize: 12,
	color: theme.palette.background.bg_color,
	cursor: 'pointer',
}));

const Collection = () => {
	const theme = useTheme();
	const matchesXS = useMediaQuery(theme.breakpoints.down('sm'));
	const matchesSM = useMediaQuery(theme.breakpoints.between('sm', 'lg'));
	const matchesMd = useMediaQuery(theme.breakpoints.between('lg', 'xl'));

	const columnsCount = matchesSM ? 1 : matchesMd ? 2 : 3;
	const {data, isLoading, isSuccess} = useGetCollectionQuery();
	const [addUserTab, {data: addTabData, isSuccess: addTabIsSuccsess, isError: addTabIsError}] = useAddUserTabMutation();

	const {collectionDataList} = useSelector(collectionState);
	const {index, countList} = useSelector(userTabState);

	const [isArrow, setIsArrow] = useState(false);
	const [tempType, setTempType] = useState('');
	const [isExistTeamCollection, setIsExistTeamCollection] = useState(false);

	const [activeArray, setActiveArray] = useState([]);
	const [activeNumber, setActiveNumber] = useState(0);
	const dispatch = useDispatch();
	const navigate = useNavigate();

	useEffect(() => {
		if (isSuccess) {
			dispatch(saveCollectionData(data));
			data &&
				Array.from(data).map((item) => {
					if (item.isTeamCollection) {
						setIsExistTeamCollection(true);
						return;
					}
				});
		}
	}, [isSuccess, data, isLoading]);

	useEffect(() => {
		const updateArray = [1, 1, 1].map((item, index) => {
			if (index == activeNumber) return false;
			else return true;
		});
		setActiveArray(updateArray);
	}, [activeNumber]);

	const showAllCollections = () => {
		setActiveNumber(0);
	};

	const showPrivateCollections = () => {
		setActiveNumber(1);
	};

	const showTeamCollections = () => {
		setActiveNumber(2);
	};

	const createCollection = () => {
		dispatch(changeIsShowNewFirst(true));
		dispatch(saveMenuType('collection'));
	};

	const sortByUpdate = () => {
		setIsArrow(!isArrow);
		const dataArray = JSON.parse(JSON.stringify(collectionDataList));
		if (isArrow) dataArray.sort((a, b) => new Date(b.lastUpdatedAt) - new Date(a.lastUpdatedAt));
		else dataArray.sort((a, b) => new Date(a.lastUpdatedAt) - new Date(b.lastUpdatedAt));
		dispatch(saveCollectionData(dataArray));
	};

	const renderCollectionCard = (item) => {
		return <CollectionCard item={item} />;
	};

	const handleItemClick = (type) => {
		setTempType(type);
		const updateIndex = index + 1;
		dispatch(setIndex(updateIndex));
		dispatch(changeIsShowNavigation(false));
	};

	useEffect(() => {
		if (tempType) {
			let number = 0;
			if (tempType == 'ads') {
				if (countList && countList.length && countList[0].length > 0) {
					number = countList[0][countList[0].length - 1] + 1;
				} else number = 1;

				const newTab = {
					tabType: 'ads',
					lastFilter: {
						number: number,
						lastFilter: adsFilterInitialState,
					},
				};
				addUserTab(newTab);
				dispatch(setTempTab(newTab));
				let changeList = _.cloneDeep(countList);
				changeList[0].push(number);
				dispatch(setCountlist(changeList));
			} else if (tempType == 'pages') {
				if (countList && countList.length && countList[1].length > 0) {
					number = countList[1][countList[1].length - 1] + 1;
				} else number = 1;

				const newTab = {
					tabType: 'pages',
					lastFilter: {
						number: number,
						lastFilter: pageInitialState,
					},
				};
				addUserTab(newTab);
				dispatch(setTempTab(newTab));
				let changeList = _.cloneDeep(countList);
				changeList[1].push(number);
				dispatch(setCountlist(changeList));
			}
			navigate(`/${tempType}`);
			setTempType('');
		}
	}, [tempType]);

	return (
		<>
			{isLoading ? (
				<Box className="flex w-full items-center p-32">
					<Grid container wrap="wrap" spacing={4}>
						{[1, 1, 1, 1, 1, 1, 1, 1, 1].map((card) => (
							<Grid item md={4} key={`${Math.random()}`}>
								<CollectionSkelton />
							</Grid>
						))}
					</Grid>
				</Box>
			) : collectionDataList?.length > 2 ? (
				<div className="flex flex-col w-full p-32 gap-16">
					<p className="text-[32px] font-bold text-[#12121F]">Collections</p>
					<Box className="flex items-center gap-8 z-10">
						<StyledDiv className="flex gap-4">
							<Box
								className="flex items-center justify-center p-8 gap-6 h-[2.4rem] rounded-4 cursor-pointer"
								sx={{
									backgroundColor: `${activeArray[0] ? theme.palette.secondary.main : theme.palette.background.bg_color}`,
									color: `${activeArray[0] ? '#000000' : theme.palette.secondary.main}`,
								}}
								onClick={showAllCollections}
							>
								<pre>
									<span>All collections</span>
								</pre>
							</Box>
							<Box
								className="flex items-center justify-center p-8 gap-6 h-[2.4rem] rounded-4 cursor-pointer"
								sx={{
									backgroundColor: `${activeArray[1] ? theme.palette.secondary.main : theme.palette.background.bg_color}`,
									color: `${activeArray[1] ? '#000000' : theme.palette.secondary.main}`,
								}}
								onClick={showPrivateCollections}
							>
								Private
							</Box>
							<Box
								className="flex items-center justify-center p-8 gap-6 h-[2.4rem] rounded-4 cursor-pointer"
								sx={{
									backgroundColor: `${activeArray[2] ? theme.palette.secondary.main : theme.palette.background.bg_color}`,
									color: `${activeArray[2] ? '#000000' : theme.palette.secondary.main}`,
								}}
								onClick={showTeamCollections}
							>
								Team
							</Box>
						</StyledDiv>
						<StyledDiv
							onClick={createCollection}
							sx={{
								width: 134,
								':hover': {
									border: '2px solid #BFBFBF',
								},
							}}
						>
							<PlusIcon />
							<p className="pt-1">Create Collection</p>
						</StyledDiv>
						<StyledDiv onClick={sortByUpdate}>
							<SortIcon />
							<p className="pt-1">Sorting</p>
							<Box className="bg-[#F5F5F5] flex items-center justify-center p-4 gap-4 rounded-4 border-[0.5px] solid border-[#D0D0D0] h-[2.2rem]">
								Last updates
							</Box>
						</StyledDiv>
					</Box>
					{!isExistTeamCollection && activeNumber !== 2 ? (
						<Grid container wrap="wrap" spacing={4} className="z-0">
							{collectionDataList?.map((item, index) => (
								<Grid
									key={index}
									width={`${100 / columnsCount}%`}
									style={{
										minWidth: '310px',
									}}
									item
								>
									{activeNumber === 0 || (activeNumber === 1 && !item.isTeamCollection) || (activeNumber == 2 && item.isTeamCollection)
										? renderCollectionCard(item)
										: null}
								</Grid>
							))}
						</Grid>
					) : (
						<Box className="flex flex-col w-full h-full items-center justify-center gap-8">
							<p className={`font-medium text-${theme.palette.background.bg_color} text-[24px]`}>You don’t have any team collections</p>
							<p className="font-bold text-[14px]">
								Team collection avalible for <span className="text-[#50CD89]">Pro Plan</span> users
							</p>
						</Box>
					)}
				</div>
			) : (
				<Box className="flex flex-col w-full h-full p-32 gap-48 items-center">
					<div className="flex flex-col items-start gap-16 h-[22.4rem] w-[70rem]">
						<p className="font-bold text-[32px] not-italic flex text-[#12121F]">You don’t have any saved ads, pages, stores yet</p>
						<p className="text-[14px] font-normal">
							Save any ads & pages you find in libraries to analyze<br></br> them in one place so you & your team can work faster
						</p>
						<div className="flex items-start gap-8 h-[2rem]">
							<StyledButton
								bgcolor={theme.palette.background.bg_color}
								textcolor={theme.palette.secondary.main}
								onClick={() => handleItemClick('ads')}
							>
								<SearchIcon stroke="#FFFFFF" />
								<p>Find Ads</p>
							</StyledButton>
							<StyledButton
								bgcolor={theme.palette.background.bg_color}
								textcolor={theme.palette.secondary.main}
								onClick={() => handleItemClick('pages')}
							>
								<SearchIcon stroke="#FFFFFF" />
								<p>Find Pages</p>
							</StyledButton>
						</div>
						<p className="text-[14px] font-normal">
							or attach competitors store websites and we’ll find<br></br> all the ads & pages related to those stores
						</p>
						<StyledButton bgcolor="#50CD89" textcolor="#052C17" onClick={createCollection}>
							<CollectionPlusIcon />
							<p>Create collection with stores</p>
						</StyledButton>
					</div>
					<div className="flex flex-col items-start gap-16 w-[70rem]">
						<p className="font-bold text-[24px] not-italic flex text-[#12121F]">Your default collections</p>
						<Grid container wrap="wrap" spacing={4}>
							{collectionDataList?.map((item, index) => (
								<Grid
									key={index}
									width={'50%'}
									style={{
										minWidth: '310px',
									}}
									item
								>
									<CollectionCard item={item} />
								</Grid>
							))}
						</Grid>
					</div>
				</Box>
			)}
		</>
	);
};

export default Collection;
