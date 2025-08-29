import React, {useState, useEffect, useRef} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {Link} from 'react-router-dom';
import {
	Box,
	Divider,
	Typography,
	Button,
	Dialog,
	DialogTitle,
	DialogContent,
	styled,
	InputBase,
	Menu,
	MenuItem,
	useMediaQuery,
} from '@mui/material';
import {
	SearchIcon,
	TeamIcon,
	LockIcon,
	GoBackIcon,
	ArrowUpIcon,
	ArrowDownIcon,
	SmallTickIcon,
	IncludeIcon,
	ExcludeIcon,
	InfoIcon,
	CloseIcon,
	SocialIcon,
} from 'app/shared-components/svgs';
import {selectAdsFilters, setSearch as setAdsSearch, setAdvSearchFilter} from '../../main/Mylibrary/store/adsfilterSlice';
import {selectPagesFilter, setSearch as setPageSearch} from '../../main/Mylibrary/store/pagesfilterSlice';
import {selectAdsState, setAdvancedFilterVisible, setOpenSearchDialog} from '../../main/Mylibrary/store/adsSlice';
import {selectUserProps} from 'app/store/userSlice';

import {isDarkMode, isLimitedAdvancedFilter, isV1User} from 'app/utils/index';
import {useTheme} from '@mui/material/styles';
import {selectPrevSearches, updatePrevSearches} from 'app/store/defaultSlice';
import axios from 'axios';
import UpgradeDialogAlert, {DisabledDialogAlert} from 'app/shared-components/UpgradeDialogAlert';
import StyledTooltip, {ComingSoonTooltip} from 'app/shared-components/StyledTooltip';

const StyledDialog = styled(Dialog)(({theme}) => ({
	'& .MuiPaper-root': {
		borderRadius: '16px',
	},
}));

const StyledIcon = styled('div')(({theme}) => ({
	padding: '8px',
	borderRadius: '8px',
	display: 'flex',
	justifyContent: 'center',
	alignItems: 'center',
	width: '40px',
	height: '40px',
}));

const StyledHintBox = styled(Box)(({theme}) => ({
	marginLeft: '-12px',
	marginRight: '-12px',
	paddingLeft: '12px',
	paddingRight: '12px',
	'&:hover': {
		backgroundColor: theme.palette.background.default,
		cursor: 'pointer',
	},
}));

const StyledButton = styled(Button)(({theme}) => ({
	height: '32px',
	minHeight: '32px',
	'&:hover': {
		background: theme.palette.background.bg_5,
	},
	'&:active, &:focus': {
		boxShadow: 'none',
	},
}));

const TagButton = styled(Button)(({theme}) => ({
	height: '24px',
	minHeight: '24px',
	marginLeft: '2px',
	marginRight: '2px',
	paddingLeft: '12px',
	paddingRight: '12px',
	'& .MuiTypography-root ': {
		whiteSpace: 'nowrap',
		overflow: 'hidden',
		textOverflow: 'ellipsis',
	},
}));

export const StyledMenu = styled(Menu)(({theme}) => ({
	'& .MuiPaper-root': {
		minWidth: '310px',
		'& span': {
			fontSize: '14px',
			fontWeight: '500',
		},
	},
}));

const searchTypeRows = [
	{id: 1, label: "Ad's copy", value: 'ad_copy', disabled: false},
	{id: 2, label: 'Page name', value: 'brand_name', disabled: false},
	{id: 3, label: 'Website copy', value: 'website_copy', disabled: true},
	{id: 4, label: 'Website URL', value: 'website_url', disabled: false},
	{id: 5, label: 'UTM code', value: 'utm_code', disabled: false},
];

const StyledSearchIcon = () => {
	const theme = useTheme();
	return <SearchIcon stroke={theme.palette.text.primary} />;
};

const PrevSearchComponent = ({
	text = '',
	holdText = undefined,
	Icon = (
		<Box className="mr-12">
			<StyledSearchIcon />
		</Box>
	),
	searchVal = undefined,
	handleSearchClick = undefined,
}) => (
	<StyledHintBox
		className="flex items-center justify-start flex-1 py-12"
		onClick={() => {
			if (handleSearchClick !== undefined) handleSearchClick(text);
		}}
	>
		{Icon}
		<Box className="text-14">
			{searchVal === undefined ? (
				<span>{text}</span>
			) : (
				text.split(searchVal).map((part, index) => (
					<span key={index}>
						{index !== 0 && <strong>{searchVal}</strong>}
						{part}
					</span>
				))
			)}
		</Box>
		{holdText !== undefined && (
			<Typography color="text.primary_30" className="ml-6">
				{holdText}
			</Typography>
		)}
	</StyledHintBox>
);

const SimpleInputComponent = ({setSearchVal, handleKeyUp, searchVal, theme, handleSearchClick, hintKey}) => {
	const inputRef = useRef(null);
	useEffect(() => {
		if (inputRef && inputRef.current) {
			inputRef.current.focus();
		}
	}, []);

	return (
		<InputBase
			inputRef={inputRef}
			className="flex flex-1 my-8 ml-0 mr-12 grow shrink-0 ltr:mr-0 rtl:ml-0 text-20"
			placeholder={'Search by keyword'}
			onChange={(e) => setSearchVal(e.target.value)}
			onKeyUp={handleKeyUp}
			value={searchVal}
			style={{
				background: 'transparent',
				color: theme.palette.text.primary,
			}}
			endAdornment={
				<Button
					color="cta"
					variant="contained"
					startIcon={<SearchIcon stroke={theme.palette.text.secondary} />}
					onClick={() => handleSearchClick()}
					sx={{
						'&:hover': {
							backgroundColor: theme.palette.cta.main,
						},
					}}
				>
					Search
				</Button>
			}
			onKeyDown={(e) => {
				if (e.key === 'ArrowRight' && hintKey) {
					setSearchVal(hintKey);
				} else if (e.key === 'Enter') {
					e.preventDefault();
					handleSearchClick();
				}
			}}
		></InputBase>
	);
};

const AdvancedInputComponent = ({advSearchVal, onChangeAdvSearchVal, handleIncludeClick}) => {
	const inputRef = useRef(null);
	useEffect(() => {
		if (inputRef && inputRef.current) {
			inputRef.current.focus();
		}
	}, []);

	return (
		<InputBase
			inputRef={inputRef}
			className="flex flex-1 my-8 ml-0 mr-12 grow shrink-0 ltr:mr-0 rtl:ml-0 text-20"
			placeholder="Keyword"
			value={advSearchVal}
			onChange={onChangeAdvSearchVal}
			onKeyDown={(e) => {
				if (e.key === 'Enter') {
					e.preventDefault();
					handleIncludeClick('include');
				}
			}}
		></InputBase>
	);
};

export default function CollectionAdsSearch({filterType}) {
	const [isAdvanced, setIsAdvanced] = useState(false);
	const [searchTypeValue, setSearchTypeValue] = useState(searchTypeRows[0]);
	const prevSearches = useSelector(selectPrevSearches);
	const inputAdvancedRef = useRef(null);
	const theme = useTheme();

	const dispatch = useDispatch();

	const {searchTextAds, advancedFilterVisible, openSearchDialog} = useSelector(selectAdsState);
	const {searchText, search_groups, search_scope} = useSelector(selectAdsFilters);
	const [showSearch, setShowSearch] = useState(openSearchDialog);

	const [searchVal, setSearchVal] = useState(searchText);
	const [showHint, setShowHint] = useState(false);
	const [adsCount, setAdsCount] = useState(0);
	const [pagesCount, setPagesCount] = useState(0);
	const [keywordsCount, setKeywordsCount] = useState([]);
	const [hintKey, setHintKey] = useState('');
	const isHintVisible = () => searchVal === '';
	const [isShowHint, setIsShowHint] = useState(true);

	const [timer, setTimer] = useState(null);

	const [advKeywords, setAdvKeywords] = useState(Object.fromEntries(search_groups));

	const [isEditAdv, setIsEditAdv] = useState(search_groups.length > 0);
	const [advSearchVal, setAdvSearchVal] = useState();
	const [isAnyAdded, setIsAnyAdded] = useState(search_scope === 'any_added' || search_scope === 'none');
	const [isAllAdded, setIsAllAdded] = useState(search_scope === 'all_added');
	const [isOnlyAdded, setIsOnlyAdded] = useState(search_scope === 'only_added');
	const {subModel} = useSelector(selectUserProps);
	const [openDialog, setOpenDialog] = useState(false);
	const [openDisabledDialog, setOpenDisabledDialog] = useState(false);

	const matchesXS = useMediaQuery(theme.breakpoints.down(420));

	useEffect(() => {
		const handleKeyDown = (event) => {
			if ((event.ctrlKey || event.metaKey) && event.key === 'k') {
				event.stopPropagation();
				event.preventDefault();
				setShowSearch(true);
				dispatch(setOpenSearchDialog(true));
			}
		};

		document.addEventListener('keydown', handleKeyDown);

		return () => {
			document.removeEventListener('keydown', handleKeyDown);
		};
	}, []);

	useEffect(() => {
		if (advancedFilterVisible) {
			setShowSearch(true);
			setIsAdvanced(true);
		}
	}, [advancedFilterVisible]);

	useEffect(() => {
		setIsAnyAdded(search_scope === 'any_added' || search_scope === 'none');
		setIsAllAdded(search_scope === 'all_added');
		setIsOnlyAdded(search_scope === 'only_added');
		setAdvKeywords(Object.fromEntries(search_groups));
		setIsEditAdv(search_groups.length > 0);
		if (openSearchDialog) {
			setShowSearch(true);
		}
	}, [openSearchDialog, search_groups, search_scope]);

	useEffect(() => {
		if (searchText) setSearchVal(searchText);
	}, [searchText]);

	useEffect(() => {
		return () => {
			if (timer) clearTimeout(timer);
		};
	}, [timer]);

	const handleKeyUp = (e) => {
		setSearchVal(e.target.value);
		if (timer) clearTimeout(timer);
		const newTimer = setTimeout(() => {
			doneTyping();
		}, 1000); // Adjust the delay as needed
		setTimer(newTimer);
	};

	const doneTyping = () => {
		if (searchVal == '') {
			setShowHint(false);
			return;
		}
		setShowHint(false);
		setAdsCount(0);
		setPagesCount(0);
		setKeywordsCount([]);
		setHintKey('');
		axios
			.post(`${import.meta.env.REACT_APP_API_URL}/advanced_search_with_text`, {
				search_text: searchVal,
			})
			.then((response) => {
				if (searchVal !== '') {
					setShowHint(true);
					setKeywordsCount(response.data?.data);
					if (Array.isArray(response.data?.data) && response.data?.data.length > 0) {
						setHintKey(response.data.data[0].searchTerm);
					} else {
						setHintKey('');
					}
				}
			})
			.catch((error) => {
				console.log(error);
			});
	};

	const handleClickSearch = () => {
		setShowSearch(true);
		dispatch(setOpenSearchDialog(true));
	};

	const handleClose = () => {
		setShowSearch(false);
		dispatch(setAdvancedFilterVisible(false));
		dispatch(setOpenSearchDialog(false));
	};

	const [anchorEl, setAnchorEl] = useState(null);
	const open = Boolean(anchorEl);

	const handleSearchTypeClick = (event) => {
		setAnchorEl(event.currentTarget);
	};

	const handleSearchTypeChange = (search_type) => {
		if (search_type.disabled) {
			handleOpenDisabledDialog();
		} else {
			setSearchTypeValue(search_type);
			handleSearchTypeClose();
		}
	};

	const handleSearchTypeClose = () => {
		setAnchorEl(null);
	};

	const onChangeSearchVal = (e) => {
		setSearchVal(e.target.value);
	};

	const onChangeAdvSearchVal = (e) => {
		if (!isLimitedAdvancedFilter(subModel)) {
			setAdvSearchVal(e.target.value);
		} else {
			handleOpenDialog();
		}
	};

	const handleOpenDialog = () => {
		setOpenDialog(true);
	};

	const handleOpenDisabledDialog = () => {
		setOpenDisabledDialog(true);
	};

	const handleCloseDialog = () => {
		setOpenDialog(false);
	};

	const handleCloseDisabledDialog = () => {
		setOpenDisabledDialog(false);
	};

	const onKeyDown = (e) => {
		if (e.key === 'Enter') {
			if (searchVal === '' || !searchVal) {
				setShowSearch(false);
				dispatch(setOpenSearchDialog(false));
			}

			if (filterType === 'meta_ads') dispatch(setAdsSearch(searchVal));
			else if (filterType === 'pages_library') dispatch(setPageSearch(searchVal));
		}
	};

	const handleSearchClick = (searchInputVal = searchVal) => {
		if (searchInputVal == '') return;

		const updatedPrevSearches = [searchInputVal, ...prevSearches.filter((item) => item !== searchInputVal)].slice(0, 5);
		dispatch(updatePrevSearches(updatedPrevSearches));

		if (filterType === 'meta_ads') {
			dispatch(setAdsSearch(searchInputVal));
		} else if (filterType === 'pages_library') {
			dispatch(setPageSearch(searchInputVal));
		}
		setShowSearch(false);
		dispatch(setOpenSearchDialog(false));
		setSearchVal(searchInputVal);
	};

	const handleAdvSearchClick = (autoInclude = false) => {
		if (!isLimitedAdvancedFilter(subModel)) {
			let newKeys = {...advKeywords};
			if (autoInclude) {
				const includeType = 'include';
				if (!(advSearchVal == '' || !advSearchVal)) {
					setIsEditAdv(true);

					if (newKeys[searchTypeValue.value]) {
						if (newKeys[searchTypeValue.value].find((item) => item[0] == advSearchVal && item[1] == includeType)) return;
						newKeys[searchTypeValue.value] = [...newKeys[searchTypeValue.value], [advSearchVal, includeType]];
					} else {
						newKeys[searchTypeValue.value] = [[advSearchVal, includeType]];
					}
					setAdvKeywords(newKeys);
					setAdvSearchVal('');
				}

				dispatch(
					setAdvSearchFilter({
						advKeywords: autoInclude ? {...newKeys} : {...advKeywords},
						search_scope: isAnyAdded ? 'any_added' : isAllAdded ? 'all_added' : isOnlyAdded ? 'only_added' : 'any_added',
					}),
				);
			}
		} else {
			handleOpenDialog();
		}
		setShowSearch(false);
		dispatch(setOpenSearchDialog(false));
	};

	const handleIncludeClick = (includeType = 'include') => {
		if (advSearchVal == '' || !advSearchVal) return;
		setIsEditAdv(true);
		const newKeys = {...advKeywords};

		if (newKeys[searchTypeValue.value]) {
			if (newKeys[searchTypeValue.value].find((item) => item[0] == advSearchVal && item[1] == includeType)) return;
			newKeys[searchTypeValue.value] = [...newKeys[searchTypeValue.value], [advSearchVal, includeType]];
		} else {
			newKeys[searchTypeValue.value] = [[advSearchVal, includeType]];
		}
		setAdvKeywords(newKeys);
		setAdvSearchVal('');
	};

	const handleRemoveClick = (search_type, keywd) => {
		if (advKeywords[search_type]) {
			const newKeys = {...advKeywords};
			newKeys[search_type] = [...newKeys[search_type].filter((item) => item[0] != keywd[0] || item[1] != keywd[1])];
			if (newKeys[search_type].length == 0) {
				delete newKeys[search_type];
			}
			setAdvKeywords(newKeys);
		}
	};

	const btnStyle = (option) => {
		return {
			'&:hover, &:focus, &:active': {
				backgroundColor: option ? theme.palette.primary.contrastText : theme.palette.primary.main,
				color: option ? theme.palette.primary.main : theme.palette.primary.contrastText,
			},
			backgroundColor: option ? theme.palette.primary.contrastText : theme.palette.primary.main,
			color: option ? theme.palette.primary.main : theme.palette.primary.contrastText,
		};
	};

	const matchCase = (a, b) => {
		const index = a.toLowerCase().indexOf(b.toLowerCase());

		if (index !== -1) {
			return a.substr(0, index) + b + a.substr(index + b.length);
		}

		return a;
	};

	return (
		<Box className={`${matchesXS ? ' flex-1' : ''}`}>
			<UpgradeDialogAlert open={openDialog} handleCloseDialog={handleCloseDialog} />
			{/* Search */}
			<Button
				className="flex h-32 border rounded-8 cursor-pointer"
				startIcon={<SearchIcon stroke={isDarkMode() ? '#9F9FCB' : '#3E3E66'} />}
				style={{
					width: matchesXS ? '100%' : 137,
					padding: '8px',
					position: 'relative',
				}}
				onClick={handleClickSearch}
				color="primary"
				variant="outlined"
			>
				<Typography color="text.primary" className="font-medium text-12" style={{lineHeight: '14px'}}>
					Search
				</Typography>
				<Typography color="text.primary_30" className="ml-3 font-medium text-12" style={{lineHeight: '14px'}}>
					(CMD + K)
				</Typography>
			</Button>
			<Divider orientation="vertical" />
			{isAdvanced ? (
				<StyledDialog
					fullWidth={true}
					maxWidth={'sm'}
					open={showSearch}
					onClose={handleClose}
					classes={{
						paper: '!m-0',
					}}
				>
					<DialogTitle className="p-12">
						<StyledButton
							className="flex items-center justify-start w-full sm:h-72 border-b-1"
							startIcon={
								<StyledIcon>
									<GoBackIcon />
								</StyledIcon>
							}
							endIcon={
								isV1User() ? (
									<ComingSoonTooltip disabled={isV1User()} text="Exclusive to the pro plan, but as a veteran user, it's available to you.">
										<StyledIcon>
											<InfoIcon />
										</StyledIcon>
									</ComingSoonTooltip>
								) : null
							}
							onClick={() => setIsAdvanced((prev) => !prev)}
						>
							Back to simple filters
						</StyledButton>
					</DialogTitle>
					<DialogContent>
						<Divider style={{margin: '0px -24px'}} />
						<Box className="flex items-center justify-start flex-1">
							<Box className="flex items-center mr-6">
								<Typography
									color="text.primary"
									variant="body2"
									className="text-24 flex items-center font-medium space-x-4 cursor-pointer !mt-0 hover:underline underline-offset-2"
									onClick={handleSearchTypeClick}
								>
									{searchTypeValue?.label}
									{open ? <ArrowUpIcon size="16" className="ml-4" /> : <ArrowDownIcon size="16" className="ml-4" />}
								</Typography>
								<StyledMenu open={open} anchorEl={anchorEl} onClose={handleSearchTypeClose} anchorOrigin={{vertical: 'bottom', horizontal: 'left'}}>
									{searchTypeRows.map((search_type) => (
										<MenuItem
											className="flex items-center justify-between"
											key={search_type.id}
											onClick={() => {
												handleSearchTypeChange(search_type);
											}}
											sx={{
												color: search_type.disabled ? theme.palette.text.disabled : 'inherit',
												'&:hover': search_type.disabled
													? {
															background: theme.palette.text.primary_10,
													  }
													: {},
											}}
										>
											<span>{search_type.label}</span>
											{search_type.id === searchTypeValue.id && <SmallTickIcon />}
										</MenuItem>
									))}
								</StyledMenu>
								<DisabledDialogAlert open={openDisabledDialog} handleCloseDialog={handleCloseDisabledDialog} />
							</Box>
							<AdvancedInputComponent
								advSearchVal={advSearchVal}
								onChangeAdvSearchVal={onChangeAdvSearchVal}
								handleIncludeClick={handleIncludeClick}
							/>
							<TagButton color="primary" variant="outlined" startIcon={<IncludeIcon />} onClick={() => handleIncludeClick('include')}>
								Include
							</TagButton>
							<TagButton color="primary" variant="outlined" startIcon={<ExcludeIcon />} onClick={() => handleIncludeClick('exclude')}>
								Exclude
							</TagButton>
						</Box>
						<Divider style={{margin: '0px -24px'}} />
						{isShowHint && (
							<Box
								className="flex items-center justify-between px-24 py-4 mt-12"
								sx={{
									backgroundColor: theme.palette.primary.main,
									marginLeft: '-24px',
									marginRight: '-24px',
								}}
							>
								<Box className="flex items-center">
									<InfoIcon size="15" />
									<Typography className="pl-4 text-12">
										Include keywords to display selected values in results, or Exclude to hide them from results
									</Typography>
								</Box>
								<Box onClick={() => setIsShowHint(false)} className="cursor-pointer">
									<CloseIcon />
								</Box>
							</Box>
						)}
						{isEditAdv ? (
							<Box className="mt-12">
								{searchTypeRows
									.filter((row) => advKeywords[row.value]?.length > 0)
									.map((row) => (
										<Box key={row.id}>
											<Typography>{row.label} keywords</Typography>
											<Box className="flex flex-wrap items-center my-4">
												{advKeywords[row.value].map((keywd, index) => (
													<StyledTooltip arrow placement="top" title={keywd[0]} key={index}>
														<TagButton
															color="primary"
															variant="outlined"
															className="my-4 max-w-120"
															startIcon={keywd[1] == 'include' ? <IncludeIcon /> : <ExcludeIcon />}
															endIcon={<CloseIcon />}
															onClick={() => handleRemoveClick(row.value, keywd)}
														>
															<Typography className="text-12">{keywd[0]}</Typography>
														</TagButton>
													</StyledTooltip>
												))}
											</Box>
										</Box>
									))}
							</Box>
						) : (
							<Box className="mt-12">
								<Typography>Advanced search examples</Typography>
								<Box className="flex items-center justify-start flex-1 my-12">
									<Box className="mr-12">
										<StyledSearchIcon />
									</Box>
									<TagButton color="primary" variant="outlined" startIcon={<IncludeIcon />}>
										Discount
									</TagButton>
									<TagButton color="primary" variant="outlined" startIcon={<IncludeIcon />}>
										Free delivery
									</TagButton>
									<TagButton color="primary" variant="outlined" startIcon={<ExcludeIcon />}>
										Special offer
									</TagButton>
								</Box>
								<Box className="flex items-center justify-start flex-1 my-12">
									<Box className="mr-12">
										<StyledSearchIcon />
									</Box>
									<TagButton color="primary" variant="outlined" startIcon={<IncludeIcon />}>
										Service
									</TagButton>
									<TagButton color="primary" variant="outlined" startIcon={<IncludeIcon />}>
										Drop shipping
									</TagButton>
									<TagButton color="primary" variant="outlined" startIcon={<ExcludeIcon />}>
										Course
									</TagButton>
									<TagButton color="primary" variant="outlined" startIcon={<ExcludeIcon />}>
										Fabric
									</TagButton>
								</Box>
								<Box className="flex items-center justify-start flex-1 my-12">
									<StyledSearchIcon />
									<TagButton color="primary" variant="outlined" startIcon={<IncludeIcon />}>
										Subscription
									</TagButton>
									<TagButton color="primary" variant="outlined" startIcon={<IncludeIcon />}>
										Trial version
									</TagButton>
									<TagButton color="primary" variant="outlined" startIcon={<IncludeIcon />}>
										Free
									</TagButton>
									<TagButton color="primary" variant="outlined" startIcon={<IncludeIcon />}>
										Trial version
									</TagButton>
									<TagButton color="primary" variant="outlined" startIcon={<ExcludeIcon />}>
										Demo
									</TagButton>
								</Box>
							</Box>
						)}

						<Divider style={{margin: '0px -24px'}} />
						<Box className="flex items-center justify-between mt-12">
							<Box className="flex items-center justify-center ">
								<Button
									variant="contained"
									className="mr-8"
									sx={btnStyle(isAnyAdded)}
									onClick={() => {
										if (!isAnyAdded) {
											setIsAllAdded(false);
											setIsOnlyAdded(false);
										}
										setIsAnyAdded((prev) => !prev);
									}}
								>
									Search by any added
								</Button>
								<Button
									variant="contained"
									className="mr-8"
									sx={btnStyle(isAllAdded)}
									onClick={() => {
										if (!isAllAdded) {
											setIsAnyAdded(false);
											setIsOnlyAdded(false);
										}
										setIsAllAdded((prev) => !prev);
									}}
								>
									All added
								</Button>
								<Button
									variant="contained"
									className="mr-8"
									sx={btnStyle(isOnlyAdded)}
									onClick={() => {
										if (!isOnlyAdded) {
											setIsAnyAdded(false);
											setIsAllAdded(false);
										}
										setIsOnlyAdded((prev) => !prev);
									}}
								>
									Only added
								</Button>
							</Box>
							<Button
								color="cta"
								variant="contained"
								startIcon={
									!isLimitedAdvancedFilter(subModel) ? (
										<SearchIcon stroke={theme.palette.text.secondary} />
									) : (
										<LockIcon stroke={theme.palette.text.secondary} />
									)
								}
								onClick={() => handleAdvSearchClick(true)}
								sx={{
									'&:hover': {
										backgroundColor: theme.palette.cta.main,
									},
								}}
							>
								Search
							</Button>
						</Box>
					</DialogContent>
				</StyledDialog>
			) : (
				<StyledDialog
					fullWidth={true}
					maxWidth={'sm'}
					open={showSearch}
					onClose={handleClose}
					classes={{
						paper: '!m-0',
					}}
				>
					<DialogTitle className="p-12">
						<StyledButton
							className="flex items-center justify-between w-full sm:h-72 border-b-1"
							onClick={() => {
								if (!isLimitedAdvancedFilter(subModel)) {
									setIsAdvanced((prev) => !prev);
								} else {
									handleOpenDialog();
								}
							}}
						>
							<Box className="flex items-center justify-between space-x-12 md:justify-start md:w-auto min-w-300">
								<TeamIcon />
								<Typography className="text-14" color="#50CD89">
									Go to Advanced search
								</Typography>
							</Box>
							{isLimitedAdvancedFilter(subModel) && (
								<Box className="hidden right-side md:block">
									<StyledIcon>
										<LockIcon stroke={theme.palette.text.primary} />
									</StyledIcon>
								</Box>
							)}
						</StyledButton>
					</DialogTitle>
					<DialogContent>
						<Divider style={{margin: '0px -24px'}} />
						<Box className="relative flex items-center flex-1">
							{!isHintVisible() && hintKey?.toLowerCase().includes(searchVal.toLowerCase()) && (
								<Box
									className="text-20"
									sx={{
										position: 'absolute',
										top: '50%', // Adjust as needed
										left: '0px', // Adjust as needed
										transform: 'translate(0, -50%)',
										color: theme.palette.text.disabled,
									}}
								>
									{matchCase(hintKey, searchVal)}
								</Box>
							)}
							<SimpleInputComponent
								setSearchVal={setSearchVal}
								handleKeyUp={handleKeyUp}
								searchVal={searchVal}
								theme={theme}
								handleSearchClick={handleSearchClick}
								hintKey={hintKey}
							/>
						</Box>
						<Divider style={{margin: '0px -24px'}} />
						{showHint === true ? (
							<Box className="mt-12">
								<Box className="flex space-x-4">
									<Typography className="text-12 font-400">Meta library</Typography>
									<SocialIcon />
								</Box>
								{/* <PrevSearchComponent
                  text={"Ads found"}
                  holdText={adsCount}
                ></PrevSearchComponent>
                <PrevSearchComponent
                  text={"Pages found"}
                  holdText={pagesCount}
                ></PrevSearchComponent> */}
								{keywordsCount.map((obj, index) => (
									<PrevSearchComponent
										key={index}
										// text={Object.keys(obj)[0]}
										text={obj.searchTerm}
										// holdText={obj[Object.keys(obj)[0]]}
										// holdText={obj.searchTerm}
										Icon={<></>}
										searchVal={searchVal}
										handleSearchClick={handleSearchClick}
									></PrevSearchComponent>
								))}
							</Box>
						) : prevSearches.length > 0 ? (
							<Box className="mt-12">
								<Typography>Previous Search</Typography>
								{prevSearches.map((prev, index) => (
									<PrevSearchComponent key={index} text={prev} handleSearchClick={handleSearchClick}></PrevSearchComponent>
								))}
							</Box>
						) : (
							<Box className="mt-12">
								<Typography>Search Example</Typography>
								<PrevSearchComponent text={'Discount on black T-shirt'}></PrevSearchComponent>
								<PrevSearchComponent text={'Coca-Cola'}></PrevSearchComponent>
								<PrevSearchComponent text={'10% off'}></PrevSearchComponent>
							</Box>
						)}
					</DialogContent>
				</StyledDialog>
			)}
		</Box>
	);
}
