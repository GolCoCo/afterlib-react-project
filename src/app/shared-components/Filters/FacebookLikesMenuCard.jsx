import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import {formatLikes, getSliderPercentValue, getSliderRealValue, getSliderPercentV} from 'app/utils/index';
import { Typography, Box } from '@mui/material';
import StyledSlider from 'app/shared-components/StyledSlider';
import {makeKiroText} from 'app/utils';

const FacebookLikesMenuCard = ({pageLikes, initialState, setRangeFilter, displayText}) => {
	const dispatch = useDispatch();
	const [states, setStates] = useState(pageLikes);
	const [values, setValues] = useState([]);

	useEffect(() => {
		setStates(pageLikes);
	}, [pageLikes]);
	useEffect(() => {
		setValues(getSliderRealValue(states, initialState.pageLikes[0], initialState.pageLikes[1], 5000, 1000000));
	}, [states]);

	const transformSliderValue = (value) => {
		return `${formatLikes(value)}`;
	};

	const handleSliderChange = (e, value, saveValue = false) => {
		let selectedValue = getSliderPercentValue(value, initialState.pageLikes[0], initialState.pageLikes[1], 5000, 1000000);
		let updateValues = [states[0], states[1]];
		if (values[0] !== value[0]) {
			updateValues = [selectedValue[0], states[1]];
		} else if (values[1] !== value[1]) {
			updateValues = [states[0], selectedValue[1]];
		}
		setStates(updateValues);
		if (saveValue) {
			dispatch(setRangeFilter({name: 'pageLikes', value: updateValues}));
		}
	};

	const showValuesLabel = (value) => {
		let ret = getSliderPercentV(value, initialState.pageLikes[0], initialState.pageLikes[1], 5000, 1000000);
		return <Box>{makeKiroText(ret, 0) + '' + (ret === initialState.pageLikes[1] ? '+' : '')}</Box>;
	};

	return (
		<>
			<Typography color="text.primary" className="px-8 pt-10 font-medium text-14">
				{displayText}
			</Typography>
			<Box className="px-16 pb-20 mr-6">
				<StyledSlider
					min={initialState.pageLikes[0]}
					max={initialState.pageLikes[1]}
					inputVal={states}
					onChangeInputVal={(val) => {
						dispatch(setRangeFilter({name: 'pageLikes', value: val}));
						setStates(val);
					}}
					value={values}
					onChange={(e, value) => handleSliderChange(e, value, false)}
					getAriaValueText={transformSliderValue}
					onChangeCommitted={(e, value) => handleSliderChange(e, value, true)}
					showValuesLabel={showValuesLabel}
				/>
			</Box>
		</>
	);
};

export default FacebookLikesMenuCard;