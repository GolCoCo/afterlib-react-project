import React, { useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import { Box, Typography, styled, useTheme } from '@mui/material';
import {
	LogOutIcon
} from 'app/shared-components/svgs';
import {CustomCheckbox} from 'app/shared-components/CustomCheckbox';
import {selectMainTheme} from 'app/store/fuse/settingsSlice';

export const StyledFilterMenuBox = styled(Box)(({theme}) => ({
    background: "#EBEBEB"
}));

export default function AdvancedFilter({setIsFilterMenuShow, isAdvanced, setIsAdvanced}) {
    const theme = useTheme();
    const currentTheme = useSelector(selectMainTheme);

    const handleThemeSwitcher = (evt) => {
		evt.stopPropagation();
        setIsAdvanced(!isAdvanced);
	};

    const hideMenu = () => {
        setIsFilterMenuShow(false);
        setIsAdvanced(false);
    };

	return (
        <StyledFilterMenuBox className='border p-16 rounded-12'>
            <Box className="flex items-center justify-between">
                <Typography className='font-medium text-12' color="background.bg_color">
                    All filters
                </Typography>
                <Box className="cursor-pointer" onClick={hideMenu}>
                    <LogOutIcon />
                </Box>
            </Box>
            <Box className="flex justify-between items-baseline">
                <Box>
                    <Typography className='font-medium text-14' color="background.bg_color">
                        Advanced filters
                    </Typography>
                    <Typography className='font-400 text-12' color="#999999">
                        Include or exclude parameters for a more precise ad search
                    </Typography>
                </Box>
                <Box className="mr-[-12px]">
                    <CustomCheckbox
                        className="custom-check"
                        checked={isAdvanced}
                        value={isAdvanced}
                        onChange={handleThemeSwitcher}
                    />
                </Box>
            </Box>
        </StyledFilterMenuBox>
	);
}