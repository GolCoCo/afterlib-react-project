import React, { useEffect, useState } from 'react';
import {useDispatch, useSelector} from 'react-redux';
import { Box, Typography, Popover, styled, Divider, useMediaQuery, useTheme, InputAdornment } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import {
    LanguageFilterIcon,
    ResetIcon,
    ConfirmIcon,
} from 'app/shared-components/svgs';
import {selectAdsFilters, setNewLanguageFilter, setAdvancedFilter, setAdvancedScopeFilter} from '../../../../store/filterSlice';
import FilterSubMenuItem from 'app/shared-components/Filters/FilterSubMenuItem';
import {selectUserProps} from 'app/store/userSlice';
import {selectAdsState, setShowUpgradePlanModal} from '../../../../store/adsSlice';
import {ComingSoonTooltip} from 'app/shared-components/StyledTooltip';
import {isLimitedAdvancedFilter, isV1User} from 'app/utils/index';
import StyledIcon from 'app/shared-components/StyledIcon';
import StyledBackIcon from 'app/shared-components/StyledBackIcon';
import StyledButton from 'app/shared-components/StyledPaddingAdvancedFilterButton';
import StyledBox from 'app/shared-components/StyledPaletteBox';
import btnStyle from 'app/shared-components/PrimaryButtonStyle';
import StyledSearch from 'app/shared-components/StyledSearch';
import {StyledMenuItem} from 'app/shared-components/StyleMenuComponents';
import languagesList from 'app/shared-components/static/languagesList';
import LanguageMenuSubItem from 'app/shared-components/Filters/LanguageMenuSubItem';
import StyledNewBadge from 'app/shared-components/StyledNewBadge';
import StyledCheckBox from 'app/shared-components/StyledCheckbox';

const LanguageMenuItem = ({language, disabled, languages, isAdvanced, advancedLanguages, dispatchScope, updateList}) => {
    const dispatch = useDispatch();

	return (
        <StyledMenuItem
			className={`flex items-center justify-between h-32 ${disabled ? 'opacity-80' : ''} w-[260px] py-6 pl-8`}
			disabled={disabled}
			onClick={() => !isAdvanced && !disabled && dispatch(updateList(language.value))}
		>
			<Box className="flex items-center justify-between w-full space-x-12" color="background.bg_color">
				<span>{language.label}</span>
				{language.newBadge && <StyledNewBadge>New</StyledNewBadge>}
			</Box>
			{isAdvanced ? (
				<Box className={`flex justify-between`}>
					<StyledCheckBox
						checked={advancedLanguages.some((val) => val[0] === language.value && val[1] === 'include')}
						onChange={() => {
							if (!disabled) {
								dispatch(
									setAdvancedFilter({
										name: 'advancedLanguages',
										subname: 'languages',
										value: [language.value, 'include'],
									}),
								);
                                dispatchScope();
							}
						}}
						className="px-9 min-w-40"
					/>

					<StyledCheckBox
						checked={advancedLanguages.some((val) => val[0] === language.value && val[1] === 'exclude')}
						onChange={() => {
							if (!disabled) {
								dispatch(
									setAdvancedFilter({
										name: 'advancedLanguages',
										subname: 'languages',
										value: [language.value, 'exclude'],
									}),
								);
                                dispatchScope();
							}
						}}
						className="px-9 min-w-40"
					/>
				</Box>
			) : (
				<Box className={`flex justify-between`}>
					<StyledCheckBox checked={languages.some((val) => val === language.value)} className="px-0" />
				</Box>
			)}
		</StyledMenuItem>
	);
};

let tempSearch;

export default function Language({ is_advanced = false }) {
    const dispatch = useDispatch();
    const theme = useTheme();
    const [anchorEl, setAnchorEl] = useState(null);
    const open = Boolean(anchorEl);
    const [menuText, setMenuText] = useState("Language");

    const {languages, advancedLanguages} = useSelector(selectAdsFilters);
	const [search, setSearch] = useState('');
	const [filteredList, setFilteredList] = useState([...languagesList]);
	const [isAdvanced, setIsAdvanced] = useState(is_advanced);
	const [isShowHint, setIsShowHint] = useState(true);
	const [isAnySel, setIsAnySel] = useState(advancedLanguages?.filterScope === 'any_added');
	const [isAllSel, setIsAllSel] = useState(advancedLanguages?.filterScope === 'all_added');
	const [isOnlySel, setIsOnlySel] = useState(advancedLanguages?.filterScope === 'only_added');
    const {subModel} = useSelector(selectUserProps);

    const [states, setStates] = useState(languages);

    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
	const style = {
        maxHeight: isMobile ? 'calc(50vh)' : 'calc(100vh - 150px)',
        overflowX: 'hidden',
        overflowY: 'auto',
    };
          
    const handlePopoverOpen = (event) => {
        setStates(languages);
        setAnchorEl(event.currentTarget);
    };

    const handlePopoverClose = () => {
        setAnchorEl(null);
    };

    const handleReset = () => {
        dispatch(setNewLanguageFilter([]));
        handlePopoverClose();
    };

    const handleConfirm = () => {
        dispatch(setNewLanguageFilter(states));
        handlePopoverClose();
    };

    const updateList = (item) => {
        let temp = [...states];
        const index = temp.indexOf(item);
        if (index === -1) {
            temp.push(item);
        } else {
            temp.splice(index, 1);
        }
        setStates(temp);
    };

    const dispatchScope = () => {
		let value = 'any_added';
		if (isAllSel) value = 'all_added';
		if (isOnlySel) value = 'only_added';
		dispatch(
			setAdvancedScopeFilter({
				name: 'advancedLanguages',
				value: value,
			}),
		);
	};

    const handleShowAlert = () => {
		dispatch(setShowUpgradePlanModal(true));
	};

    useEffect(() => {
        if(languages.length > 0) {
            setMenuText(`Language (${languages.length})`);
        } else {
            setMenuText(`Language`);
        }
    }, [languages]);

    useEffect(() => {
		if (tempSearch != search) {
			const filterdList = languagesList.filter((language) =>
				language.label.replace(/\s/g, '').toLocaleUpperCase().includes(search.toLocaleUpperCase()),
			);
			setFilteredList(filterdList);
			tempSearch = search;
		}
	}, [search]);

	return (
        <>
            <Box
                aria-owns={open ? 'mouse-over-popover' : undefined}
                aria-haspopup="true"
                onMouseEnter={handlePopoverOpen}
                onMouseLeave={handlePopoverClose}
            >
                <FilterSubMenuItem IconComponent={LanguageFilterIcon} text={menuText} isPopover={open} />
            </Box>
            <Popover
                id="mouse-over-popover"
                open={open}
                anchorEl={anchorEl}
                anchorOrigin={{
                    vertical: 'top',
                    horizontal: 'right',
                }}
                className='cursor-pointer'
                onClose={handlePopoverClose}
                sx={{
                    '& .MuiPaper-elevation': {
                        position: "relative !important",
                        maxWidth: "unset",
                        marginLeft: "15px"
                    }
                }}
            >
                <Box className="p-4">
                    <Box style={{...style}}>
                        <Box className="p-4">
                            <Box className="mx-8 my-6">
                                <StyledSearch
                                    placeholder="Search country"
                                    disableUnderline
                                    className="w-full"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    onKeyDown={(e) => e.stopPropagation()}
                                    startAdornment={
                                        <InputAdornment position="start">
                                            <SearchIcon sx={{
                                                stroke: '#999999',
                                                width: "16px !important"
                                            }} />
                                        </InputAdornment>
                                    }
                                />
                            </Box>
                            {filteredList.filter(language => language.isHidden != true).map((language, key) => (
                                <LanguageMenuItem language={language} key={key} languages={states} disabled={false} updateList={updateList} />
                            ))}
                        </Box>
                    </Box>
                </Box>
                <Divider />
                <Box className="flex items-center justify-between p-6" sx={{ background: "#F5F5F5" }}>
                    <Box 
                        className="flex items-center space-x-4 p-4" 
                        sx={{
                            '&:hover': {
                                background: "white",
                                borderRadius: "4px",
                                border: "1px solid #BFBFBF"
                            }
                        }}
                        onClick={handleReset}
                    >
                        <ResetIcon stroke='#242424' width='10' height='12' />
                        <Typography className='text-10 font-medium' color="#3D3D3D">
                            Reset
                        </Typography>
                    </Box>
                    <Box 
                        className="flex items-center space-x-4 p-4" 
                        sx={{
                            '&:hover': {
                                background: "white",
                                borderRadius: "4px",
                                border: "1px solid #BFBFBF"
                            }
                        }}
                        onClick={handleConfirm}
                    >
                        <ConfirmIcon stroke='#242424' width='9' height='10' />
                        <Typography className='text-10 font-medium' color="#3D3D3D">
                            ConfirmIcon
                        </Typography>
                    </Box>
                </Box>
            </Popover>
        </>
	);
}