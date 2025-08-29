import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import StyledSlider from 'app/shared-components/StyledSlider';
import { Typography, Box } from '@mui/material';

const AverageDuplicationMenuCard = ({averageDuplicates, initialState, setRangeFilter, filterName}) => {
	const dispatch = useDispatch();
	const [states, setStates] = useState(averageDuplicates);

	useEffect(() => {
		setStates(averageDuplicates);
	}, [averageDuplicates]);

	return (
		<>
			<Typography color="text.primary" className="px-8 pt-10 font-medium text-14">
				Average Duplicates
			</Typography>
			<Box className="px-16 pb-20">
				<StyledSlider
					min={initialState[0]}
					max={initialState[1]}
					inputVal={states}
					onChangeInputVal={(val) => dispatch(setRangeFilter({name: filterName, value: val}))}
					value={states}
					onChange={(e, values) => setStates(values)}
					onChangeCommitted={(e, value) =>
						dispatch(
							setRangeFilter({
								name: filterName,
								value: value,
							}),
						)
					}
				/>
			</Box>
		</>
	);
};

export default AverageDuplicationMenuCard;