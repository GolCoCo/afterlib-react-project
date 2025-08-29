import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { Box, Typography, Popover, styled, Divider } from '@mui/material';
import {
    CursorFilterIcon,
    ResetIcon,
    ConfirmIcon,
} from 'app/shared-components/svgs';
import { StyledMenuItem } from 'app/shared-components/StyleMenuComponents';
import StyledCheckBox from 'app/shared-components/StyledCheckbox';
import {selectAdsFilters, setNewCTAFilter} from '../../../../store/filterSlice';
import FilterSubMenuItem from 'app/shared-components/Filters/FilterSubMenuItem';

export const actionsList = [
	{
		id: 2,
		value: 'SHOP_NOW',
		label: 'Shop now',
	},
	{
		id: 15,
		value: 'LEARN_MORE',
		label: 'Learn more',
	},
	{
		id: 1,
		value: 'LIKE_PAGE',
		label: 'Like page',
	},
	{
		id: 16,
		value: 'SIGN_UP',
		label: 'Sign Up',
	},
	{
		id: 41,
		value: 'GET_OFFER',
		label: 'Get offer',
	},
];

export default function CallToAction() {
    const dispatch = useDispatch();
    const {cta} = useSelector(selectAdsFilters);
    const [states, setStates] = useState(cta);
    const [anchorEl, setAnchorEl] = useState(null);
    const open = Boolean(anchorEl);
    const [menuText, setMenuText] = useState("Call to action");

    const handlePopoverOpen = (event) => {
        setStates(cta);
        setAnchorEl(event.currentTarget);
    };

    const handlePopoverClose = () => {
        setAnchorEl(null);
    };

    const handleReset = () => {
        dispatch(setNewCTAFilter([]));
        handlePopoverClose();
    };

    const handleConfirm = () => {
        dispatch(setNewCTAFilter(states));
        handlePopoverClose();
    };

    const handleClick = (item) => {
        let temp = [...states];
        const index = temp.indexOf(item);
        if (index === -1) {
            temp.push(item);
        } else {
            temp.splice(index, 1);
        }
        setStates(temp);
    };

    useEffect(() => {
        if(cta.length > 0) {
            setMenuText(`Call to action (${cta.length})`);
        } else {
            setMenuText(`Call to action`);
        }
    }, [cta]);

	return (
        <>
            <Box
                aria-owns={open ? 'mouse-over-popover' : undefined}
                aria-haspopup="true"
                onMouseEnter={handlePopoverOpen}
                onMouseLeave={handlePopoverClose}
            >
                <FilterSubMenuItem IconComponent={CursorFilterIcon} text={menuText} isPopover={open} />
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
                    {actionsList.map((format, key) => (
                        <StyledMenuItem
                            className={`flex items-center justify-between h-32 w-[260px] py-6 px-8`}
                            onClick={() => handleClick(format.value)}
                        >
                            <Box className="flex items-center space-x-12">
                                <span>{format.label}</span>
                            </Box>
                            <Box>
                                <StyledCheckBox checked={states.some((val) => val === format.value)} />
                            </Box>
                        </StyledMenuItem>
                    ))}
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
                            Confirm
                        </Typography>
                    </Box>
                </Box>
            </Popover>
        </>
	);
}