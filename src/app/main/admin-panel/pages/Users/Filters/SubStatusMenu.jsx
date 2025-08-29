import React, {useState} from 'react';
import {Box, Divider, styled, Button, Typography} from '@mui/material';

import {selectUsers, setSubStatusFilter, toggleSubStatusFilter} from '../../../store/userSlice';

import {HoverMenu, StyledMenuItem} from 'app/shared-components/StyleMenuComponents';
import {subStatusData} from 'app/shared-components/static/adminFilterData';
import StyledCheckBox from 'app/shared-components/StyledCheckbox';
import {useDispatch, useSelector} from 'react-redux';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import StyledBox from 'app/shared-components/StyledPaletteBox';
import StyledButton from 'app/shared-components/StyledAdvancedFilterButton';

const SubStatusItem = ({subStatus, selectedStatues, disabled}) => {
	const dispatch = useDispatch();
	return (
		<StyledMenuItem
			className={`flex items-center justify-between h-32 ${disabled ? 'opacity-80' : ''}`}
			disabled={disabled}
			onClick={() => !disabled && dispatch(setSubStatusFilter(subStatus.name))}
		>
			<Box className="flex items-center space-x-12">
				<span>{subStatus.label}</span>
			</Box>
			<Box className={`flex justify-between`}>
				<StyledCheckBox checked={selectedStatues.indexOf(subStatus.name) > -1} className="px-0" />
			</Box>
		</StyledMenuItem>
	);
};
const MenuCard = () => {
	const {subStatuses: selectedSubStatues} = useSelector(selectUsers);
	const dispatch = useDispatch();
	return (
		<Box>
			<StyledBox className="flex p-4 cursor-pointer">
				<StyledButton
					className="flex items-center justify-start w-full sm:h-72 border-b-1 py-6 px-8"
					startIcon={
						<FilterAltIcon>
							<FilterAltIcon />
						</FilterAltIcon>
					}
					sx={{padding: 0}}
				>
					<Typography className="font-medium text-14" color="#50CD89">
						Subscription Status
					</Typography>
				</StyledButton>
				<StyledCheckBox
					indeterminate={!!(selectedSubStatues && selectedSubStatues.length && selectedSubStatues.length !== subStatusData.length)}
					checked={selectedSubStatues && selectedSubStatues.length === subStatusData.length}
					className="px-4"
					onClick={() => dispatch(toggleSubStatusFilter())}
				/>
			</StyledBox>
			<Divider />
			<Box className="p-4">
				<Box className="my-6 mx-8"></Box>
				{subStatusData.map((subStatus, key) => (
					<SubStatusItem subStatus={subStatus} key={key} selectedStatues={selectedSubStatues} disabled={false} />
				))}
			</Box>
		</Box>
	);
};

export const SubStatusMenu = ({open, handleClose, anchorEl, parentMenuItemRef, ...props}) => {
	return <HoverMenu {...{open, handleClose, anchorEl, parentMenuItemRef, ...props}} MenuCard={() => <MenuCard />} />;
};
