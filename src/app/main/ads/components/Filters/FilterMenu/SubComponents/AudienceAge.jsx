import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { Box, Typography, Grid, Popover, styled, Divider, List, ListItemButton, ListItemText, Collapse } from '@mui/material';
import {
    AudienceAgeIcon,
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
import {makeKiroText, getSliderRealValue} from 'app/utils/index';
import {selectAdsFilters, adsFilterInitialState, setSliderFilter} from '../../../../store/filterSlice';

let tempAdsFiltersField;

export default function AudienceAge() {
    const dispatch = useDispatch();
    const adsFilters = useSelector(selectAdsFilters);
	const [states, setStates] = useState(adsFilters["audienceAge"]);
    const [anchorEl, setAnchorEl] = useState(null);
    const open = Boolean(anchorEl);
    const [selected, setSelected] = useState(null);
    const [openCustom, setOpenCustom] = useState(false);
    const [isRange, setIsRange] = useState(false);
    const [menuText, setMenuText] = useState("Audience age");

    const maxVal = 65;
    const minVal = 13;
    const mid1 = 50;
    const mid2 = 200;
    
    const ranges = [
        { label: '10 - 18', value: [10, 18] },
        { label: '18 - 30', value: [18, 30] },
        { label: '30 - 60', value: [30, 60] },
        { label: '60+', value: [60, maxVal] },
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
		if (maxVal < 100) {
			setStates(val);
		} else {
			let selectedValue = getSliderPercentValue(val, minVal, adsFilterInitialState["audienceAge"][1], mid1, mid2);
			setStates(selectedValue);
		}
	};

    const showValuesLabel = (value) => {
		let ret =
			maxVal < 100
				? value
				: getSliderPercentV(value, minVal, adsFilterInitialState["audienceAge"][1], mid1, mid2);
		return <Box>{makeKiroText(ret, 2) + '' + (ret === adsFilterInitialState["audienceAge"][1] ? '+' : '')}</Box>;
	};

    const handleReset = () => {
        dispatch(setSliderFilter({filterField: "audienceAge", value: [minVal, maxVal]}));
        setMenuText(`Audience age`);
        handlePopoverClose();
    };

    const handleConfirm = () => {
        dispatch(setSliderFilter({filterField: "audienceAge", value: states}));
        if(states[0] === minVal && states[1] === maxVal) {
            setMenuText(`Audience age`);
        } else {
            setMenuText(`Audience age (${makeKiroText(states[0], 2)} - ${makeKiroText(states[1], 2)})`);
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
		if (tempAdsFiltersField != adsFilters["audienceAge"]) {
			setStates(adsFilters["audienceAge"]);
			tempAdsFiltersField = adsFilters["audienceAge"];
            if(adsFilters["audienceAge"][0] === minVal && adsFilters["audienceAge"][1] === maxVal) {
                setMenuText("Audience age");
                setSelected(null);
            }
		}
	}, [adsFilters["audienceAge"]]);
    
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
                        <AudienceAgeIcon width="16" stroke="#242424" />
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
                        Audience age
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