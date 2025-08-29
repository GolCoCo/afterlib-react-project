import React, {useEffect, useState, useRef} from 'react';
import {Box, useMediaQuery} from '@mui/material';
import {ArrowForwardIcon, TimePeriodFilterIcon} from 'app/shared-components/svgs';
import {HoverMenu, StyledMenuItem, StyledScrollBox} from 'app/shared-components/StyleMenuComponents';
import {useDispatch, useSelector} from 'react-redux';
import StyledDateRangePicker from 'app/shared-components/StyledDateRangePicker';
import {adsFilterInitialState, selectAdsFilters, setDatePeriod, setDateRange} from '../../../store/filterSlice';
import {endOfDay, isSameDay, startOfDay, subDays} from 'date-fns';
import {filterUpdatedValuesExt} from 'app/utils/index';
import {useTheme} from '@mui/material/styles';
import {enUS} from 'date-fns/locale';
import StyledHoverMenu from 'app/shared-components/StyledHoverMenu';
import {selectAdsState} from '../../../store/adsSlice';
import StyledIcon from 'app/shared-components/StyledIcon';

export const MenuCard = ({onChange, dateRange, visibleToolBar = true}) => {
	const dispatch = useDispatch();
	const [isStartDate, setIsStartDate] = useState(true);
	const {isAdsLoading} = useSelector(selectAdsState);

	const yesterday = new Date();
	yesterday.setDate(yesterday.getDate() - 1);
	const oldDay = new Date();
	oldDay.setFullYear(yesterday.getFullYear() - 100);

	const [dtStart, setDtStart] = useState(dateRange.length < 1 || dateRange[0] == null ? yesterday : new Date(dateRange[0]));
	const [dtEnd, setDtEnd] = useState(dateRange.length < 1 || dateRange[1] == null ? yesterday : new Date(dateRange[1]));

	let customRanges = [];
	customRanges.push({
		label: 'Last 7 days',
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
		label: 'Last 14 days',
		range: () => ({
			startDate: startOfDay(subDays(new Date(), 14)),
			endDate: startOfDay(subDays(new Date(), 1)),
			period: 14,
		}),
		isSelected(range) {
			const definedRange = this.range();
			return isSameDay(range.startDate, definedRange.startDate) && isSameDay(range.endDate, definedRange.endDate);
		},
	});
	customRanges.push({
		label: 'Last 30 days',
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
		label: 'Last 365 days',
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
	customRanges.push({
		label: 'All time',
		range: () => ({
			startDate: new Date(2022, 0, 1),
			endDate: endOfDay(subDays(new Date(), 1), {weekStartsOn: 1}),
			period: 0,
		}),
		isSelected(range) {
			const definedRange = this.range();
			return isSameDay(range.startDate, definedRange.startDate) && isSameDay(range.endDate, definedRange.endDate);
		},
	});
	if (dateRange.length > 0) {
		customRanges.push({
			label: '',
			range: () => {
				return {startDate: null, endDate: null};
			},
			value: 'reset',
			isSelected: () => false,
		});
	}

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
			dispatch(setDatePeriod(selection.period));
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
			if (!onChange) dispatch(setDateRange([selection.startDate, selection.endDate]));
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

	return (
		<StyledDateRangePicker
			className={visibleToolBar ? '' : 'hide-toolbar'}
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
	);
};

export const TimePeriodMenu = ({open, handleClose, anchorEl, parentMenuItemRef, ...props}) => {
	const {dateRange} = useSelector(selectAdsFilters);

	return (
		<HoverMenu
			{...{open, handleClose, anchorEl, parentMenuItemRef, ...props}}
			bodyClassName="overflow-auto"
			MenuCard={() => <MenuCard dateRange={dateRange} />}
		/>
	);
};

const TimePeriodFilter = React.memo(({active = false}) => {
	const theme = useTheme();
	const [timePeriodStyle, setTimePeriodStyle] = useState('left-[-16px] sm:left-[266px]');
	const [timePeriodInline, setTimePeriodInline] = useState({});
	const [subStyle, setSubStyle] = useState('');

	const timePeriodFilterRef = useRef(null);

	const {dateRange} = useSelector(selectAdsFilters);

	const handleHover = () => {
		const timePeriodFilterRect = timePeriodFilterRef.current.getBoundingClientRect();
		const windowWidth = window.innerWidth,
			windowHeight = window.innerHeight;

		if (windowWidth < 600) {
			setSubStyle('overflow-auto !w-screen');
		}
		if (windowWidth - timePeriodFilterRect.right < 300) {
			setTimePeriodStyle('right-[-16px] sm:right-[266px]');
		} else {
			setTimePeriodStyle('left-[-16px] sm:left-[266px]');
		}

		if (timePeriodFilterRect.bottom + 350 < windowHeight) {
			setTimePeriodInline({top: -12});
		} else {
			const offset = windowHeight - timePeriodFilterRect.bottom - 350;
			setTimePeriodInline({top: offset});
		}
	};

	return (
		<Box className="group" ref={timePeriodFilterRef}>
			<StyledMenuItem className="flex items-center justify-between" id="format-list-menu" aria-haspopup="true" onMouseEnter={handleHover}>
				<Box className="flex items-center justify-between w-full">
					<Box className="flex items-center space-x-10">
						<span className="relative flex items-center justify-center w-20 h-20">
							<StyledIcon active={active}>
								<TimePeriodFilterIcon stroke={theme.palette.text.primary} />
							</StyledIcon>
						</span>
						<span>Creation date</span>
					</Box>
					<Box className="mr-8">
						<ArrowForwardIcon />
					</Box>
				</Box>
				<StyledScrollBox
					className={`${timePeriodStyle} pt-[4px] w-0 group-hover:w-max scale-95 group-hover:scale-100 opacity-0 group-hover:opacity-100 transition-all overflow-hidden`}
					style={{...timePeriodInline}}
				>
					<Box
						className={`${subStyle} menu-card group-hover:p-[4px_8px] group-hover:m-[4px_4px_2px] border dark:border-transparent min-w-[298px]`}
					>
						<Box className="menu-body">
							<MenuCard dateRange={dateRange} />
						</Box>
					</Box>
				</StyledScrollBox>
			</StyledMenuItem>
		</Box>
	);
});

export default TimePeriodFilter;
