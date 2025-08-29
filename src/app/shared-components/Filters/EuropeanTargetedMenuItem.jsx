import { useDispatch } from 'react-redux';
import { StyledMenuItem } from 'app/shared-components/StyleMenuComponents';
import StyledCheckBox from 'app/shared-components/StyledCheckbox';
import { Box } from '@mui/material';

const EuropeanTargetedMenuItem = ({item, disabled, value, setEuropeanTargetedFilter}) => {
	const dispatch = useDispatch();
	return (
		<StyledMenuItem className={`flex items-center justify-between h-32 ${disabled ? 'opacity-80' : ''}`}>
			<Box className="flex items-center space-x-12">
				<span>European region-targeted</span>
			</Box>
			<Box>
				<StyledCheckBox checked={value} onChange={() => dispatch(setEuropeanTargetedFilter(!value))} />
			</Box>
		</StyledMenuItem>
	);
};

export default EuropeanTargetedMenuItem;