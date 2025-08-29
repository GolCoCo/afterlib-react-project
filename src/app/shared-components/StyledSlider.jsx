import React from 'react';
import {Box, Input, Slider, styled, Typography} from '@mui/material';
import {useEffect, useState} from 'react';

const StyledInput = styled(Input)(({theme}) => ({
	lineHeight: '16px',
	fontSize: 12,
	fontWeight: 'normal',
	fontFamily: 'Roboto',
	padding: 8,
	color: theme.palette.text.secondary,
	border: `1px solid ${theme.palette.text.primary_10}`,
	borderRadius: 8,
	minHeight: 34,
	height: 34,
	'& input': {
		width: '100%',
	},
	'&:focus': {
		boxShadow: '0px 4px 6px 0px #0A13351F',
	},
	'&:before': {
		borderBottom: 'none !important',
	},
	'&:after': {
		borderBottom: 'none !important',
	},
}));

const StyledSlider = styled(({noLimit, showValuesLabel = undefined, inputVal, onChangeInputVal, showPlus = true, ...props}) => {
	const [value, setValue] = useState(inputVal);
	const [isFocused, setIsFocused] = useState(false);

	useEffect(() => {
		setValue(inputVal);
	}, [inputVal]);

	const onChangeInputValue = (newVal, index) => {
		if (isNaN(newVal)) return;

		let newList = [...value];
		newList[index] = newVal;

		setValue(newList);
	};

	const onPressEnter = (e) => {
		setIsFocused(false);
		let tempVal = [...value];
		if (value[0] > value[1]) {
			tempVal[0] = value[1];
		}
		setValue(tempVal);
		onChangeInputVal && onChangeInputVal(tempVal);
	};

	return (
		<Box style={{width: 250}}>
			<Box>
				<Slider step={1} color="cta" size="small" valueLabelDisplay="off" {...props} />
			</Box>
			<Box className="flex -mx-8">
				<Box className="flex-1 min-w-0">
					<StyledInput
						// min={props.min}
						// max={props.max}
						value={value[0]}
						onChange={(evt) => onChangeInputValue(parseInt(evt.target.value), 0)}
						onBlur={onPressEnter}
						onPressEnter={onPressEnter}
						placeholder='min.'
					/>
				</Box>
				<Box className="">
					<Typography className="px-8 font-medium text-12" style={{marginTop: 8}}>
						–
					</Typography>
				</Box>
				<Box className="flex-1 min-w-0">
					<StyledInput
						// min={props.min}
						// max={props.max}
						value={value[1] >= props.max ? (isFocused ? props.max : props.max + (showPlus ? '+' : '')) : value[1]}
						onChange={(evt) => onChangeInputValue(parseInt(evt.target.value), 1)}
						onBlur={onPressEnter}
						onPressEnter={onPressEnter}
						onFocus={() => setIsFocused(true)}
						placeholder='max.'
					/>
				</Box>
			</Box>
		</Box>
	);
})(({theme}) => ({
	'& .MuiSlider-valueLabel.MuiSlider-valueLabelOpen': {
		transform: 'translateY(100%) scale(1)',
		background: 'none',
		color: theme.palette.text.primary,
		fontSize: 14,
		fontWeight: 500,
	},
	'&.Mui-disabled .MuiSlider-valueLabel': {
		color: theme.palette.text.disabled,
	},
}));

export default StyledSlider;
