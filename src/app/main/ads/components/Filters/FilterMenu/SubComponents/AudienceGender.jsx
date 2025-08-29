import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { Box, Typography, Popover, styled, Divider } from '@mui/material';
import {
    AudienceGenderIcon,
    ResetIcon,
    CheckIcon,
    ConfirmIcon,
    ArrowForwardIcon
} from 'app/shared-components/svgs';
import { StyledMenuItem } from 'app/shared-components/StyleMenuComponents';
import StyledCheckBox from 'app/shared-components/StyledCheckbox';
import {selectAdsFilters, setNewAudienceGenderFilter} from '../../../../store/filterSlice';

const genderList = [
	{
		id: 1,
		value: 'male',
		label: 'Male',
	},
	{
		id: 2,
		value: 'female',
		label: 'Female',
	},
];

export default function AudienceGender() {
    const dispatch = useDispatch();
    const {audienceGender} = useSelector(selectAdsFilters);
    const [states, setStates] = useState(audienceGender);
    const [anchorEl, setAnchorEl] = useState(null);
    const open = Boolean(anchorEl);
    const [menuText, setMenuText] = useState("Audience gender");

    const handlePopoverOpen = (event) => {
        setStates(audienceGender);
        setAnchorEl(event.currentTarget);
    };

    const handlePopoverClose = () => {
        setAnchorEl(null);
    };

    const handleReset = () => {
        dispatch(setNewAudienceGenderFilter([]));
        handlePopoverClose();
    };

    const handleConfirm = () => {
        dispatch(setNewAudienceGenderFilter(states));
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

    useEffect(() => {
        if(audienceGender.length > 0) {
            setMenuText(`Audience gender (${audienceGender.length})`);
        } else {
            setMenuText(`Audience gender`);
        }
    }, [audienceGender]);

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
                        <AudienceGenderIcon width="16" stroke="#242424" />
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
                <Box className="p-4">
                    {
                        genderList.map((gender, key) => 
                            <StyledMenuItem
                                className={`flex items-center justify-between h-32 w-[260px] py-6 px-8`}
                                onClick={() => handleClick(gender.value)}
                                key={gender.id}
                            >
                                <Box className="flex items-center space-x-12">
                                    <span>{gender.label}</span>
                                </Box>
                                <Box>
                                    <StyledCheckBox checked={states.some((val) => val === gender.value)} />
                                </Box>
                            </StyledMenuItem>
                        )
                    }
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