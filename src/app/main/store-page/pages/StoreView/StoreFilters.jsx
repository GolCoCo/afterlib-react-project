import React, {useEffect, useState} from 'react';
import {Box, Button, Popover} from '@mui/material';
import {ArrowDownIcon, CloseIcon, TimePeriodIcon} from 'app/shared-components/svgs';
import {useSelector, useDispatch} from 'react-redux';
import {selectStoreData, setDateRange, setTimezone} from '../../store/storeSlice';
import moment from 'moment-timezone';
import StyledDateRangePicker from 'app/shared-components/StyledDateRangePicker';
import {StyledMenu, StyledMenuItem} from 'app/shared-components/StyleMenuComponents';
import userTimezones from '../../../../constants/timezones';

export default function StoreFilter() {
	const dispatch = useDispatch();
	const {dateRange, timezone} = useSelector(selectStoreData);
	const [timezoneAnchorEl, setTimezoneAnchorEl] = useState(null);
	const [anchorEl, setAnchorEl] = useState(null);
	const [timezoneState, setTimezoneState] = useState({name: 'Etc/GMT+12', displayName: 'International Date Line West'});
	const [isDatesVisible, setIsDatesVisible] = useState(false);

	useEffect(() => {
		if (dateRange.startDate && dateRange.endDate) {
			setIsDatesVisible(true);
		} else {
			setIsDatesVisible(false);
		}
	}, [dateRange]);

	const handleTimezoneClick = (event) => {
		setTimezoneAnchorEl(event.currentTarget);
	};

	const handleTimezoneClose = () => {
		setTimezoneAnchorEl(null);
	};

	const handleClick = (event) => {
		setAnchorEl(event.currentTarget);
	};

	const handleClose = () => {
		setAnchorEl(null);
	};

	const open = Boolean(anchorEl);
	const id = open ? 'simple-popover' : undefined;

	const sortByOpen = Boolean(timezoneAnchorEl);
	const sortById = sortByOpen ? 'simple-popover' : undefined;

	return (
		<Box className="mt-32 px-32 flex items-center space-x-8">
			<Button startIcon={<TimePeriodIcon />} color="secondary" variant="outlined" onClick={handleClick}>
				{isDatesVisible ? (
					`${moment(dateRange.startDate).format('MMMM D, YYYY')} to ${moment(dateRange.endDate).format('MMMM D, YYYY')}`
				) : (
					<span>Last 7 days</span>
				)}
				{isDatesVisible && (
					<Box
						size="small"
						className="pl-16 cursor-pointer"
						onClick={(e) => {
							e.stopPropagation();
							dispatch(setDateRange({startDate: null, endDate: null}));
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
					ranges={[{...dateRange, key: 'selection'}]}
					direction="horizontal"
				/>
			</Popover>
			<Button startIcon={<TimePeriodIcon />} color="secondary" variant="outlined" onClick={handleTimezoneClick}>
				(GMT{moment().tz(timezoneState.name).format('Z')}) {`${timezoneState.displayName} `}
				<ArrowDownIcon />
			</Button>
			<StyledMenu
				id={sortById}
				open={sortByOpen}
				anchorEl={timezoneAnchorEl}
				onClose={handleTimezoneClose}
				classes={{paper: '!min-w-160'}}
				style={{minWidth: 100}}
				anchorOrigin={{
					vertical: 'bottom',
					horizontal: 'left',
				}}
			>
				{userTimezones.map((timezoneProps, key) => (
					<StyledMenuItem
						key={key}
						className="flex items-center pl-8"
						onClick={() => {
							const newOffset = (moment().tz(timezoneProps.name).utcOffset() / 60) | 0;
							dispatch(setTimezone(newOffset));
							setTimezoneState(timezoneProps);
							handleTimezoneClose();
						}}
					>
						(GMT{moment().tz(timezoneProps.name).format('Z')}) {timezoneProps.displayName}
					</StyledMenuItem>
				))}
			</StyledMenu>
		</Box>
	);
}
