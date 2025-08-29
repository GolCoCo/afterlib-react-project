import React, {useEffect, useState} from 'react';
import {Button, Box, Popover} from '@mui/material';
import {CloseIcon, TimePeriodIcon} from 'app/shared-components/svgs';
import {useDispatch, useSelector} from 'react-redux';
import moment from 'moment';
import {selectPagesFilter, setDateRange} from '../../../store/filterSlice';
import StyledDateRangePicker from 'app/shared-components/StyledDateRangePicker';

export default function TimePeriod() {
	const dispatch = useDispatch();
	const [anchorEl, setAnchorEl] = useState(null);
	const {creationDate} = useSelector(selectPagesFilter);
	const [isDatesVisible, setIsDatesVisible] = useState(false);

	const handleClick = (event) => {
		setAnchorEl(event.currentTarget);
	};

	const handleClose = () => {
		setAnchorEl(null);
	};

	useEffect(() => {
		if (creationDate[0] && creationDate[1]) {
			setIsDatesVisible(true);
		} else {
			setIsDatesVisible(false);
		}
	}, [creationDate]);

	const open = Boolean(anchorEl);
	const id = open ? 'simple-popover' : undefined;

	return (
		<>
			<Button startIcon={<TimePeriodIcon />} color="secondary" variant="outlined" onClick={handleClick}>
				{isDatesVisible ? (
					`${moment(creationDate[0]).format('MMMM D, YYYY')} to ${moment(creationDate[1]).format('MMMM D, YYYY')}`
				) : (
					<span>Creation Date</span>
				)}
				{isDatesVisible && (
					<Box
						size="small"
						className="pl-16 cursor-pointer"
						onClick={(e) => {
							e.stopPropagation();
							dispatch(setDateRange(null));
						}}
					>
						<CloseIcon />
					</Box>
				)}
			</Button>
			<Popover
				id={id}
				open={open}
				anchorEl={anchorEl}
				onClose={handleClose}
				classes={{
					paper: 'rounded-8',
				}}
				anchorOrigin={{
					vertical: 'bottom',
					horizontal: 'left',
				}}
			>
				<StyledDateRangePicker
					onChange={(item) => dispatch(setDateRange(item.selection))}
					showSelectionPreview={true}
					moveRangeOnFirstSelection={false}
					months={2}
					ranges={[
						{
							startDate: creationDate[0],
							endDate: creationDate[1],
							key: 'selection',
						},
					]}
					direction="horizontal"
				/>
			</Popover>
		</>
	);
}
