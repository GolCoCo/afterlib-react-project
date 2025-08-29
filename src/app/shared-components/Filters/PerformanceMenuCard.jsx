import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { Box, Typography } from '@mui/material';
import StyledSlider from 'app/shared-components/StyledSlider';

const PerformanceMenuCard = ({performance, initialState, setFilter, isNameFilter, displayName}) => {
	const dispatch = useDispatch();
	const [states, setStates] = useState(performance);
	useEffect(() => {
		setStates(performance);
	}, [performance]);

	return (
		<>
			<Typography color="text.primary" className="px-8 pt-10 font-medium text-14">
				{displayName}
			</Typography>
			<Box className="px-16 pb-20">
				<StyledSlider
					min={initialState[0]}
					max={initialState[1]}
					showPlus={false}
					inputVal={states}
					onChangeInputVal={(val) => {
                        if(isNameFilter) {
                            dispatch(setFilter({name: 'performance', value: val}));
						    setStates(val);
                        } else {
                            dispatch(setFilter(val));
                        }
					}}
					value={states}
					onChange={(e, value) => setStates(value)}
					onChangeCommitted={(e, value) => dispatch(setFilter(isNameFilter ? {name: 'performance', value: value} : value))}
				/>
			</Box>
		</>
	);
};

export default PerformanceMenuCard;