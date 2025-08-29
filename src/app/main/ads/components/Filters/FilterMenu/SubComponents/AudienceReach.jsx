import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { Box, Typography, Grid, Popover, styled, Divider, List, ListItemButton, ListItemText, Collapse } from '@mui/material';
import {
    AudienceReachIcon,
    ResetIcon,
    CheckIcon,
    ConfirmIcon,
    ArrowForwardIcon
} from 'app/shared-components/svgs';
import {
    ExpandLess,
    ExpandMore
} from '@mui/icons-material';
import StyledSlider from 'app/shared-components/StyledSlider';
import {makeKiroText, getSliderPercentValueAudienceReach, getSliderRealValueAudienceReach} from 'app/utils/index';
import {selectAdsFilters, adsFilterInitialState, setSliderFilter} from '../../../../store/filterSlice';

let tempAdsFiltersField;

export default function AudienceReach() {
    const dispatch = useDispatch();
    const adsFilters = useSelector(selectAdsFilters);
	const [states, setStates] = useState(adsFilters["audienceReach"]);
    const [anchorEl, setAnchorEl] = useState(null);
    const open = Boolean(anchorEl);
    const [selected, setSelected] = useState(null);
    const [openCustom, setOpenCustom] = useState(false);
    const [isRange, setIsRange] = useState(false);
    const [menuText, setMenuText] = useState("Audience reach");

    const maxVal = 10000000;
    const minVal = 0;
    
    const ranges = [
        { label: '1K - 5K', value: [1000, 5000] },
        { label: '5K - 50K', value: [5000, 50000] },
        { label: '50K - 300K', value: [50000, 300000] },
        { label: '300K +', value: [300000, maxVal] },
    ];

    const handleSelect = (range) => {
        setSelected(range.label);
        setStates(range.value);
        setIsRange(false);
    };

    const handlePopoverOpen = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handlePopoverClose = () => {
        setOpenCustom(false);
        setAnchorEl(null);
        setSelected(null);
    };

    const handleCustomClick = () => {
        setOpenCustom(!openCustom);
    };

    const updateStates = (val, isDispatch) => {
        setIsRange(true);
        setSelected(null);
		if (maxVal < 100) {
			setStates(val);
		} else {
			let selectedValue = getSliderPercentValueAudienceReach(val, minVal, adsFilterInitialState['audienceReach'][1], 10000, 100000, 1000000)
			setStates(selectedValue);
		}
	};

    const showValuesLabel = (value) => {
		let ret =
			maxVal < 100
				? value
				: getSliderPercentValueAudienceReach(value, minVal, adsFilterInitialState['audienceReach'][1], 10000, 100000, 1000000)
		return <Box>{makeKiroText(ret, 2) + '' + (ret === adsFilterInitialState['audienceReach'][1] ? '+' : '')}</Box>;
	};

    const handleReset = () => {
        dispatch(setSliderFilter({filterField: 'audienceReach', value: [minVal, maxVal]}));
        setMenuText(`Audience reach`);
        handlePopoverClose();
    };

    const handleConfirm = () => {
        dispatch(setSliderFilter({filterField: 'audienceReach', value: states}));
        if(states[0] === minVal && states[1] === maxVal) {
            setMenuText(`Audience reach`);
        } else {
            setMenuText(`Audience reach (${makeKiroText(states[0], 2)} - ${makeKiroText(states[1], 2)})`);
        }
        handlePopoverClose();
    };

    const StyledMenuBox = styled(Box)(({theme}) => ({
        '&:hover': {
            background: "#FFFFFF",
            borderRadius: "8px",
        },
        ...(open && {
            background: "#FFFFFF",
            borderRadius: "8px",
            border: "1px solid #D0D0D0"
        }),
    }));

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
		if (tempAdsFiltersField != adsFilters["audienceReach"]) {
			setStates(adsFilters["audienceReach"]);
			tempAdsFiltersField = adsFilters["audienceReach"];
            if(adsFilters["audienceReach"][0] === minVal && adsFilters["audienceReach"][1] === maxVal) {
                setMenuText("Audience reach");
                setIsRange(false);
                setSelected(null);
            }
		}
	}, [adsFilters["audienceReach"]]);
    
	return (
        <>
            <Box
                aria-owns={open ? 'mouse-over-popover' : undefined}
                aria-haspopup="true"
                onMouseEnter={handlePopoverOpen}
                onMouseLeave={handlePopoverClose}
            >
                <StyledMenuBox className="flex items-center justify-between w-full p-8">
                    <Box className="flex items-center space-x-6">
                        <AudienceReachIcon width="16" stroke="#242424" />
                        <Typography 
                            className='font-medium text-14' 
                            color="background.bg_color"
                            sx={{
                                whiteSpace: 'nowrap',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                maxWidth: "160px"
                            }}
                        >
                            {menuText}
                        </Typography>
                    </Box>
                    <Box>
                        <ArrowForwardIcon stroke='#999999' />
                    </Box>
                </StyledMenuBox>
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
                <Box className="p-10 rounded-8 w-[280px]" width={300} sx={{width : "300px !important"}}>
                    <Typography className='text-12 font-medium pb-5' color="#999999">
                        Audience reach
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
                                            min={minVal}
                                            max={adsFilterInitialState['audienceReach'][1]}
                                            inputVal={states}
                                            onChangeInputVal={(val) => {
                                                setStates(val);
                                                setIsRange(true);
                                                setSelected(null);
                                            }}
                                            value={
                                                maxVal < 100
                                                    ? states
                                                    : getSliderRealValueAudienceReach(states.slice(0, 2), minVal, adsFilterInitialState['audienceReach'][1], 10000, 100000, 1000000)
                                            }
                                            onChange={(e, val) => updateStates(val, false)}
                                            onChangeCommitted={(e, val) => updateStates(val, true)}
                                            noLimit={adsFilterInitialState['audienceReach'][1]}
                                            showValuesLabel={showValuesLabel}
                                        />
                                    </ListItemButton>
                                </List>
                            </Collapse>
                        </List>
                    </Box>
                </Box>
                <Divider className='mt-12' />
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
                            Confirm
                        </Typography>
                    </Box>
                </Box>
            </Popover>
        </>
	);
}