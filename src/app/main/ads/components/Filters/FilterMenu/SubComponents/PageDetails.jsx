import React, { useEffect, useState, useRef } from 'react';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { Box, Typography, Grid, Popover, styled, Divider, List, ListItemButton, ListItemText, Collapse, useTheme } from '@mui/material';
import {
    PageDetailFilterIcon,
    ResetIcon,
    CheckIcon,
    CloseIcon,
    ConfirmIcon,
    UniqueIcon,
	ArrowForwardIcon,
    DuplicationIcon,
    AudienceReachIcon,
    AverageIcon,
    FacebookIconAds,
    InstagramIconAds,
    TimePeriodFilterIcon,
} from 'app/shared-components/svgs';
import FilterSubMenuItem from 'app/shared-components/Filters/FilterSubMenuItem';
import {
    ExpandLess,
    ExpandMore
} from '@mui/icons-material';
import StyledSlider from 'app/shared-components/StyledSlider';
import {
    selectAdsFilters, 
    adsFilterInitialState,
    setSortBy,
    setRangeFilter,
    setPageDateRange,
    setPageDatePeriod
} from '../../../../store/filterSlice';
import {selectAdsState, setShowEuropeFilter} from '../../../../store/adsSlice';
import {setShowEuropeFilter as setShowEuropeFilterPage} from '../../../../../pages-page/store/pagesSlice';
import { StyledMenuItem, StyledScrollBox } from 'app/shared-components/StyleMenuComponents';
import {
	makeKiroText,
	getSliderPercentV,
	getSliderPercentValue,
	getSliderRealValue,
	formatLikes
} from 'app/utils/index';
import StyledDateRangePicker from 'app/shared-components/StyledDateRangePicker';
import {endOfDay, isSameDay, startOfDay, subDays} from 'date-fns';
import {enUS} from 'date-fns/locale';

const ActiveAdsChange = ({handlePopoverClose, setMin, setMax}) => {
    const dispatch = useDispatch();
    const {pageTotalAds} = useSelector(selectAdsFilters);
    const initialState = [adsFilterInitialState.pageTotalAds[0], adsFilterInitialState.pageTotalAds[1]];
    const [selected, setSelected] = useState(null);
    const [openCustom, setOpenCustom] = useState(false);
    const [isRange, setIsRange] = useState(false);
	const [states, setStates] = useState(pageTotalAds);
    const [values, setValues] = useState([]);
    const ranges = [
        { label: '20 - 500', value: [20, 500] },
        { label: '500 - 2K', value: [500, 2000] },
        { label: '2K - 10K', value: [2000, 10000] },
        { label: '10K+', value: [10000, initialState[1]] },
    ];

    const handleSelect = (range) => {
        setSelected(range.label);
        setStates(range.value);
        setIsRange(false);
    };
    
    const handleCustomClick = () => {
        setOpenCustom(!openCustom);
    };

    const handleReset = () => {
        dispatch(setRangeFilter({name: 'pageTotalAds', value: initialState}));
        setOpenCustom(false);
        setMin(initialState[0]);
        setMax(initialState[1]);
        handlePopoverClose();
    };

    const handleConfirm = () => {
        dispatch(setRangeFilter({name: 'pageTotalAds', value: states}));
        setOpenCustom(false);
        setMin(states[0]);
        setMax(states[1]);
        handlePopoverClose();
    };

    const handleSliderChange = (e, value, saveValue = false) => {
		let selectedValue = getSliderPercentValue(
            value, 
            initialState[0], 
            initialState[1], 
            500, 
            10000
        );
		let updateValues = [states[0], states[1]];
		if (values[0] !== value[0]) {
			updateValues = [selectedValue[0], states[1]];
		} else if (values[1] !== value[1]) {
			updateValues = [states[0], selectedValue[1]];
		}
		setStates(updateValues);
        setIsRange(true);
        setSelected(null);
	};

    const showValuesLabel = (value) => {
		let ret = getSliderPercentV(value, initialState[0], initialState[1], 500, 10000);
		return <Box>{makeKiroText(ret, 0) + '' + (ret === initialState[1] ? '+' : '')}</Box>;
	};

    const StyledBox = styled(Box)(({theme}) => ({
        background: "#F5F5F5",
        color: "#242424",
        fontWeight: "500",
        fontSize: "12px",
        '&:hover': {
            background: "#EBEBEB"
        },
        '&.greenbg': {
            background: "#50CD89"
        },
    }));

    useEffect(() => {
		setStates(pageTotalAds);
	}, [pageTotalAds]);
	useEffect(() => {
		setValues(getSliderRealValue(states, initialState[0], initialState[1], 500, 10000));
	}, [states]);

    return (
        <Box className="border mt-[-40px]">
            <Box className="p-10 rounded-8 w-[280px]" width={300} sx={{width : "300px !important"}}>
                <Typography className='text-12 font-medium pb-5' color="#999999">
                    Ads
                </Typography>
                <Grid container spacing={1}>
                    {ranges.map((range) => (
                        <Grid item xs={6} key={range.label}>
                            <StyledBox
                                className={`flex items-center justify-between p-8 rounded-8 ${selected === range.label ? 'greenbg' : ''}`}
                                onClick={() => handleSelect(range)}
                            >
                                {range.label}
                                {selected === range.label && (
                                    <CheckIcon size="16" stroke="#052C17" />
                                )}
                            </StyledBox>
                        </Grid>
                    ))}
                </Grid>
                <Box className='mt-8 rounded-8'
                    sx={{
                        background: "#F5F5F5",
                        color: "#242424",
                        fontWeight: "500",
                        fontSize: "12px",
                        '& .MuiList-root': {
                            padding: "unset"
                        },
                        '& .MuiListItemText-root > span': {
                            color: "#242424 !important",
                            fontWeight: "500 !important",
                            fontSize: "12px !important",
                        },
                        '& .custome-range-item': {
                            padding: "8px !important"
                        },
                        '& .MuiListItemButton-root:hover': {
                            borderRadius: "8px !important"
                        },
                        '& .MuiListItemButton-root > svg': {
                            width: "16px !important"
                        },
                        '& .MuiInput-root': {
                            background: "white",
                        },
                    }}
                >
                    <List className='pt-4'>
                        <ListItemButton
                            className='custome-range-item' 
                            onClick={handleCustomClick}
                            sx={{
                                '&:hover': {
                                    background: "#EBEBEB"
                                },
                                ...(isRange && {
                                    background: '#50CD89',
                                    borderRadius: "8px"
                                }),
                            }}
                        >
                            <ListItemText primary={`Custom range${isRange ? ` (${states[0]}-${states[1]})` : ''}`} />
                            {openCustom ? <ExpandLess /> : <ExpandMore />}
                        </ListItemButton>
                        <Collapse in={openCustom} timeout="auto" unmountOnExit>
                            <List component="div" disablePadding>
                                <ListItemButton>
                                    <StyledSlider
                                        min={initialState[0]}
                                        max={initialState[1]}
                                        inputVal={states}
                                        onChangeInputVal={(val) => {
                                            setStates(val);
                                            setIsRange(true);
                                            setSelected(null);
                                        }}
                                        value={values}
                                        onChange={(e, value) => handleSliderChange(e, value, false)}
                                        onChangeCommitted={(e, value) => handleSliderChange(e, value, true)}
                                        showValuesLabel={showValuesLabel}
                                    />
                                </ListItemButton>
                            </List>
                        </Collapse>
                    </List>
                </Box>
            </Box>
            <Divider className='mt-12' />
            <Box className="flex items-center justify-between p-6 rounded-b-8" sx={{ background: "#F5F5F5" }}>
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
                        Confirm
                    </Typography>
                </Box>
            </Box>
        </Box>
    );
};

const UniqueAds = ({handlePopoverClose, setMin, setMax}) => {
    const dispatch = useDispatch();
    const {pageUniqueAds} = useSelector(selectAdsFilters);
	const initialState = [adsFilterInitialState.pageUniqueAds[0], adsFilterInitialState.pageUniqueAds[1]];
    const [selected, setSelected] = useState(null);
    const [openCustom, setOpenCustom] = useState(false);
    const [isRange, setIsRange] = useState(false);
	const [states, setStates] = useState(pageUniqueAds);
    const [values, setValues] = useState([]);
    const ranges = [
        { label: '20 - 500', value: [20, 500] },
        { label: '500 - 2K', value: [500, 2000] },
        { label: '2K - 10K', value: [2000, 10000] },
        { label: '10K+', value: [10000, initialState[1]] },
    ];

    const handleSelect = (range) => {
        setSelected(range.label);
        setStates(range.value);
        setIsRange(false);
    };
    
    const handleCustomClick = () => {
        setOpenCustom(!openCustom);
    };

    const handleReset = () => {
        dispatch(setRangeFilter({name: 'pageUniqueAds', value: initialState}));
        setOpenCustom(false);
        setMin(initialState[0]);
        setMax(initialState[1]);
        handlePopoverClose();
    };

    const handleConfirm = () => {
        dispatch(setRangeFilter({name: 'pageUniqueAds', value: states}));
        setOpenCustom(false);
        setMin(states[0]);
        setMax(states[1]);
        handlePopoverClose();
    };

    const handleSliderChange = (e, value, saveValue = false) => {
		let selectedValue = getSliderPercentValue(value, initialState[0], initialState[1], 100, 1000);
		let updateValues = [states[0], states[1]];
		if (values[0] !== value[0]) {
			updateValues = [selectedValue[0], states[1]];
		} else if (values[1] !== value[1]) {
			updateValues = [states[0], selectedValue[1]];
		}
		setStates(updateValues);
        setIsRange(true);
        setSelected(null);
	};

    const showValuesLabel = (value) => {
		let ret = getSliderPercentV(value, initialState[0], initialState[1], 100, 1000);
		return <Box>{makeKiroText(ret, 0) + '' + (ret === initialState[1] ? '+' : '')}</Box>;
	};

    const StyledBox = styled(Box)(({theme}) => ({
        background: "#F5F5F5",
        color: "#242424",
        fontWeight: "500",
        fontSize: "12px",
        '&:hover': {
            background: "#EBEBEB"
        },
        '&.greenbg': {
            background: "#50CD89"
        },
    }));

    useEffect(() => {
		setStates(pageUniqueAds);
	}, [pageUniqueAds]);
	useEffect(() => {
		setValues(getSliderRealValue(states, initialState[0], initialState[1], 100, 1000));
	}, [states]);

    return (
        <Box className="border mt-[-75px]">
            <Box className="p-10 rounded-8 w-[280px]" width={300} sx={{width : "300px !important"}}>
                <Typography className='text-12 font-medium pb-5' color="#999999">
                    Unique ads
                </Typography>
                <Grid container spacing={1}>
                    {ranges.map((range) => (
                        <Grid item xs={6} key={range.label}>
                            <StyledBox
                                className={`flex items-center justify-between p-8 rounded-8 ${selected === range.label ? 'greenbg' : ''}`}
                                onClick={() => handleSelect(range)}
                            >
                                {range.label}
                                {selected === range.label && (
                                    <CheckIcon size="16" stroke="#052C17" />
                                )}
                            </StyledBox>
                        </Grid>
                    ))}
                </Grid>
                <Box className='mt-8 rounded-8'
                    sx={{
                        background: "#F5F5F5",
                        color: "#242424",
                        fontWeight: "500",
                        fontSize: "12px",
                        '& .MuiList-root': {
                            padding: "unset"
                        },
                        '& .MuiListItemText-root > span': {
                            color: "#242424 !important",
                            fontWeight: "500 !important",
                            fontSize: "12px !important",
                        },
                        '& .custome-range-item': {
                            padding: "8px !important"
                        },
                        '& .MuiListItemButton-root:hover': {
                            borderRadius: "8px !important"
                        },
                        '& .MuiListItemButton-root > svg': {
                            width: "16px !important"
                        },
                        '& .MuiInput-root': {
                            background: "white",
                        },
                    }}
                >
                    <List className='pt-4'>
                        <ListItemButton
                            className='custome-range-item' 
                            onClick={handleCustomClick}
                            sx={{
                                '&:hover': {
                                    background: "#EBEBEB"
                                },
                                ...(isRange && {
                                    background: '#50CD89',
                                    borderRadius: "8px"
                                }),
                            }}
                        >
                            <ListItemText primary={`Custom range${isRange ? ` (${states[0]}-${states[1]})` : ''}`} />
                            {openCustom ? <ExpandLess /> : <ExpandMore />}
                        </ListItemButton>
                        <Collapse in={openCustom} timeout="auto" unmountOnExit>
                            <List component="div" disablePadding>
                                <ListItemButton>
                                    <StyledSlider
                                        min={initialState[0]}
                                        max={initialState[1]}
                                        inputVal={states}
                                        onChangeInputVal={(val) => {
                                            setStates(val);
                                            setIsRange(true);
                                            setSelected(null);
                                        }}
                                        value={values}
                                        onChange={(e, value) => handleSliderChange(e, value, false)}
                                        onChangeCommitted={(e, value) => handleSliderChange(e, value, true)}
                                        showValuesLabel={showValuesLabel}
                                    />
                                </ListItemButton>
                            </List>
                        </Collapse>
                    </List>
                </Box>
            </Box>
            <Divider className='mt-12' />
            <Box className="flex items-center justify-between p-6 rounded-b-8" sx={{ background: "#F5F5F5" }}>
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
                        Confirm
                    </Typography>
                </Box>
            </Box>
        </Box>
    );
};

const AverageDuplicates = ({handlePopoverClose, setMin, setMax}) => {
    const dispatch = useDispatch();
    const {pageAverageDuplicates} = useSelector(selectAdsFilters);
	const initialState = [adsFilterInitialState.pageAverageDuplicates[0], adsFilterInitialState.pageAverageDuplicates[1]];
    const [selected, setSelected] = useState(null);
    const [openCustom, setOpenCustom] = useState(false);
    const [isRange, setIsRange] = useState(false);
	const [states, setStates] = useState(pageAverageDuplicates);
    const [values, setValues] = useState([]);
    const ranges = [
        { label: '20 - 100', value: [20, 100] },
        { label: '100 - 300', value: [100, 300] },
        { label: '300 - 500', value: [300, 500] },
        { label: '500 - 1000', value: [500, 1000] },
    ];

    const handleSelect = (range) => {
        setSelected(range.label);
        setStates(range.value);
        setIsRange(false);
    };
    
    const handleCustomClick = () => {
        setOpenCustom(!openCustom);
    };

    const handleReset = () => {
        dispatch(setRangeFilter({name: 'pageAverageDuplicates', value: initialState}));
        setOpenCustom(false);
        setMin(initialState[0]);
        setMax(initialState[1]);
        handlePopoverClose();
    };

    const handleConfirm = () => {
        dispatch(setRangeFilter({name: 'pageAverageDuplicates', value: states}));
        setOpenCustom(false);
        setMin(states[0]);
        setMax(states[1]);
        handlePopoverClose();
    };

    const handleSliderChange = (e, value, saveValue = false) => {
		setStates(value);
        setIsRange(true);
        setSelected(null);
	};

    const StyledBox = styled(Box)(({theme}) => ({
        background: "#F5F5F5",
        color: "#242424",
        fontWeight: "500",
        fontSize: "12px",
        '&:hover': {
            background: "#EBEBEB"
        },
        '&.greenbg': {
            background: "#50CD89"
        },
    }));

    useEffect(() => {
		setStates(pageAverageDuplicates);
	}, [pageAverageDuplicates]);

    return (
        <Box className="border mt-[-75px]">
            <Box className="p-10 rounded-8 w-[280px]" width={300} sx={{width : "300px !important"}}>
                <Typography className='text-12 font-medium pb-5' color="#999999">
                    Average duplicates
                </Typography>
                <Grid container spacing={1}>
                    {ranges.map((range) => (
                        <Grid item xs={6} key={range.label}>
                            <StyledBox
                                className={`flex items-center justify-between p-8 rounded-8 ${selected === range.label ? 'greenbg' : ''}`}
                                onClick={() => handleSelect(range)}
                            >
                                {range.label}
                                {selected === range.label && (
                                    <CheckIcon size="16" stroke="#052C17" />
                                )}
                            </StyledBox>
                        </Grid>
                    ))}
                </Grid>
                <Box className='mt-8 rounded-8'
                    sx={{
                        background: "#F5F5F5",
                        color: "#242424",
                        fontWeight: "500",
                        fontSize: "12px",
                        '& .MuiList-root': {
                            padding: "unset"
                        },
                        '& .MuiListItemText-root > span': {
                            color: "#242424 !important",
                            fontWeight: "500 !important",
                            fontSize: "12px !important",
                        },
                        '& .custome-range-item': {
                            padding: "8px !important"
                        },
                        '& .MuiListItemButton-root:hover': {
                            borderRadius: "8px !important"
                        },
                        '& .MuiListItemButton-root > svg': {
                            width: "16px !important"
                        },
                        '& .MuiInput-root': {
                            background: "white",
                        },
                    }}
                >
                    <List className='pt-4'>
                        <ListItemButton
                            className='custome-range-item' 
                            onClick={handleCustomClick}
                            sx={{
                                '&:hover': {
                                    background: "#EBEBEB"
                                },
                                ...(isRange && {
                                    background: '#50CD89',
                                    borderRadius: "8px"
                                }),
                            }}
                        >
                            <ListItemText primary={`Custom range${isRange ? ` (${states[0]}-${states[1]})` : ''}`} />
                            {openCustom ? <ExpandLess /> : <ExpandMore />}
                        </ListItemButton>
                        <Collapse in={openCustom} timeout="auto" unmountOnExit>
                            <List component="div" disablePadding>
                                <ListItemButton>
                                    <StyledSlider
                                        min={initialState[0]}
                                        max={initialState[1]}
                                        inputVal={states}
                                        onChangeInputVal={(val) => {
                                            setStates(val);
                                            setIsRange(true);
                                            setSelected(null);
                                        }}
                                        value={states}
                                        onChange={(e, value) => handleSliderChange(e, value, false)}
                                        onChangeCommitted={(e, value) => handleSliderChange(e, value, true)}
                                    />
                                </ListItemButton>
                            </List>
                        </Collapse>
                    </List>
                </Box>
            </Box>
            <Divider className='mt-12' />
            <Box className="flex items-center justify-between p-6 rounded-b-8" sx={{ background: "#F5F5F5" }}>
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
                        Confirm
                    </Typography>
                </Box>
            </Box>
        </Box>
    );
};

const ReachChange = ({handlePopoverClose, setMin, setMax}) => {
    const theme = useTheme();
    const dispatch = useDispatch();
    const {showEuropeFilter} = useSelector(selectAdsState);
    const {pageAudienceReach} = useSelector(selectAdsFilters);
    const [selected, setSelected] = useState(null);
    const [openCustom, setOpenCustom] = useState(false);
    const [isRange, setIsRange] = useState(false);
	const [states, setStates] = useState(pageAudienceReach);
    const [values, setValues] = useState([]);
    const ranges = [
        { label: '20 - 500', value: [20, 500] },
        { label: '500 - 2K', value: [500, 2000] },
        { label: '2K - 10K', value: [2000, 10000] },
        { label: '10K+', value: [10000, adsFilterInitialState.pageAudienceReach[1]] },
    ];

    const handleSelect = (range) => {
        setSelected(range.label);
        setStates(range.value);
        setIsRange(false);
    };

    const handleCustomClick = () => {
        setOpenCustom(!openCustom);
    };

    const handleReset = () => {
        dispatch(setRangeFilter({name: 'pageAudienceReach', value: adsFilterInitialState.pageAudienceReach}));
        setOpenCustom(false);
        setMin(0);
        setMax(adsFilterInitialState.pageAudienceReach[1]);
        handlePopoverClose();
    };

    const handleConfirm = () => {
        dispatch(setRangeFilter({name: 'pageAudienceReach', value: states}));
        setOpenCustom(false);
        setMin(states[0]);
        setMax(states[1]);
        handlePopoverClose();
    };

    const handleSliderChange = (e, value, saveValue = false) => {
		let selectedValue = getSliderPercentValue(
			value,
			adsFilterInitialState.pageAudienceReach[0],
			adsFilterInitialState.pageAudienceReach[1],
			5000,
			1000000,
		);
		let updateValues = [states[0], states[1]];
		if (values[0] !== value[0]) {
			updateValues = [selectedValue[0], states[1]];
		} else if (values[1] !== value[1]) {
			updateValues = [states[0], selectedValue[1]];
		}
		setStates(updateValues);
        setIsRange(true);
        setSelected(null);
	};

    const showValuesLabel = (value) => {
		let ret = getSliderPercentV(value, adsFilterInitialState.pageAudienceReach[0], adsFilterInitialState.pageAudienceReach[1], 5000, 1000000);
		return <Box>{makeKiroText(ret, 0) + '' + (ret === adsFilterInitialState.pageAudienceReach[1] ? '+' : '')}</Box>;
	};

    const handleCloseFilter = () => {
		dispatch(setShowEuropeFilter(false));
		dispatch(setShowEuropeFilterPage(false));
		if (adsFilters.sortBy === 'audience_reach') {
			dispatch(setSortBy('moved_percentage'));
		}
	};

    const StyledBox = styled(Box)(({theme}) => ({
        background: "#F5F5F5",
        color: "#242424",
        fontWeight: "500",
        fontSize: "12px",
        '&:hover': {
            background: "#EBEBEB"
        },
        '&.greenbg': {
            background: "#50CD89"
        },
    }));

    useEffect(() => {
		setStates(pageAudienceReach);
	}, [pageAudienceReach]);
	useEffect(() => {
		setValues(
			getSliderRealValue(states, adsFilterInitialState.pageAudienceReach[0], adsFilterInitialState.pageAudienceReach[1], 5000, 1000000),
		);
	}, [states]);

    return (
        <Box className="border mt-[-220px]">
            <Box className="p-10 rounded-8 w-[280px]" width={300} sx={{width : "300px !important"}}>
                <Typography className='text-12 font-medium pb-5' color="#999999">
                    Audience reach
                </Typography>
                {showEuropeFilter && (
                    <Box
                        className="flex items-start justify-between w-full px-8 py-6 rounded mt-4"
                        style={{
                            background: "#F2F2F2",
                        }}
                    >
                        <Box className="flex items-start space-x-10 font-medium">
                            <span
                                className="pr-24 font-400 text-12"
                                style={{
                                    wordWrap: 'break-word',
                                    whiteSpace: 'normal',
                                    width: 234,
                                    color: "#3D3D3D"
                                }}
                            >
                                This filter show ads that have any kind of activity in EU countries
                            </span>
                        </Box>
                        <Box className="w-20 h-20 px-6 py-6" style={{marginRight: 2}} onClick={handleCloseFilter}>
                            <CloseIcon stroke="#999999" />
                        </Box>
                    </Box>
                )}
                <Grid container spacing={1} className='mt-4'>
                    {ranges.map((range) => (
                        <Grid item xs={6} key={range.label}>
                            <StyledBox
                                className={`flex items-center justify-between p-8 rounded-8 ${selected === range.label ? 'greenbg' : ''}`}
                                onClick={() => handleSelect(range)}
                            >
                                {range.label}
                                {selected === range.label && (
                                    <CheckIcon size="16" stroke="#052C17" />
                                )}
                            </StyledBox>
                        </Grid>
                    ))}
                </Grid>
                <Box className='mt-8 rounded-8'
                    sx={{
                        background: "#F5F5F5",
                        color: "#242424",
                        fontWeight: "500",
                        fontSize: "12px",
                        '& .MuiList-root': {
                            padding: "unset"
                        },
                        '& .MuiListItemText-root > span': {
                            color: "#242424 !important",
                            fontWeight: "500 !important",
                            fontSize: "12px !important",
                        },
                        '& .custome-range-item': {
                            padding: "8px !important"
                        },
                        '& .MuiListItemButton-root:hover': {
                            borderRadius: "8px !important"
                        },
                        '& .MuiListItemButton-root > svg': {
                            width: "16px !important"
                        },
                        '& .MuiInput-root': {
                            background: "white",
                        },
                    }}
                >
                    <List className='pt-4'>
                        <ListItemButton
                            className='custome-range-item' 
                            onClick={handleCustomClick}
                            sx={{
                                '&:hover': {
                                    background: "#EBEBEB"
                                },
                                ...(isRange && {
                                    background: '#50CD89',
                                    borderRadius: "8px"
                                }),
                            }}
                        >
                            <ListItemText primary={`Custom range${isRange ? ` (${states[0]}-${states[1]})` : ''}`} />
                            {openCustom ? <ExpandLess /> : <ExpandMore />}
                        </ListItemButton>
                        <Collapse in={openCustom} timeout="auto" unmountOnExit>
                            <List component="div" disablePadding>
                                <ListItemButton>
                                    <StyledSlider
                                        min={adsFilterInitialState.pageAudienceReach[0]}
                                        max={adsFilterInitialState.pageAudienceReach[1]}
                                        inputVal={states}
                                        onChangeInputVal={(val) => {
                                            setStates(val);
                                            setIsRange(true);
                                            setSelected(null);
                                        }}
                                        value={values}
                                        onChange={(e, value) => handleSliderChange(e, value, false)}
                                        onChangeCommitted={(e, value) => handleSliderChange(e, value, true)}
                                        showValuesLabel={showValuesLabel}
                                    />
                                </ListItemButton>
                            </List>
                        </Collapse>
                    </List>
                </Box>
            </Box>
            <Divider className='mt-12' />
            <Box className="flex items-center justify-between p-6 rounded-b-8" sx={{ background: "#F5F5F5" }}>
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
                        Confirm
                    </Typography>
                </Box>
            </Box>
        </Box>
    );
};

const FacebookFollowers = ({handlePopoverClose, setMin, setMax}) => {
    const dispatch = useDispatch();
    const {pageLikes} = useSelector(selectAdsFilters);
	const initialState = [adsFilterInitialState.pageLikes[0], adsFilterInitialState.pageLikes[1]];
    const [selected, setSelected] = useState(null);
    const [openCustom, setOpenCustom] = useState(false);
    const [isRange, setIsRange] = useState(false);
	const [states, setStates] = useState(pageLikes);
    const [values, setValues] = useState([]);
    const ranges = [
        { label: '20 - 500', value: [20, 500] },
        { label: '500 - 2K', value: [500, 2000] },
        { label: '2K - 10K', value: [2000, 10000] },
        { label: '10K+', value: [10000, initialState[1]] },
    ];

    const handleSelect = (range) => {
        setSelected(range.label);
        setStates(range.value);
        setIsRange(false);
    };
    
    const handleCustomClick = () => {
        setOpenCustom(!openCustom);
    };

    const handleReset = () => {
        dispatch(setRangeFilter({name: 'pageLikes', value: initialState}));
        setOpenCustom(false);
        setMin(initialState[0]);
        setMax(initialState[1]);
        handlePopoverClose();
    };

    const handleConfirm = () => {
        dispatch(setRangeFilter({name: 'pageLikes', value: states}));
        setOpenCustom(false);
        setMin(states[0]);
        setMax(states[1]);
        handlePopoverClose();
    };

    const transformSliderValue = (value) => {
		return `${formatLikes(value)}`;
	};

    const handleSliderChange = (e, value, saveValue = false) => {
		let selectedValue = getSliderPercentValue(value, initialState.pageLikes[0], initialState.pageLikes[1], 5000, 1000000);
		let updateValues = [states[0], states[1]];
		if (values[0] !== value[0]) {
			updateValues = [selectedValue[0], states[1]];
		} else if (values[1] !== value[1]) {
			updateValues = [states[0], selectedValue[1]];
		}
		setStates(updateValues);
        setIsRange(true);
        setSelected(null);
	};

    const showValuesLabel = (value) => {
		let ret = getSliderPercentV(value, initialState.pageLikes[0], initialState.pageLikes[1], 5000, 1000000);
		return <Box>{makeKiroText(ret, 0) + '' + (ret === initialState.pageLikes[1] ? '+' : '')}</Box>;
	};

    const StyledBox = styled(Box)(({theme}) => ({
        background: "#F5F5F5",
        color: "#242424",
        fontWeight: "500",
        fontSize: "12px",
        '&:hover': {
            background: "#EBEBEB"
        },
        '&.greenbg': {
            background: "#50CD89"
        },
    }));

    useEffect(() => {
		setStates(pageLikes);
	}, [pageLikes]);
	useEffect(() => {
		setValues(getSliderRealValue(states, initialState[0], initialState[1], 5000, 1000000));
	}, [states]);

    return (
        <Box className="border mt-[-185px]">
            <Box className="p-10 rounded-8 w-[280px]" width={300} sx={{width : "300px !important"}}>
                <Typography className='text-12 font-medium pb-5' color="#999999">
                    Facebook followers
                </Typography>
                <Grid container spacing={1}>
                    {ranges.map((range) => (
                        <Grid item xs={6} key={range.label}>
                            <StyledBox
                                className={`flex items-center justify-between p-8 rounded-8 ${selected === range.label ? 'greenbg' : ''}`}
                                onClick={() => handleSelect(range)}
                            >
                                {range.label}
                                {selected === range.label && (
                                    <CheckIcon size="16" stroke="#052C17" />
                                )}
                            </StyledBox>
                        </Grid>
                    ))}
                </Grid>
                <Box className='mt-8 rounded-8'
                    sx={{
                        background: "#F5F5F5",
                        color: "#242424",
                        fontWeight: "500",
                        fontSize: "12px",
                        '& .MuiList-root': {
                            padding: "unset"
                        },
                        '& .MuiListItemText-root > span': {
                            color: "#242424 !important",
                            fontWeight: "500 !important",
                            fontSize: "12px !important",
                        },
                        '& .custome-range-item': {
                            padding: "8px !important"
                        },
                        '& .MuiListItemButton-root:hover': {
                            borderRadius: "8px !important"
                        },
                        '& .MuiListItemButton-root > svg': {
                            width: "16px !important"
                        },
                        '& .MuiInput-root': {
                            background: "white",
                        },
                    }}
                >
                    <List className='pt-4'>
                        <ListItemButton
                            className='custome-range-item' 
                            onClick={handleCustomClick}
                            sx={{
                                '&:hover': {
                                    background: "#EBEBEB"
                                },
                                ...(isRange && {
                                    background: '#50CD89',
                                    borderRadius: "8px"
                                }),
                            }}
                        >
                            <ListItemText primary={`Custom range${isRange ? ` (${states[0]}-${states[1]})` : ''}`} />
                            {openCustom ? <ExpandLess /> : <ExpandMore />}
                        </ListItemButton>
                        <Collapse in={openCustom} timeout="auto" unmountOnExit>
                            <List component="div" disablePadding>
                                <ListItemButton>
                                    <StyledSlider
                                        min={initialState[0]}
                                        max={initialState[1]}
                                        inputVal={states}
                                        onChangeInputVal={(val) => {
                                            setStates(val);
                                            setIsRange(true);
                                            setSelected(null);
                                        }}
                                        value={values}
                                        onChange={(e, value) => handleSliderChange(e, value, false)}
                                        getAriaValueText={transformSliderValue}
                                        onChangeCommitted={(e, value) => handleSliderChange(e, value, true)}
                                        showValuesLabel={showValuesLabel}
                                    />
                                </ListItemButton>
                            </List>
                        </Collapse>
                    </List>
                </Box>
            </Box>
            <Divider className='mt-12' />
            <Box className="flex items-center justify-between p-6 rounded-b-8" sx={{ background: "#F5F5F5" }}>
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
                        Confirm
                    </Typography>
                </Box>
            </Box>
        </Box>
    );
};

const InstagramFollowers = ({handlePopoverClose, setMin, setMax}) => {
    const dispatch = useDispatch();
    const {pageIGLikes} = useSelector(selectAdsFilters);
	const initialState = [adsFilterInitialState.pageIGLikes[0], adsFilterInitialState.pageIGLikes[1]];
    const [selected, setSelected] = useState(null);
    const [openCustom, setOpenCustom] = useState(false);
    const [isRange, setIsRange] = useState(false);
	const [states, setStates] = useState(pageIGLikes);
    const [values, setValues] = useState([]);
    const ranges = [
        { label: '20 - 500', value: [20, 500] },
        { label: '500 - 2K', value: [500, 2000] },
        { label: '2K - 10K', value: [2000, 10000] },
        { label: '10K+', value: [10000, initialState[1]] },
    ];

    const handleSelect = (range) => {
        setSelected(range.label);
        setStates(range.value);
        setIsRange(false);
    };
    
    const handleCustomClick = () => {
        setOpenCustom(!openCustom);
    };

    const handleReset = () => {
        dispatch(setRangeFilter({name: 'pageIGLikes', value: initialState}));
        setOpenCustom(false);
        setMin(initialState[0]);
        setMax(initialState[1]);
        handlePopoverClose();
    };

    const handleConfirm = () => {
        dispatch(setRangeFilter({name: 'pageIGLikes', value: states}));
        setOpenCustom(false);
        setMin(states[0]);
        setMax(states[1]);
        handlePopoverClose();
    };

    const handleSliderChange = (e, value, saveValue = false) => {
		let selectedValue = getSliderPercentValue(
			value,
			initialState[0],
			initialState[1],
			5000,
			1000000,
		);
		let updateValues = [states[0], states[1]];
		if (values[0] !== value[0]) {
			updateValues = [selectedValue[0], states[1]];
		} else if (values[1] !== value[1]) {
			updateValues = [states[0], selectedValue[1]];
		}
		setStates(updateValues);
        setIsRange(true);
        setSelected(null);
	};

    const showValuesLabel = (value) => {
		let ret = getSliderPercentV(value, initialState[0], initialState[1], 5000, 1000000);
		return <Box>{makeKiroText(ret, 0) + '' + (ret === initialState[1] ? '+' : '')}</Box>;
	};

    const StyledBox = styled(Box)(({theme}) => ({
        background: "#F5F5F5",
        color: "#242424",
        fontWeight: "500",
        fontSize: "12px",
        '&:hover': {
            background: "#EBEBEB"
        },
        '&.greenbg': {
            background: "#50CD89"
        },
    }));

    useEffect(() => {
		setStates(pageIGLikes);
	}, [pageIGLikes]);
	useEffect(() => {
		setValues(getSliderRealValue(states, initialState[0], initialState[1], 5000, 1000000));
	}, [states]);

    return (
        <Box className="border mt-[-185px]">
            <Box className="p-10 rounded-8 w-[280px]" width={300} sx={{width : "300px !important"}}>
                <Typography className='text-12 font-medium pb-5' color="#999999">
                    Facebook followers
                </Typography>
                <Grid container spacing={1}>
                    {ranges.map((range) => (
                        <Grid item xs={6} key={range.label}>
                            <StyledBox
                                className={`flex items-center justify-between p-8 rounded-8 ${selected === range.label ? 'greenbg' : ''}`}
                                onClick={() => handleSelect(range)}
                            >
                                {range.label}
                                {selected === range.label && (
                                    <CheckIcon size="16" stroke="#052C17" />
                                )}
                            </StyledBox>
                        </Grid>
                    ))}
                </Grid>
                <Box className='mt-8 rounded-8'
                    sx={{
                        background: "#F5F5F5",
                        color: "#242424",
                        fontWeight: "500",
                        fontSize: "12px",
                        '& .MuiList-root': {
                            padding: "unset"
                        },
                        '& .MuiListItemText-root > span': {
                            color: "#242424 !important",
                            fontWeight: "500 !important",
                            fontSize: "12px !important",
                        },
                        '& .custome-range-item': {
                            padding: "8px !important"
                        },
                        '& .MuiListItemButton-root:hover': {
                            borderRadius: "8px !important"
                        },
                        '& .MuiListItemButton-root > svg': {
                            width: "16px !important"
                        },
                        '& .MuiInput-root': {
                            background: "white",
                        },
                    }}
                >
                    <List className='pt-4'>
                        <ListItemButton
                            className='custome-range-item' 
                            onClick={handleCustomClick}
                            sx={{
                                '&:hover': {
                                    background: "#EBEBEB"
                                },
                                ...(isRange && {
                                    background: '#50CD89',
                                    borderRadius: "8px"
                                }),
                            }}
                        >
                            <ListItemText primary={`Custom range${isRange ? ` (${states[0]}-${states[1]})` : ''}`} />
                            {openCustom ? <ExpandLess /> : <ExpandMore />}
                        </ListItemButton>
                        <Collapse in={openCustom} timeout="auto" unmountOnExit>
                            <List component="div" disablePadding>
                                <ListItemButton>
                                    <StyledSlider
                                        value={values}
                                        min={initialState[0]}
                                        max={initialState[1]}
                                        inputVal={states}
                                        onChangeInputVal={(val) => {
                                            setStates(val);
                                            setIsRange(true);
                                            setSelected(null);
                                        }}
                                        onChange={(e, value) => handleSliderChange(e, value, false)}
                                        onChangeCommitted={(e, value) => handleSliderChange(e, value, true)}
                                        showValuesLabel={showValuesLabel}
                                    />
                                </ListItemButton>
                            </List>
                        </Collapse>
                    </List>
                </Box>
            </Box>
            <Divider className='mt-12' />
            <Box className="flex items-center justify-between p-6 rounded-b-8" sx={{ background: "#F5F5F5" }}>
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
                        Confirm
                    </Typography>
                </Box>
            </Box>
        </Box>
    );
};

const PageCreationDate = ({handlePopoverClose, setMenuText, onChange}) => {
    const dispatch = useDispatch();
    const {pageDateRange} = useSelector(selectAdsFilters);
    const [dateRange, setDateRange] = useState(pageDateRange);
    const [isStartDate, setIsStartDate] = useState(true);
    const {isAdsLoading} = useSelector(selectAdsState);

    const yesterday = new Date();
	yesterday.setDate(yesterday.getDate() - 1);
	const oldDay = new Date();
	oldDay.setFullYear(yesterday.getFullYear() - 100);

	const [dtStart, setDtStart] = useState(dateRange.length < 1 || dateRange[0] == null ? yesterday : new Date(dateRange[0]));
	const [dtEnd, setDtEnd] = useState(dateRange.length < 1 || dateRange[1] == null ? yesterday : new Date(dateRange[1]));

	let customRanges = [];
	customRanges.push({
		label: 'Last 30 days',
		range: () => ({
			startDate: startOfDay(subDays(new Date(), 30)),
			endDate: startOfDay(subDays(new Date(), 1)),
			period: 30,
		}),
		isSelected(range) {
			const definedRange = this.range();
			return isSameDay(range.startDate, definedRange.startDate) && isSameDay(range.endDate, definedRange.endDate);
		},
	});
	customRanges.push({
		label: 'Last 90 days',
		range: () => ({
			startDate: startOfDay(subDays(new Date(), 90)),
			endDate: startOfDay(subDays(new Date(), 1)),
			period: 90,
		}),
		isSelected(range) {
			const definedRange = this.range();
			return isSameDay(range.startDate, definedRange.startDate) && isSameDay(range.endDate, definedRange.endDate);
		},
	});
	customRanges.push({
		label: 'Last 180 days',
		range: () => ({
			startDate: startOfDay(subDays(new Date(), 180)),
			endDate: startOfDay(subDays(new Date(), 1)),
			period: 180,
		}),
		isSelected(range) {
			const definedRange = this.range();
			return isSameDay(range.startDate, definedRange.startDate) && isSameDay(range.endDate, definedRange.endDate);
		},
	});
	customRanges.push({
		label: 'All time',
		range: () => ({
			startDate: new Date(2022, 0, 1),
			endDate: endOfDay(subDays(new Date(), 1), {weekStartsOn: 1}),
			period: 0,
		}),
		isSelected(range) {
			const definedRange = this.range();
			return isSameDay(range.startDate, definedRange.startDate) && isSameDay(range.endDate, definedRange.endDate);
		},
	});

    const handleOnChange = (ranges) => {
		if (isAdsLoading) return;

		const {selection} = ranges;
		if (selection.period > 0) {
			setIsStartDate(true);
			selection.startDate.setHours(0);
			selection.startDate.setMinutes(0);
			selection.startDate.setSeconds(0);

			selection.endDate.setHours(23);
			selection.endDate.setMinutes(59);
			selection.endDate.setSeconds(59);
			setDtStart(selection.startDate);
			setDtEnd(selection.endDate);
			return;
		}
		var curDay = new Date();
		if (selection.startDate >= curDay) return;
		if (selection.endDate >= curDay) return;

		if (selection.startDate == null && selection.endDate == null) {
			if (!onChange) setDateRange([]);
			else onChange([]);

			setDtStart(subDays(new Date(), 1));
			setDtEnd(subDays(new Date(), 1));
		} else if (selection.startDate.getTime() !== selection.endDate.getTime() || !isStartDate) {
			selection.startDate.setHours(0);
			selection.startDate.setMinutes(0);
			selection.startDate.setSeconds(0);

			selection.endDate.setHours(23);
			selection.endDate.setMinutes(59);
			selection.endDate.setSeconds(59);
			if (!onChange) {

            }
			else onChange([selection.startDate, selection.endDate]);

			setDtStart(selection.startDate);
			setDtEnd(selection.endDate);
		} else {
			setDtStart(selection.startDate);
			setDtEnd(selection.endDate);
		}
		setIsStartDate((prev) => !prev);
	};

	enUS.localize.month = (monthNumber, opt) => {
		const date = new Date();
		date.setMonth(monthNumber);

		return date.toLocaleString('en-US', {
			month: 'long',
		});
	};
	enUS.localize.day = (dayNumber, opt) => {
		const dayString = 'SMTWTFS';
		return dayString.substring(dayNumber, dayNumber + 1);
	};
	enUS.options.weekStartsOn = 0;

    const handleReset = () => {
        dispatch(setPageDateRange([]));
        setMenuText("Page Creation date");
        handlePopoverClose();
    };

    function formatDate(date) {
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-indexed
        const year = String(date.getFullYear()).slice(-2); // Get last two digits of the year
        
        return `${day}.${month}.${year}`;
    }

    const handleConfirm = () => {
        dispatch(setPageDateRange([dtStart, dtEnd]));
        if(dtStart === null && dtEnd === null) {
            setMenuText(`Page Creation date`);
        } else {
            setMenuText(`Page Creation date (${(formatDate(dtStart))}-${formatDate(dtEnd)})`);
        }
        handlePopoverClose();
    };

    return (
        <Box className="mt-[-320px]" sx={{ '& .rdrStaticRanges': { borderTopLeftRadius: "10px", borderTopRightRadius: "10px" }}}>
            <StyledDateRangePicker
                onChange={handleOnChange}
                showSelectionPreview={true}
                ranges={[
                    {
                        startDate: dtStart,
                        endDate: dtEnd,
                        key: 'selection',
                    },
                ]}
                staticRanges={customRanges}
                months={2}
                direction="horizontal"
                locale={enUS}
                shownDate={null}
                maxDate={isAdsLoading ? oldDay : yesterday}
                resetElPos={5}
            />
            <Divider className='mt-12' />
            <Box className="flex items-center justify-between p-6 rounded-b-12" sx={{ background: "#F5F5F5" }}>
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
                        Confirm
                    </Typography>
                </Box>
            </Box>
        </Box>
    );
};
export default function PageDetails() {
    const [anchorEl, setAnchorEl] = useState(null);
    const open = Boolean(anchorEl);
    const [menuText, setMenuText] = useState("Page details");

    const [adsText, setAdsText] = useState("Ads");
    const [adsMin, setAdsMin] = useState(0);
    const [adsMax, setAdsMax] = useState(100000);
    const [adsStyle, setAdsStyle] = useState('left-[-16px] sm:left-[300px]');
	const adsFilterRef = useRef(null);

    const [uniqueAdsText, setUniqueAdsText] = useState("Unique ads");
    const [uniqueAdsMin, setUniqueAdsMin] = useState(0);
    const [uniqueAdsMax, setUniqueAdsMax] = useState(10000);
    const [uniqueAdsStyle, setUniqueAdsStyle] = useState('left-[-16px] sm:left-[300px]');
	const uniqueAdsFilterRef = useRef(null);

    const [averageDuplicatesText, setAverageDuplicatesText] = useState("Average Duplicates");
    const [averageDuplicatesMin, setAverageDuplicatesMin] = useState(0);
    const [averageDuplicatesMax, setAverageDuplicatesMax] = useState(1000);
    const [averageDuplicatesStyle, setAverageDuplicatesStyle] = useState('left-[-16px] sm:left-[300px]');
	const averageDuplicatesFilterRef = useRef(null);

    const [reachText, setReachText] = useState("Audience reach");
    const [reachMin, setReachMin] = useState(0);
    const [reachMax, setReachMax] = useState(200000000);
    const [reachStyle, setReachStyle] = useState('left-[-16px] sm:left-[296px]');
	const reachFilterRef = useRef(null);

    const [facebookText, setFacebookText] = useState("Facebook followers");
    const [facebookMin, setFacebookMin] = useState(0);
    const [facebookMax, setFacebookMax] = useState(120000000);
    const [facebookStyle, setFacebookStyle] = useState('left-[-16px] sm:left-[296px]');
	const facebookFilterRef = useRef(null);

    const [instagramText, setInstagramText] = useState("Instagram followers");
    const [instagramMin, setInstagramMin] = useState(0);
    const [instagramMax, setInstagramMax] = useState(54000000);
    const [instagramStyle, setInstagramStyle] = useState('left-[-16px] sm:left-[296px]');
	const instagramFilterRef = useRef(null);

    const [pageCreationDateText, setPageCreationDateText] = useState("Page Creation date");
    const [pageCreationDateStyle, setPageCreationDateStyle] = useState('left-[-16px] sm:left-[296px]');
	const pageCreationDateFilterRef = useRef(null);

    const [filterType, setFilterType] = useState("");

    const handlePopoverOpen = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handlePopoverClose = () => {
        setAnchorEl(null);
    };
    
    const handleAdsHover = (e) => {
        setFilterType("ads");
		const adsFilterRect = adsFilterRef.current.getBoundingClientRect();
		const windowWidth = window.innerWidth;
        
		if (windowWidth - adsFilterRect.right < 300) {
			setAdsStyle('right-[-16px] sm:right-[300px] opacity-1');
		} else {
			setAdsStyle('left-[-16px] sm:left-[300px] opacity-1');
		}
	};

    const handleUniqueAdsHover = (e) => {
        setFilterType("uniqueAds");
		const uniqueAdsFilterRect = uniqueAdsFilterRef.current.getBoundingClientRect();
		const windowWidth = window.innerWidth;
        
		if (windowWidth - uniqueAdsFilterRect.right < 300) {
			setUniqueAdsStyle('right-[-16px] sm:right-[300px] opacity-1');
		} else {
			setUniqueAdsStyle('left-[-16px] sm:left-[300px] opacity-1');
		}
	};

    const handleAverageDuplicatesHover = (e) => {
        setFilterType("averageDuplicates");
		const averageDuplicatesFilterRect = averageDuplicatesFilterRef.current.getBoundingClientRect();
		const windowWidth = window.innerWidth;
        
		if (windowWidth - averageDuplicatesFilterRect.right < 300) {
			setAverageDuplicatesStyle('right-[-16px] sm:right-[300px] opacity-1');
		} else {
			setAverageDuplicatesStyle('left-[-16px] sm:left-[300px] opacity-1');
		}
	};

    const handleReachHover = () => {
        setFilterType("reach");
		const reachFilterRect = reachFilterRef.current.getBoundingClientRect();
		const windowWidth = window.innerWidth;
        
		if (windowWidth - reachFilterRect.right < 300) {
			setReachStyle('right-[-16px] sm:right-[296px] opacity-1');
		} else {
			setReachStyle('left-[-16px] sm:left-[296px] opacity-1');
		}
	};

    const handleFacebookHover = () => {
        setFilterType("facebook");
		const facebookFilterRect = facebookFilterRef.current.getBoundingClientRect();
		const windowWidth = window.innerWidth;
        
		if (windowWidth - facebookFilterRect.right < 300) {
			setFacebookStyle('right-[-16px] sm:right-[296px] opacity-1');
		} else {
			setFacebookStyle('left-[-16px] sm:left-[296px] opacity-1');
		}
	};

    const handleInstagramHover = () => {
        setFilterType("instagram");
		const instagramFilterRect = instagramFilterRef.current.getBoundingClientRect();
		const windowWidth = window.innerWidth;
        
		if (windowWidth - instagramFilterRect.right < 300) {
			setInstagramStyle('right-[-16px] sm:right-[296px] opacity-1');
		} else {
			setInstagramStyle('left-[-16px] sm:left-[296px] opacity-1');
		}
	};

    const handlePageCreationDateHover = () => {
        setFilterType("pageCreationDate");
		const pageCreationDateFilterRect = pageCreationDateFilterRef.current.getBoundingClientRect();
		const windowWidth = window.innerWidth;
        
		if (windowWidth - pageCreationDateFilterRect.right < 300) {
			setPageCreationDateStyle('right-[-16px] sm:right-[296px] opacity-1');
		} else {
			setPageCreationDateStyle('left-[-16px] sm:left-[296px] opacity-1');
		}
	};

    useEffect(() => {
        if(adsMin === 0 && adsMax === 100000) {
            setAdsText("Ads");
        } else {
            setAdsText(`Ads (${makeKiroText(adsMin, 0)}-${makeKiroText(adsMax, 0)})`);
        }
    }, [adsMin, adsMax]);
    useEffect(() => {
        if(uniqueAdsMin === 0 && uniqueAdsMax === 10000) {
            setUniqueAdsText("Unique ads");
        } else {
            setUniqueAdsText(`Unique ads (${makeKiroText(uniqueAdsMin, 0)}-${makeKiroText(uniqueAdsMax, 0)})`);
        }
    }, [uniqueAdsMin, uniqueAdsMax]);
    useEffect(() => {
        if(averageDuplicatesMin === 0 && averageDuplicatesMax === 1000) {
            setAverageDuplicatesText("Average Duplicates");
        } else {
            setAverageDuplicatesText(`Average Duplicates (${makeKiroText(averageDuplicatesMin, 0)}-${makeKiroText(averageDuplicatesMax, 0)})`);
        }
    }, [averageDuplicatesMin, averageDuplicatesMax]);
    useEffect(() => {
        if(reachMin === 0 && reachMax === 200000000) {
            setReachText("Audience reach");
        } else {
            setReachText(`Audience reach (${makeKiroText(reachMin, 0)}-${makeKiroText(reachMax, 0)})`);
        }
    }, [reachMin, reachMax]);
    useEffect(() => {
        if(facebookMin === 0 && facebookMax === 120000000) {
            setFacebookText("Facebook followers");
        } else {
            setFacebookText(`Facebook followers (${makeKiroText(facebookMin, 0)}-${makeKiroText(facebookMax, 0)})`);
        }
    }, [facebookMin, facebookMax]);
    useEffect(() => {
        if(instagramMin === 0 && instagramMax === 54000000) {
            setInstagramText("Instagram followers");
        } else {
            setInstagramText(`Instagram followers (${makeKiroText(instagramMin, 0)}-${makeKiroText(instagramMax, 0)})`);
        }
    }, [instagramMin, instagramMax]);

    useEffect(() => {
        let count = 0;

        if(adsText !== "Ads") {
            count++;
        }
        if(uniqueAdsText !== "Unique ads") {
            count++;
        }
        if(averageDuplicatesText !== "Average Duplicates") {
            count++;
        }
        if(reachText !== "Audience reach") {
            count++;
        }
        if(facebookText !== "Facebook followers") {
            count++;
        }
        if(instagramText !== "Instagram followers") {
            count++;
        }
        if(pageCreationDateText !== "Page Creation date") {
            count++;
        }

        if(count > 0) {
            setMenuText(`Page details (${count})`);
        } else {
            setMenuText("Page details");
        }
    }, [adsText, uniqueAdsText, averageDuplicatesText, reachText, facebookText, instagramText, pageCreationDateText]);

    return (
        <>
            <Box
                aria-owns={open ? 'percentage-over-popover' : undefined}
                aria-haspopup="true"
                onMouseEnter={handlePopoverOpen}
                onMouseLeave={handlePopoverClose}
            >
                <FilterSubMenuItem IconComponent={PageDetailFilterIcon} text={menuText} isPopover={open} />
            </Box>
            <Popover
                id="percentage-over-popover"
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
                        marginLeft: "15px",
                        background: "unset !important",
                        boxShadow: "unset !important"
                    }
                }}
            >
                <Box className="w-[900px] h-[400px] overflow-y-hidden">
                    <Box className="rounded-8 p-4 border w-[300px] mt-[130px]" bgcolor="white">
                        <Box className="group" ref={adsFilterRef}>
                            <StyledMenuItem
                                className="flex items-center justify-between"
                                id="ads-menu"
                                aria-haspopup="true"
                                onMouseEnter={(e) => handleAdsHover(e)}
                                sx={{
                                    padding: "unset !important"
                                }}
                            >
                                <Box 
                                    className="flex items-center justify-between w-full cursor-pointer p-8 rounded-4"
                                    sx={{
                                        '&:hover': {
                                            background: "#F2F2F2",
                                            '& path': {
                                                stroke: "#242424"
                                            }
                                        },
                                    }}
                                >
                                    <Box className="flex items-center space-x-6">
                                        <DuplicationIcon size="16" stroke="#242424" />
                                        <Typography className='font-medium text-14' color="background.bg_color">{adsText}</Typography>
                                    </Box>
                                    <Box>
                                        <ArrowForwardIcon stroke='#999999' />
                                    </Box>
                                </Box>
                                <StyledScrollBox
                                    className={`${adsStyle} top-[32px] sm:top-[-12px] pt-[4px] mt-[3px] group-hover:w-max scale-95 group-hover:scale-100 opacity-0 group-hover:opacity-100 transition-all overflow-hidden group-hover:overflow-visible w-auto`}
                                    sx={filterType === "ads" && {
                                        position: "absolute",
                                        zIndex: "9999"
                                    }}
                                >
                                    <ActiveAdsChange
                                        handlePopoverClose={handlePopoverClose}
                                        setMin={setAdsMin}
                                        setMax={setAdsMax}
                                    />
                                </StyledScrollBox>
                            </StyledMenuItem>
                        </Box>
                        
                        <Box className="group" ref={uniqueAdsFilterRef}>
                            <StyledMenuItem
                                className="flex items-center justify-between"
                                id="unique-ads-menu"
                                aria-haspopup="true"
                                onMouseEnter={(e) => handleUniqueAdsHover(e)}
                                sx={{
                                    padding: "unset !important"
                                }}
                            >
                                <Box 
                                    className="flex items-center justify-between w-full cursor-pointer p-8 rounded-4"
                                    sx={{
                                        '&:hover': {
                                            background: "#F2F2F2",
                                            '& path': {
                                                stroke: "#242424"
                                            }
                                        },
                                    }}
                                >
                                    <Box className="flex items-center space-x-6">
                                        <UniqueIcon size="16" stroke="#242424" />
                                        <Typography className='font-medium text-14' color="background.bg_color">{uniqueAdsText}</Typography>
                                    </Box>
                                    <Box>
                                        <ArrowForwardIcon stroke='#999999' />
                                    </Box>
                                </Box>
                                <StyledScrollBox
                                    className={`${uniqueAdsStyle} top-[32px] sm:top-[-12px] pt-[4px] mt-[3px] group-hover:w-max scale-95 group-hover:scale-100 opacity-0 group-hover:opacity-100 transition-all overflow-hidden group-hover:overflow-visible w-auto`}
                                    sx={filterType === "uniqueAds" && {
                                        position: "absolute",
                                        zIndex: "9999"
                                    }}
                                >
                                    <UniqueAds
                                        handlePopoverClose={handlePopoverClose}
                                        setMin={setUniqueAdsMin}
                                        setMax={setUniqueAdsMax}
                                    />
                                </StyledScrollBox>
                            </StyledMenuItem>
                        </Box>
                        <Box className="group" ref={averageDuplicatesFilterRef}>
                            <StyledMenuItem
                                className="flex items-center justify-between"
                                id="average-duplicates-menu"
                                aria-haspopup="true"
                                onMouseEnter={(e) => handleAverageDuplicatesHover(e)}
                                sx={{
                                    padding: "unset !important"
                                }}
                            >
                                <Box 
                                    className="flex items-center justify-between w-full cursor-pointer p-8 rounded-4"
                                    sx={{
                                        '&:hover': {
                                            background: "#F2F2F2",
                                            '& path': {
                                                stroke: "#242424"
                                            }
                                        },
                                    }}
                                >
                                    <Box className="flex items-center space-x-6">
                                        <AverageIcon size="16" stroke="#242424" />
                                        <Typography className='font-medium text-14' color="background.bg_color">{averageDuplicatesText}</Typography>
                                    </Box>
                                    <Box>
                                        <ArrowForwardIcon stroke='#999999' />
                                    </Box>
                                </Box>
                                <StyledScrollBox
                                    className={`${averageDuplicatesStyle} top-[32px] sm:top-[-12px] pt-[4px] mt-[3px] group-hover:w-max scale-95 group-hover:scale-100 opacity-0 group-hover:opacity-100 transition-all overflow-hidden group-hover:overflow-visible w-auto`}
                                    sx={filterType === "averageDuplicates" && {
                                        position: "absolute",
                                        zIndex: "9999"
                                    }}
                                >
                                    <AverageDuplicates
                                        handlePopoverClose={handlePopoverClose}
                                        setMin={setAverageDuplicatesMin}
                                        setMax={setAverageDuplicatesMax}
                                    />
                                </StyledScrollBox>
                            </StyledMenuItem>
                        </Box>
                        <Box className="group" ref={reachFilterRef}>
                            <StyledMenuItem
                                className="flex items-center justify-between"
                                id="reach-menu"
                                aria-haspopup="true"
                                onMouseEnter={handleReachHover}
                                sx={{
                                    padding: "unset !important"
                                }}
                            >
                                <Box 
                                    className="flex items-center justify-between w-full cursor-pointer p-8 rounded-4"
                                    sx={{
                                        '&:hover': {
                                            background: "#F2F2F2",
                                            '& path': {
                                                stroke: "#242424"
                                            }
                                        },
                                    }}
                                >
                                    <Box className="flex items-center space-x-6">
                                        <AudienceReachIcon size="16" stroke="#242424" />
                                        <Typography className='font-medium text-14' color="background.bg_color">{reachText}</Typography>
                                    </Box>
                                    <Box>
                                        <ArrowForwardIcon stroke='#999999' />
                                    </Box>
                                </Box>
                                <StyledScrollBox
                                    className={`${reachStyle} top-[32px] sm:top-[-12px] pt-[4px] group-hover:w-max scale-95 group-hover:scale-100 opacity-0 group-hover:opacity-100 transition-all overflow-hidden group-hover:overflow-visible w-auto`}
                                    sx={filterType === "reach" && {
                                        position: "absolute",
                                        zIndex: "9999"
                                    }}
                                >
                                    <ReachChange
                                        handlePopoverClose={handlePopoverClose}
                                        setMin={setReachMin}
                                        setMax={setReachMax}
                                    />
                                </StyledScrollBox>
                            </StyledMenuItem>
                        </Box>
                        <Divider className='mx-[-5px]'/>
                        <Box className="group" ref={facebookFilterRef}>
                            <StyledMenuItem
                                className="flex items-center justify-between"
                                id="facebook-menu"
                                aria-haspopup="true"
                                onMouseEnter={(e) => handleFacebookHover(e)}
                                sx={{
                                    padding: "unset !important"
                                }}
                            >
                                <Box 
                                    className="flex items-center justify-between w-full cursor-pointer p-8 rounded-4"
                                    sx={{
                                        '&:hover': {
                                            background: "#F2F2F2",
                                        },
                                    }}
                                >
                                    <Box className="flex items-center space-x-6">
                                        <FacebookIconAds size="16" stroke="#242424" />
                                        <Typography className='font-medium text-14' color="background.bg_color">{facebookText}</Typography>
                                    </Box>
                                    <Box>
                                        <ArrowForwardIcon stroke='#999999' />
                                    </Box>
                                </Box>
                                <StyledScrollBox
                                    className={`${facebookStyle} top-[32px] sm:top-[-12px] pt-[4px] mt-[3px] group-hover:w-max scale-95 group-hover:scale-100 opacity-0 group-hover:opacity-100 transition-all overflow-hidden group-hover:overflow-visible w-auto`}
                                    sx={filterType === "facebook" && {
                                        position: "absolute",
                                        zIndex: "9999"
                                    }}
                                >
                                    <FacebookFollowers
                                        handlePopoverClose={handlePopoverClose}
                                        setMin={setFacebookMin}
                                        setMax={setFacebookMax}
                                    />
                                </StyledScrollBox>
                            </StyledMenuItem>
                        </Box>
                        <Box className="group" ref={instagramFilterRef}>
                            <StyledMenuItem
                                className="flex items-center justify-between"
                                id="instagram-menu"
                                aria-haspopup="true"
                                onMouseEnter={(e) => handleInstagramHover(e)}
                                sx={{
                                    padding: "unset !important"
                                }}
                            >
                                <Box 
                                    className="flex items-center justify-between w-full cursor-pointer p-8 rounded-4"
                                    sx={{
                                        '&:hover': {
                                            background: "#F2F2F2",
                                        },
                                    }}
                                >
                                    <Box className="flex items-center space-x-6">
                                        <InstagramIconAds size="16" stroke="#242424" />
                                        <Typography className='font-medium text-14' color="background.bg_color">{instagramText}</Typography>
                                    </Box>
                                    <Box>
                                        <ArrowForwardIcon stroke='#999999' />
                                    </Box>
                                </Box>
                                <StyledScrollBox
                                    className={`${instagramStyle} top-[32px] sm:top-[-12px] pt-[4px] mt-[3px] group-hover:w-max scale-95 group-hover:scale-100 opacity-0 group-hover:opacity-100 transition-all overflow-hidden group-hover:overflow-visible w-auto`}
                                    sx={filterType === "instagram" && {
                                        position: "absolute",
                                        zIndex: "9999"
                                    }}
                                >
                                    <InstagramFollowers
                                        handlePopoverClose={handlePopoverClose}
                                        setMin={setInstagramMin}
                                        setMax={setInstagramMax}
                                    />
                                </StyledScrollBox>
                            </StyledMenuItem>
                        </Box>
                        <Box className="group" ref={pageCreationDateFilterRef}>
                            <StyledMenuItem
                                className="flex items-center justify-between"
                                id="creation-date-menu"
                                aria-haspopup="true"
                                onMouseEnter={(e) => handlePageCreationDateHover(e)}
                                sx={{
                                    padding: "unset !important"
                                }}
                            >
                                <Box 
                                    className="flex items-center justify-between w-full cursor-pointer p-8 rounded-4"
                                    sx={{
                                        '&:hover': {
                                            background: "#F2F2F2",
                                            '& path': {
                                                stroke: "#242424"
                                            }
                                        },
                                    }}
                                >
                                    <Box className="flex items-center space-x-6">
                                        <TimePeriodFilterIcon size="16" stroke="#242424" />
                                        <Typography 
                                            className='font-medium text-14' 
                                            color="background.bg_color"
                                            sx={{
                                                whiteSpace: 'nowrap',
                                                overflow: 'hidden',
                                                textOverflow: 'ellipsis',
                                                maxWidth: "240px"
                                            }}
                                        >{pageCreationDateText}</Typography>
                                    </Box>
                                    <Box>
                                        <ArrowForwardIcon stroke='#999999' />
                                    </Box>
                                </Box>
                                <StyledScrollBox
                                    className={`${pageCreationDateStyle} top-[32px] sm:top-[-12px] pt-[4px] mt-[3px] group-hover:w-max scale-95 group-hover:scale-100 opacity-0 group-hover:opacity-100 transition-all overflow-hidden group-hover:overflow-visible w-auto`}
                                    sx={filterType === "pageCreationDate" && {
                                        position: "absolute",
                                        zIndex: "9999"
                                    }}
                                >
                                    <PageCreationDate
                                        handlePopoverClose={handlePopoverClose}
                                        setMenuText={setPageCreationDateText}
                                    />
                                </StyledScrollBox>
                            </StyledMenuItem>
                        </Box>
                    </Box>
                </Box>
            </Popover>
        </>
    );
}