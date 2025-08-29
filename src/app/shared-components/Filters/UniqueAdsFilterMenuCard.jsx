import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import {makeKiroText, getSliderPercentValue, getSliderPercentV, getSliderRealValue} from 'app/utils';
import { Box, Typography } from '@mui/material';
import StyledSlider from 'app/shared-components/StyledSlider';

const UniqueAdsFilterMenuCard = ({uniqueAds, initialState, setRangeFilter, filterName}) => {
	const [states, setStates] = useState(uniqueAds);
	const [values, setValues] = useState([]);
	const dispatch = useDispatch();

	useEffect(() => {
		setStates(uniqueAds);
	}, [uniqueAds]);
	useEffect(() => {
		setValues(getSliderRealValue(states, initialState[0], initialState[1], 100, 1000));
	}, [states]);

	const handleSliderChange = (e, value, saveValue = false) => {
		let selectedValue = getSliderPercentValue(value, initialState[0], initialState[1], 100, 1000);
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
		let ret = getSliderPercentV(value, initialState[0], initialState[1], 100, 1000);
		return <Box>{makeKiroText(ret, 0) + '' + (ret === initialState[1] ? '+' : '')}</Box>;
	};
	return (
		<>
			<Typography color="text.primary" className="px-8 pt-10 font-medium text-14">
				Unique ads filter
			</Typography>
			<Box className="px-16 pb-20">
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

export default UniqueAdsFilterMenuCard;