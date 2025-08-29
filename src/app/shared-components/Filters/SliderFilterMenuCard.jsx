import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { Box, Typography } from '@mui/material';
import {makeKiroText, getSliderPercentV, getSliderPercentValue, getSliderRealValue} from 'app/utils/index';
import StyledSlider from 'app/shared-components/StyledSlider';

const SliderFilterMenuCard = ({selectFilter, initialState, setFilter, isNameFilter = true, filterName = "", filterRange, displayName}) => {
	const dispatch = useDispatch();
	const [states, setStates] = useState(selectFilter);
	const [values, setValues] = useState([]);
    
	useEffect(() => {
		setStates(selectFilter);
	}, [selectFilter]);
	useEffect(() => {
		setValues(getSliderRealValue(states, initialState[0], initialState[1], filterRange[0], filterRange[1]));
	}, [states]);

	const handleSliderChange = (e, value, saveValue = false) => {
		let selectedValue = getSliderPercentValue(
            value, 
            initialState[0], 
            initialState[1], 
            filterRange[0], 
            filterRange[1]
        );
		let updateValues = [states[0], states[1]];
		if (values[0] !== value[0]) {
			updateValues = [selectedValue[0], states[1]];
		} else if (values[1] !== value[1]) {
			updateValues = [states[0], selectedValue[1]];
		}

		setStates(updateValues);
		if (saveValue) {
			dispatch(setFilter(isNameFilter ? {name: filterName, value: updateValues} : updateValues));
		}
	};

	const showValuesLabel = (value) => {
		let ret = getSliderPercentV(value, initialState[0], initialState[1], filterRange[0], filterRange[1]);
		return <Box>{makeKiroText(ret, 0) + '' + (ret === initialState[1] ? '+' : '')}</Box>;
	};
	return (
		<>
			<Typography color="text.primary" className="px-8 pt-10 font-medium text-14">
				{displayName}
			</Typography>
			<Box className="px-16 pb-20">
				<StyledSlider
					min={initialState[0]}
					max={initialState[1]}
					inputVal={states}
					onChangeInputVal={(val) => {
						dispatch(setFilter(isNameFilter ? {name: filterName, value: val} : val));
						setStates(val);
					}}
					value={values}
					onChange={(e, value) => handleSliderChange(e, value, false)}
					onChangeCommitted={(e, value) => handleSliderChange(e, value, true)}
					showValuesLabel={showValuesLabel}
				/>
			</Box>
		</>
	);
};

export default SliderFilterMenuCard;