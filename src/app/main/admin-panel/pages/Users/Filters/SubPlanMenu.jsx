import React, {useState} from 'react';
import {Box, Divider, styled, Button, Typography} from '@mui/material';

import {selectUsers, setSubPlanFilter, toggleSubPlanFilter} from '../../../store/userSlice';

import {HoverMenu, StyledMenuItem} from 'app/shared-components/StyleMenuComponents';
import {subPlanData} from 'app/shared-components/static/adminFilterData';
import StyledCheckBox from 'app/shared-components/StyledCheckbox';
import {useDispatch, useSelector} from 'react-redux';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import StyledBox from 'app/shared-components/StyledPaletteBox';
import StyledButton from 'app/shared-components/StyledAdvancedFilterButton';

const SubPlanItem = ({plan, selectedPlans, disabled}) => {
	const dispatch = useDispatch();
	return (
		<StyledMenuItem
			className={`flex items-center justify-between h-32 ${disabled ? 'opacity-80' : ''}`}
			disabled={disabled}
			onClick={() => !disabled && dispatch(setSubPlanFilter(plan.name))}
		>
			<Box className="flex items-center space-x-12">
				<span>{plan.label}</span>
			</Box>
			<Box className={`flex justify-between`}>
				<StyledCheckBox checked={selectedPlans.indexOf(plan.name) > -1} className="px-0" />
			</Box>
		</StyledMenuItem>
	);
};
const MenuCard = () => {
	const {subPlans} = useSelector(selectUsers);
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
						Subscription Plan
					</Typography>
				</StyledButton>
				<StyledCheckBox
					indeterminate={!!(subPlans && subPlans.length && subPlans.length !== subPlanData.length)}
					checked={subPlans && subPlans.length === subPlanData.length}
					className="px-4"
					onClick={() => dispatch(toggleSubPlanFilter())}
				/>
			</StyledBox>
			<Divider />
			<Box className="p-4">
				<Box className="my-6 mx-8"></Box>
				{subPlanData.map((plan, key) => (
					<SubPlanItem plan={plan} key={key} selectedPlans={subPlans} disabled={false} />
				))}
			</Box>
		</Box>
	);
};

export const SubPlanMenu = ({open, handleClose, anchorEl, parentMenuItemRef, ...props}) => {
	return <HoverMenu {...{open, handleClose, anchorEl, parentMenuItemRef, ...props}} MenuCard={() => <MenuCard />} />;
};
