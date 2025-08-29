import React, {useState, memo, useEffect, useRef} from 'react';
import FuseScrollbars from '@fuse/core/FuseScrollbars';
import {styled, useTheme} from '@mui/material/styles';
import styledComponent from 'styled-components';
import {useTour} from '@reactour/tour';
import Navigation from '../../../../shared-components/Navigation';
import {selectMainTheme} from 'app/store/fuse/settingsSlice';
import themesConfig from 'app/configs/themesConfig';
import {Avatar, List, Popover, Typography, ListItem, Box, InputBase, Dialog} from '@mui/material';
import {CustomCheckbox} from 'app/shared-components/CustomCheckbox';
import {useDispatch, useSelector} from 'react-redux';
import {changeFuseTheme} from 'app/store/fuse/settingsSlice';
import {selectUser} from 'app/store/userSlice';
import {useNavigate} from 'react-router-dom';
import JwtService from 'app/auth/services/jwtService';
import {useFinishTourMutation} from '../../../../../ReactTour/api';
import {openTidio, saveActiveItem} from 'app/utils/index';
import {selectAdsFilters} from 'app/main/ads/store/filterSlice';
import {
	AdsLibraryIcon,
	ArrowDownIcon,
	GuidesIcon,
	HelpCentersIcon,
	MakeMoneyIcon,
	MetaPagesLibraryIcon,
	PlusIcon,
	SearchIcon,
	ServicesIcon,
	TwiterIcon,
	ProfileSettingIcon,
	PlanSettingIcon,
	DarkModeIcon,
	LogOutIcon,
	ArrowUpIcon,
} from 'app/shared-components/svgs';
import {usePopup} from 'app/popup/PopupContext';
import {selectFuseNavbar} from 'app/store/fuse/navbarSlice';
import jwtDecode from 'jwt-decode';
import axios from 'axios';
import {
	setTempTab,
	setIsIncrement,
	setActiveMenu,
	setIsExistingSingleTabArray,
	setCountlist,
	setTempTabId,
	setTempTabType,
	setTabNumber,
} from 'app/theme-layouts/store/internalTabSlice';
import {useAddUserTabMutation} from 'app/theme-layouts/layout1/api';
import {userTabState} from 'app/theme-layouts/store/internalTabSlice';
import {collectionState, changeIsShowNavigation, saveCreatedStatus} from 'app/main/Mylibrary/store/collectionSlice';
import {adsFilterInitialState, adsResetFilters} from 'app/main/ads/store/filterSlice';
import {pageInitialState, pagesResetFilters} from 'app/main/pages-page/store/filterSlice';
import _ from 'lodash';
import {bindDialog, bindTrigger, usePopupState} from 'material-ui-popup-state/hooks';
import {GlobalSearchDialog} from 'app/shared-components/search/GlobalSearchDialog';

const StyledIconWrapper = styled(Box)(({theme}) => ({
	svg: {
		fill: 'none',
		width: '18px',
	},
	'svg path': {
		stroke: '#3E3E66',
	},
}));

const Root = styled('div')(({theme}) => ({
	backgroundColor: theme.palette.background.paper,
	color: theme.palette.text.primary,
	'& ::-webkit-scrollbar-thumb': {
		boxShadow: `inset 0 0 0 20px ${theme.palette.mode === 'light' ? 'rgba(0, 0, 0, 0.24)' : 'rgba(255, 255, 255, 0.24)'}`,
	},
	'& ::-webkit-scrollbar-thumb:active': {
		boxShadow: `inset 0 0 0 20px ${theme.palette.mode === 'light' ? 'rgba(0, 0, 0, 0.37)' : 'rgba(255, 255, 255, 0.37)'}`,
	},
	'& li.subscribe': {
		display: 'none',
	},
	// ...(fromEmail
	//   ? {
	//       ".hover & li.subscribe": {
	//         display: "block !important",
	//       },
	//     }
	//   : {}),
}));

const StyledBox = styled(Box)(() => ({
	display: 'flex',
	flexDirection: 'column',
	alignItems: 'start',
	padding: 8,
	gap: 8,
	width: 248,
	borderRadius: 12,
	backgroundColor: '#EBEBEB',
}));

const StyledContentBox = styled(Box)(() => ({
	display: 'flex',
	flexDirection: 'column',
	alignItems: 'start',
	padding: 0,
	width: 232,
}));

const StyledSearchBox = styled(Box)(({theme}) => ({
	display: 'flex',
	flexDirection: 'row',
	alignItems: 'center',
	padding: 8,
	gap: 6,
	width: 232,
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

const StyledItem = styled(Box)(({theme}) => ({
	display: 'flex',
	flexDirection: 'row',
	alignItems: 'center',
	padding: 8,
	gap: 6,
	width: 232,
	height: 40,
	borderRadius: 8,
	cursor: 'pointer',
	textDecoration: 'none',
	'&:hover': {
		backgroundColor: theme.palette.secondary.main,
	},
}));

function NavbarStyle1Content(props) {
	const {isOpen} = useTour();
	const {is9Plan, timer, time, setOpen, isTimerShow, isOfferStarted} = usePopup();

	const globalSearchPopupState = usePopupState({variant: 'dialog', popupId: 'global-search-popup-dialog'});

	const [finishTour, {isLoading}] = useFinishTourMutation();
	const currentTheme = useSelector(selectMainTheme);
	const navbar = useSelector(selectFuseNavbar);
	const user = useSelector(selectUser);
	const {infiniteScroll} = useSelector(selectAdsFilters);
	const darkTheme = themesConfig['defaultDark'];
	const lightTheme = themesConfig['default'];
	const navigate = useNavigate();

	const dispatch = useDispatch();
	const theme = useTheme();

	const [userMenu, setUserMenu] = useState(null);

	const accessToken = localStorage.getItem('jwt_access_token');
	const parsedToken = jwtDecode(accessToken);
	const isAdminUnderUserMode = parsedToken.isAdminUnderUserMode;

	const userMenuClick = (event) => {
		setUserMenu(event.currentTarget);
	};

	const userMenuClose = (evt) => {
		setUserMenu(null);
		props.onClosePopover && props.onClosePopover(evt);
	};

	// load default theme from local storage
	useEffect(() => {
		const afterLibTheme = window.localStorage.getItem('afterlib-theme');
		dispatch(changeFuseTheme(afterLibTheme === 'dark' ? darkTheme : lightTheme));
	}, []);

	useEffect(() => {
		setUserMenu(null);
	}, [props.closePopover]);

	const handleThemeSwitcher = (evt) => {
		evt.stopPropagation();

		const currentThemeMode = currentTheme.palette.mode;
		window.localStorage.setItem('afterlib-theme', currentThemeMode === 'dark' ? 'light' : 'dark');
		dispatch(changeFuseTheme(currentThemeMode === 'dark' ? lightTheme : darkTheme));
	};

	const handleContinueClick = () => {
		navigate('/packages-screens');
	};

	const handleSwitchAdmin = async () => {
		const response = await axios.get(`/user/switch-admin`);
		if (response.data && response.data.success && response.data.data.auth_token) {
			JwtService.setSession(response.data.data.auth_token);
			setTimeout(() => {
				window.location.href = `${window.location.origin}/ads`;
			}, 1000);
		}
	};

	const decodedToken = jwtDecode(accessToken);
	const userName = decodedToken.firstName;

	const [addUserTab, {data: addTabData, isSuccess: addTabIsSuccsess, isError: addTabIsError}] = useAddUserTabMutation();

	const {countList, isExistingSingleTabArray} = useSelector(userTabState);
	const {isShowNavigation} = useSelector(collectionState);

	const [search, setSearch] = useState('');
	const [tempType, setTempType] = useState('');

	const [anchorEl, setAnchorEl] = useState(null);
	const open = Boolean(anchorEl);

	const handleItemClick = (type) => {
		setTempType(type);
		handleClose();
	};

	useEffect(() => {
		if (tempType) {
			let number = 0;
			if (tempType == 'ads') {
				if (countList && countList.length && countList[0].length > 0) {
					number = countList[0][countList[0].length - 1] + 1;
				} else number = 1;
				dispatch(saveCreatedStatus({created: true, lastNumber: number}));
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
				changeList[0]?.push(number);
				dispatch(setCountlist(changeList));
				dispatch(adsResetFilters());
			} else if (tempType == 'pages') {
				if (countList && countList.length && countList[1].length > 0) {
					number = countList[1][countList[1].length - 1] + 1;
				} else number = 1;
				dispatch(saveCreatedStatus({created: true, lastNumber: number}));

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
				changeList[1]?.push(number);
				dispatch(setCountlist(changeList));
				dispatch(pagesResetFilters());
			} else {
				const isExist = isExistingSingleTabArray.length !== 0 ? isExistingSingleTabArray?.some((obj) => obj.hasOwnProperty(tempType)) : false;
				const newTab = {
					tabType: tempType,
					lastFilter: {},
				};
				if (!isExist) {
					addUserTab(newTab);
					dispatch(setTempTab(newTab));
					const updateIsExistingSingleTabArray = [...isExistingSingleTabArray, {[tempType]: true}];
					dispatch(setIsExistingSingleTabArray(updateIsExistingSingleTabArray));
				} else {
					dispatch(setActiveMenu(tempType));
				}
				saveActiveItem({tabData: newTab, etcData: {}});
			}
			dispatch(changeIsShowNavigation(false));
			navigate(`/${tempType}`);
			setTempType('');
		}
	}, [tempType]);

	useEffect(() => {
		if (addTabIsSuccsess) {
			dispatch(setTempTabType(addTabData.data.result.tabType));
			dispatch(setTempTabId(addTabData.data.result.id));
			dispatch(setTabNumber(addTabData.data.result.lastFilter.number));
			dispatch(setIsIncrement(true));
		}
	}, [addTabIsSuccsess]);

	const hiddenNavigation = () => {
		dispatch(changeIsShowNavigation(false));
	};

	const showUserMenu = (event) => {
		setAnchorEl(event.currentTarget);
	};

	const handleClose = () => {
		setAnchorEl(null);
	};

	return (
		<>
			<div
				className="flex flex-col items-start h-full gap-8 bg-[#F5F5F5] relative top-48 pl-8"
				style={{
					width: isShowNavigation ? '25.6rem' : '0px',
					transition: isShowNavigation
						? theme.transitions.create('width', {
								easing: theme.transitions.easing.easeOut,
								duration: theme.transitions.duration.leavingScreen,
						  })
						: theme.transitions.create('width', {
								easing: theme.transitions.easing.easeOut,
								duration: theme.transitions.duration.enteringScreen,
						  }),
				}}
			>
				<StyledBox>
					<Box className="flex flex-col items-start gap-12 h-[6.8rem]">
						<Box className="flex items-center justify-between w-full h-[2.4rem] cursor-pointer">
							<Box className="flex gap-8" onClick={(e) => showUserMenu(e)}>
								{/* <img src="" alt="" className="w-24 h-full" /> */}
								<Avatar style={{width: 24, height: 24}}>
									<p className="text-10 font-medium text-[#052C17]">IV</p>
								</Avatar>
								<Box className="flex items-center gap-8 pt-1">
									<p className="text-[18px] font-bold text-[#12121F]">{userName}</p>
									{open ? <ArrowUpIcon /> : <ArrowDownIcon />}
								</Box>
							</Box>
							<Box className="flex pr-4 cursor-pointer" onClick={hiddenNavigation}>
								<LogOutIcon size="16" />
							</Box>
						</Box>

						<Popover
							id="popover"
							anchorEl={anchorEl}
							open={open}
							onClose={handleClose}
							anchorOrigin={{
								vertical: 'top',
								horizontal: 'left',
							}}
							PaperProps={{
								style: {
									width: 232,
									paddingLeft: 0,
									marginTop: 30,
								},
							}}
						>
							<Box
								className="flex flex-col justify-center items-start bg-[#FFFFFF] rounded-8"
								sx={{
									border: '0.5px solid #D0D0D0',
								}}
							>
								<Box
									className="flex flex-col items-start p-4 w-full"
									sx={{
										borderBottom: '0.5px solid #D0D0D0',
									}}
								>
									<Box
										className="flex items-center px-8 py-6 gap-8 rounded-4 cursor-pointer w-full hover:bg-[#F2F2F2]"
										onClick={() => handleItemClick('profile-settings')}
									>
										<ProfileSettingIcon />
										<Typography className="font-medium text-14 pt-1">Profile settings</Typography>
									</Box>
									<Box
										className="flex items-center px-8 py-6 gap-8 rounded-4 cursor-pointer w-full hover:bg-[#F2F2F2]"
										onClick={() => handleItemClick('subscription')}
									>
										<PlanSettingIcon />
										<Typography className="font-medium text-14 pt-1">Plan settings</Typography>
									</Box>
									<Box className="flex items-center justify-between rounded-4 w-full max-h-[3.2rem] cursor-pointer hover:bg-[#F2F2F2]">
										<Box className="flex px-8 py-6 gap-8">
											<DarkModeIcon />
											<Typography className="font-medium text-14 pt-1">Dark mode</Typography>
										</Box>
										<Box style={{display: 'flex', alignItems: 'center', height: 24}}>
											<CustomCheckbox
												className="custom-check"
												checked={currentTheme.palette.mode === 'dark'}
												value={currentTheme.palette.mode === 'dark'}
												onChange={handleThemeSwitcher}
											/>
										</Box>
									</Box>
								</Box>
								<Box className="flex flex-col items-start p-4 w-full">
									<Box
										className="flex items-center px-8 py-6 gap-8 rounded-4 cursor-pointer w-full hover:bg-[#F2F2F2]"
										onClick={() => {
											JwtService.logout();
										}}
									>
										<LogOutIcon />
										<Typography variant="body2" style={{color: theme.palette.text.disabled}}>
											Log out
										</Typography>
									</Box>
								</Box>
							</Box>
						</Popover>

						<GlobalSearchDialog popupState={globalSearchPopupState} />
						<StyledSearchBox {...bindTrigger(globalSearchPopupState)}>
							<SearchIcon stroke="#9F9FCB" />
							<StyledSearchInput onChange={(e) => setSearch(e.target.value)} placeholder="Search anything" readOnly />
						</StyledSearchBox>
					</Box>
					<StyledContentBox>
						<Navigation layout="vertical" />
					</StyledContentBox>
				</StyledBox>
				<StyledBox>
					<StyledItem className="flex justify-between" onClick={() => handleItemClick('ads')}>
						<Box className="flex gap-6 items-center">
							<AdsLibraryIcon size={16} />
							<p className="font-medium text-[#3E3E66] text-[14px] pt-2">Ads library</p>
						</Box>
						<Box>
							<PlusIcon />
						</Box>
					</StyledItem>
					<StyledItem className="flex justify-between" onClick={() => handleItemClick('pages')}>
						<Box className="flex gap-6 items-center">
							<MetaPagesLibraryIcon size={16} />
							<p className="font-medium text-[#3E3E66] text-[14px] pt-2">Meta Page library</p>
						</Box>
						<Box>
							<PlusIcon />
						</Box>
					</StyledItem>
				</StyledBox>
				<StyledBox>
					<StyledItem onClick={() => handleItemClick('services')}>
						<ServicesIcon />
						<p className="font-medium text-[#3E3E66] text-[14px] pt-2">Services</p>
					</StyledItem>
					<StyledItem onClick={() => handleItemClick('ref')}>
						<MakeMoneyIcon />
						<p className="font-medium text-[#3E3E66] text-[14px] pt-2">Make money</p>
					</StyledItem>
					<StyledItem onClick={() => handleItemClick('tutorials')}>
						<GuidesIcon />
						<p className="font-medium text-[#3E3E66] text-[14px] pt-2">Guides</p>
					</StyledItem>
					<StyledItem onClick={openTidio}>
						<HelpCentersIcon />
						<p className="font-medium text-[#3E3E66] text-[14px] pt-2">Help center</p>
					</StyledItem>
				</StyledBox>
				<StyledBox>
					<StyledItem
						onClick={() => {
							window.open('https://x.com/afterlib', '_blank', 'noreferrer,nofollow,noopener');
						}}
					>
						<TwiterIcon />
						<p className="font-medium text-[#3E3E66] text-[14px] pt-2">AfterLib’s X (Twitter)</p>
					</StyledItem>
				</StyledBox>
			</div>
		</>
	);
}

export default memo(NavbarStyle1Content);

const BottomMenu = styledComponent(List)`
.bottom-menu-item{
  cursor: pointer;
}
`;
