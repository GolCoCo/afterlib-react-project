import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { makeKiroText, getSliderPercentValue, getSliderPercentV, getSliderRealValue } from 'app/utils';
import StyledSlider from 'app/shared-components/StyledSlider';
import { Box, Typography } from '@mui/material';

const AdsFilterMenuCard = ({ ads, initialState, setRangeFilter, filterName }) => {
	const dispatch = useDispatch();
	const [states, setStates] = useState(ads);
	const [values, setValues] = useState([]);

	useEffect(() => {
		setStates(ads);
	}, [ads]);
	useEffect(() => {
		setValues(getSliderRealValue(states, initialState[0], initialState[1], 500, 10000));
	}, [states]);

	const handleSliderChange = (e, value, saveValue = false) => {
		let selectedValue = getSliderPercentValue(
            value, 
            initialState[0], 
            initialState[1], 
            500, 
            10000
        );
		let updateValues = [states[0], states[1]];
		if (values[0] !== value[0]) {
			updateValues = [selectedValue[0], states[1]];
		} else if (values[1] !== value[1]) {
			updateValues = [states[0], selectedValue[1]];
		}
		setStates(updateValues);
		if (saveValue) {
			dispatch(setRangeFilter({name: filterName, value: updateValues}));
		}
	};

	const showValuesLabel = (value) => {
		let ret = getSliderPercentV(value, initialState[0], initialState[1], 500, 10000);
		return <Box>{makeKiroText(ret, 0) + '' + (ret === initialState[1] ? '+' : '')}</Box>;
	};
	return (
		<>
			<Typography color="text.primary" className="px-8 pt-10 font-medium text-14">
				Ads
			</Typography>
			<Box className="px-16 pb-20 mr-4">
				<StyledSlider
					min={initialState[0]}
					max={initialState[1]}
					inputVal={states}
					onChangeInputVal={(val) => {
						dispatch(setRangeFilter({name: filterName, value: val}));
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

export default AdsFilterMenuCard;