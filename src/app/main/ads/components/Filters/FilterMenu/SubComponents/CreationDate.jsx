import React, { useEffect, useState } from 'react';
import {useDispatch, useSelector} from 'react-redux';
import { Box, Typography, Popover, styled, Divider } from '@mui/material';
import {
    TimePeriodFilterIcon,
    ResetIcon,
    ConfirmIcon
} from 'app/shared-components/svgs';
import FilterSubMenuItem from 'app/shared-components/Filters/FilterSubMenuItem';
import StyledDateRangePicker from 'app/shared-components/StyledDateRangePicker';
import {selectAdsFilters, setDatePeriod, setDateRange} from '../../../../store/filterSlice';
import {endOfDay, isSameDay, startOfDay, subDays} from 'date-fns';
import {enUS} from 'date-fns/locale';
import {selectAdsState} from '../../../../store/adsSlice';

export default function CreationDate({onChange}) {
    const dispatch = useDispatch();
    const [menuText, setMenuText] = useState("Creation date");
    const [anchorEl, setAnchorEl] = useState(null);
    const open = Boolean(anchorEl);
    
    const [isStartDate, setIsStartDate] = useState(true);
	const {isAdsLoading} = useSelector(selectAdsState);
    const {dateRange} = useSelector(selectAdsFilters);

	const yesterday = new Date();
	yesterday.setDate(yesterday.getDate() - 1);
	const oldDay = new Date();
	oldDay.setFullYear(yesterday.getFullYear() - 100);

	const [dtStart, setDtStart] = useState(dateRange.length < 1 || dateRange[0] == null ? yesterday : new Date(dateRange[0]));
	const [dtEnd, setDtEnd] = useState(dateRange.length < 1 || dateRange[1] == null ? yesterday : new Date(dateRange[1]));

	let customRanges = [];
    customRanges.push({
		label: 'Today',
		range: () => ({
			startDate: startOfDay(subDays(new Date(), 1)),
			endDate: startOfDay(subDays(new Date(), 1)),
			period: 1,
		}),
		isSelected(range) {
			const definedRange = this.range();
			return isSameDay(range.startDate, definedRange.startDate) && isSameDay(range.endDate, definedRange.endDate);
		},
	});
	customRanges.push({
		label: 'This Week',
		range: () => ({
			startDate: startOfDay(subDays(new Date(), 7)),
			endDate: startOfDay(subDays(new Date(), 1)),
			period: 7,
		}),
		isSelected(range) {
			const definedRange = this.range();
			return isSameDay(range.startDate, definedRange.startDate) && isSameDay(range.endDate, definedRange.endDate);
		},
	});
	customRanges.push({
		label: 'This Month',
		range: () => ({
			startDate: startOfDay(subDays(new Date(), 30)),
			endDate: startOfDay(subDays(new Date(), 1)),
			period: 30,
		}),
		isSelected(range) {
			const definedRange = this.range();
			return isSameDay(range.startDate, definedRange.startDate) && isSameDay(range.endDate, definedRange.endDate);
		},
	});
	customRanges.push({
		label: 'This Year',
		range: () => ({
			startDate: startOfDay(subDays(new Date(), 365)),
			endDate: startOfDay(subDays(new Date(), 1)),
			period: 365,
		}),
		isSelected(range) {
			const definedRange = this.range();
			return isSameDay(range.startDate, definedRange.startDate) && isSameDay(range.endDate, definedRange.endDate);
		},
	});

	const handleOnChange = (ranges) => {
		if (isAdsLoading) return;

		const {selection} = ranges;
		if (selection.period > 0) {
			setIsStartDate(true);
			selection.startDate.setHours(0);
			selection.startDate.setMinutes(0);
			selection.startDate.setSeconds(0);

			selection.endDate.setHours(23);
			selection.endDate.setMinutes(59);
			selection.endDate.setSeconds(59);
			setDtStart(selection.startDate);
			setDtEnd(selection.endDate);
			return;
		}
		var curDay = new Date();
		if (selection.startDate >= curDay) return;
		if (selection.endDate >= curDay) return;

		if (selection.startDate == null && selection.endDate == null) {
			if (!onChange) dispatch(setDateRange([]));
			else onChange([]);

			setDtStart(subDays(new Date(), 1));
			setDtEnd(subDays(new Date(), 1));
		} else if (selection.startDate.getTime() !== selection.endDate.getTime() || !isStartDate) {
			selection.startDate.setHours(0);
			selection.startDate.setMinutes(0);
			selection.startDate.setSeconds(0);

			selection.endDate.setHours(23);
			selection.endDate.setMinutes(59);
			selection.endDate.setSeconds(59);
			if (!onChange) {
                // dispatch(setDateRange([selection.startDate, selection.endDate]));
            }
			else onChange([selection.startDate, selection.endDate]);

			setDtStart(selection.startDate);
			setDtEnd(selection.endDate);
		} else {
			setDtStart(selection.startDate);
			setDtEnd(selection.endDate);
		}
		setIsStartDate((prev) => !prev);
	};

	enUS.localize.month = (monthNumber, opt) => {
		const date = new Date();
		date.setMonth(monthNumber);

		return date.toLocaleString('en-US', {
			month: 'long',
		});
	};
	enUS.localize.day = (dayNumber, opt) => {
		const dayString = 'SMTWTFS';
		return dayString.substring(dayNumber, dayNumber + 1);
	};
	enUS.options.weekStartsOn = 0;

    const handlePopoverOpen = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handlePopoverClose = () => {
        setAnchorEl(null);
    };

    const handleReset = () => {
        dispatch(setDateRange([]));
        setMenuText("Creation date");
        handlePopoverClose();
    };

    function formatDate(date) {
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-indexed
        const year = String(date.getFullYear()).slice(-2); // Get last two digits of the year
        
        return `${day}.${month}.${year}`;
    }

    const handleConfirm = () => {
        dispatch(setDateRange([dtStart, dtEnd]));
        if(dtStart === null && dtEnd === null) {
            setMenuText(`Creation date`);
        } else {
            setMenuText(`Creation date (${(formatDate(dtStart))}-${formatDate(dtEnd)})`);
        }
        handlePopoverClose();
    };

	return (
        <>
            <Box
                aria-owns={open ? 'mouse-over-popover' : undefined}
                aria-haspopup="true"
                onMouseEnter={handlePopoverOpen}
                onMouseLeave={handlePopoverClose}
            >
                <FilterSubMenuItem IconComponent={TimePeriodFilterIcon} text={menuText} isPopover={open} />
            </Box>
            <Popover
                id="mouse-over-popover"
                open={open}
                anchorEl={anchorEl}
                anchorOrigin={{
                    vertical: 'top',
                    horizontal: 'right',
                }}
                className='cursor-pointer'
                onClose={handlePopoverClose}
                sx={{
                    '& .MuiPaper-elevation': {
                        position: "relative !important",
                        maxWidth: "unset",
                        marginLeft: "15px"
                    }
                }}
            >
                <StyledDateRangePicker
                    onChange={handleOnChange}
                    showSelectionPreview={true}
                    ranges={[
                        {
                            startDate: dtStart,
                            endDate: dtEnd,
                            key: 'selection',
                        },
                    ]}
                    staticRanges={customRanges}
                    months={2}
                    direction="horizontal"
                    locale={enUS}
                    shownDate={null}
                    maxDate={isAdsLoading ? oldDay : yesterday}
                />
                <Divider className='mt-12' />
                <Box className="flex items-center justify-between p-6" sx={{ background: "#F5F5F5" }}>
                    <Box 
                        className="flex items-center space-x-4 p-4" 
                        sx={{
                            '&:hover': {
                                background: "white",
                                borderRadius: "4px",
                                border: "1px solid #BFBFBF"
                            }
                        }}
                        onClick={handleReset}
                    >
                        <ResetIcon stroke='#242424' width='10' height='12' />
                        <Typography className='text-10 font-medium' color="#3D3D3D">
                            Reset
                        </Typography>
                    </Box>
                    <Box 
                        className="flex items-center space-x-4 p-4" 
                        sx={{
                            '&:hover': {
                                background: "white",
                                borderRadius: "4px",
                                border: "1px solid #BFBFBF"
                            }
                        }}
                        onClick={handleConfirm}
                    >
                        <ConfirmIcon stroke='#242424' width='9' height='10' />
                        <Typography className='text-10 font-medium' color="#3D3D3D">
                            Confirm
                        </Typography>
                    </Box>
                </Box>
            </Popover>
        </>
	);
}