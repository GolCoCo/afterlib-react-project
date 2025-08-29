import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { Box, Typography, Popover, styled, Divider } from '@mui/material';
import {
    WebsiteIcon,
    ResetIcon,
    ConfirmIcon,
} from 'app/shared-components/svgs';
import { StyledMenuItem } from 'app/shared-components/StyleMenuComponents';
import StyledCheckBox from 'app/shared-components/StyledCheckbox';
import {selectAdsFilters, setNewPublisherFilter} from '../../../../store/filterSlice';
import FilterSubMenuItem from 'app/shared-components/Filters/FilterSubMenuItem';

const platFormList = [
	{
		id: 1,
		value: 'fa',
		label: 'Facebook',
	},
	{
		id: 2,
		value: 'in',
		label: 'Instagram',
	},
	{
		id: 3,
		value: 'au',
		label: 'Audience Network',
	},
	{
		id: 4,
		value: 'me',
		label: 'Messenger',
	},
];

export default function PublisherPlatform() {
    const dispatch = useDispatch();
    const {publisherPlatform} = useSelector(selectAdsFilters);
    const [states, setStates] = useState(publisherPlatform);
    const [anchorEl, setAnchorEl] = useState(null);
    const open = Boolean(anchorEl);
    const [menuText, setMenuText] = useState("Publisher platform");

    const handlePopoverOpen = (event) => {
        setStates(publisherPlatform);
        setAnchorEl(event.currentTarget);
    };

    const handlePopoverClose = () => {
        setAnchorEl(null);
    };

    const handleReset = () => {
        dispatch(setNewPublisherFilter([]));
        handlePopoverClose();
    };

    const handleConfirm = () => {
        dispatch(setNewPublisherFilter(states));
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
        if(publisherPlatform.length > 0) {
            setMenuText(`Publisher platform (${publisherPlatform.length})`);
        } else {
            setMenuText(`Publisher platform`);
        }
    }, [publisherPlatform]);

	return (
        <>
            <Box
                aria-owns={open ? 'mouse-over-popover' : undefined}
                aria-haspopup="true"
                onMouseEnter={handlePopoverOpen}
                onMouseLeave={handlePopoverClose}
            >
                <FilterSubMenuItem IconComponent={WebsiteIcon} text={menuText} isPopover={open} />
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
                    {platFormList.map((platform, key) => (
                        <StyledMenuItem
                            className={`flex items-center justify-between h-32 w-[260px] py-6 px-8`}
                            onClick={() => handleClick(platform.value)}
                        >
                            <Box className="flex items-center space-x-12">
                                <span>{platform.label}</span>
                            </Box>
                            <Box>
                                <StyledCheckBox checked={states.some((val) => val === platform.value)} />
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