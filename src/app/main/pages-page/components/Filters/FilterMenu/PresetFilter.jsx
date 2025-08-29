import React, {useEffect, useRef, useState} from 'react';
import {StyledFilterMenuBox} from './AdvancedFilter';
import {useSelector} from 'react-redux';
import {Box, useTheme} from '@mui/material';
import {PresetIcon} from 'app/shared-components/svgs';
import {selectPresetPageState} from 'app/main/presets/store/filterSlice';

export default function PresetFilter() {
	const theme = useTheme();
	const {currentPagePresetName} = useSelector(selectPresetPageState);

	return (
		<StyledFilterMenuBox className="border p-8 rounded-12 flex flex-col">
			<Box className="flex flex-col justify-center items-start px-4 py-8">
				<Box className="flex gap-4 h-full items-center text-12 font-medium text-[#242424]">
					<PresetIcon stroke={theme.palette.background.bg_color} />
					{currentPagePresetName}
				</Box>
				<p className="text-10 font-medium text-[#999999]">Currently use preset</p>
			</Box>
			<Box className="flex justify-center items-center p-8 gap-4 bg-[#999999] rounded-8 h-[3.2rem] text-12 font-medium text-[#DADADA]">
				Save with updated filters
			</Box>
		</StyledFilterMenuBox>
	);
}
