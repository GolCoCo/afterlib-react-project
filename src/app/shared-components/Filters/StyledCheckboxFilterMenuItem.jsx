import React from 'react';
import { useDispatch } from 'react-redux';
import { Box } from '@mui/material';
import { StyledMenuItem } from 'app/shared-components/StyleMenuComponents';
import StyledCheckBox from 'app/shared-components/StyledCheckbox';

const StyledCheckboxFilterMenuItem = ({item, disabled, list, setFilter}) => {
	const dispatch = useDispatch();
	return (
		<StyledMenuItem
			className={`flex items-center justify-between h-32 ${disabled ? 'opacity-80' : ''}`}
			onClick={() => dispatch(setFilter(item.value))}
		>
			<Box className="flex items-center space-x-12">
				<span>{item.label}</span>
			</Box>
			<Box>
				<StyledCheckBox checked={list.some((val) => val === item.value)} />
			</Box>
		</StyledMenuItem>
	);
};

export default StyledCheckboxFilterMenuItem;