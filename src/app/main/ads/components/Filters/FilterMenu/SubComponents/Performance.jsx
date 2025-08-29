import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { Box, Typography, Grid, Popover, styled, Divider, List, ListItemButton, ListItemText, Collapse } from '@mui/material';
import {
    PerformanceIcon,
    ResetIcon,
    CheckIcon,
    ConfirmIcon
} from 'app/shared-components/svgs';
import FilterSubMenuItem from 'app/shared-components/Filters/FilterSubMenuItem';
import {
    ExpandLess,
    ExpandMore
} from '@mui/icons-material';
import StyledSlider from 'app/shared-components/StyledSlider';
import {adsFilterInitialState, selectAdsFilters, setPerformanceFilter} from '../../../../store/filterSlice';

export default function Performance() {
    const dispatch = useDispatch();
    const {performance} = useSelector(selectAdsFilters);
	const [states, setStates] = useState(performance);
    const [anchorEl, setAnchorEl] = useState(null);
    const open = Boolean(anchorEl);
    const [selected, setSelected] = useState(null);
    const [openCustom, setOpenCustom] = useState(false);
    const [isRange, setIsRange] = useState(false);
    const [menuText, setMenuText] = useState("Performance factor");

    const initialState = [adsFilterInitialState.performance[0], adsFilterInitialState.performance[1]];
    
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

    const handlePopoverOpen = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handlePopoverClose = () => {
        setSelected(null);
        setOpenCustom(false);
        setAnchorEl(null);
    };

    const handleCustomClick = () => {
        setOpenCustom(!openCustom);
    };

    const handleReset = () => {
        dispatch(setPerformanceFilter([initialState[0], initialState[1]]));
        setMenuText(`Performance factor`);
        handlePopoverClose();
    };

    const handleConfirm = () => {
        dispatch(setPerformanceFilter(states));
        if(states[0] === initialState[0] && states[1] === initialState[1]) {
            setMenuText(`Performance factor`);
        } else {
            setMenuText(`Performance factor (${states[0]}-${states[1]})`);
        }
        handlePopoverClose();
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
		setStates(performance);
        if(performance[0] === initialState[0] && performance[1] === initialState[1]) {
            setMenuText("Performance factor");
            setIsRange(false);
            setSelected(null);
        }
	}, [performance]);

	return (
        <>
            <Box
                aria-owns={open ? 'mouse-over-popover' : undefined}
                aria-haspopup="true"
                onMouseEnter={handlePopoverOpen}
                onMouseLeave={handlePopoverClose}
            >
                <FilterSubMenuItem IconComponent={PerformanceIcon} text={menuText} isPopover={open} />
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
                        Performance factor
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
                                            showPlus={false}
                                            inputVal={states}
                                            onChangeInputVal={(val) => {
                                                setStates(val);
                                                setIsRange(true);
                                                setSelected(null);
                                            }}
                                            value={states}
                                            onChange={(e, value) => setStates(value)}
                                            onChangeCommitted={(e, value) => {
                                                setStates(value);
                                                setIsRange(true);
                                                setSelected(null);
                                            }}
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