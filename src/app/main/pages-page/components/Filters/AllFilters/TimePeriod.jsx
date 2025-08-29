import React, { useState, useRef } from 'react';
import {Box, useMediaQuery} from '@mui/material';
import {ArrowForwardIcon, ResetIcon, TimePeriodIcon} from 'app/shared-components/svgs';
import {HoverMenu, StyledMenuItem, StyledScrollBox} from 'app/shared-components/StyleMenuComponents';
import { useSelector } from 'react-redux';
import { selectPagesFilter, setDateRange, setDatePeriod } from '../../../store/filterSlice';
import {useTheme} from '@mui/material/styles';
import {selectPagesData} from '../../../store/pagesSlice';
import StyledIcon from 'app/shared-components/StyledIcon';
import TimePeriodMenuCard from 'app/shared-components/Filters/TimePeriodMenuCard';

export const MenuCard = ({onChange, dateRange, visibleToolBar = true}) => {
	const {isPageLoading} = useSelector(selectPagesData);

	return (
		<TimePeriodMenuCard
			onChange={onChange}
			dateRange={dateRange}
			visibleToolBar={visibleToolBar}
			isLoading={isPageLoading}
			setDatePeriod={setDatePeriod}
			setDateRange={setDateRange}
			resetElPos={5}
		/>
	);
};

export const TimePeriodMenu = ({open, handleClose, anchorEl, parentMenuItemRef, ...props}) => {
	const {dateRange} = useSelector(selectPagesFilter);

	return (
		<HoverMenu
			{...{open, handleClose, anchorEl, parentMenuItemRef, ...props}}
			bodyClassName="overflow-auto"
			MenuCard={() => <MenuCard dateRange={dateRange} />}
		/>
	);
};

export default function TimePeriodFilter({active = false}) {
	const theme = useTheme();
	const [open, setOpen] = useState(false);
	const [timePeriodStyle, setTimePeriodStyle] = useState('left-[-16px] sm:left-[286px]');
	const [top, setTop] = useState(null);
	const [subStyle, setSubStyle] = useState('');

	const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
	const timePeriodFilterRef = useRef(null);

	const {dateRange} = useSelector(selectPagesFilter);

	const handleTooltipOpen = () => {
		setOpen(true);
	};

	const handleTooltipClose = () => {
		setOpen(false);
	};

	const handleHover = () => {
		const timePeriodFilterRect = timePeriodFilterRef.current.getBoundingClientRect();
		const windowWidth = window.innerWidth,
			windowHeight = window.innerHeight;

		setTop(isMobile ? 32 : -96);

		if (windowWidth < 600) {
			setSubStyle('overflow-auto !w-screen');
		}
		if (windowWidth - timePeriodFilterRect.right < 300 && timePeriodFilterRect.left > 300) {
			setTimePeriodStyle('right-[-16px] sm:right-[266px]');
			setTop(isMobile ? 32 : 0 - timePeriodFilterRect.top);
		} else {
			setTimePeriodStyle('left-[-16px] sm:left-[286px]');
		}
		if (timePeriodFilterRect.bottom + 350 < windowHeight) {
			setTop(-12);
		} else {
			const offset = windowHeight - timePeriodFilterRect.bottom - 350;
			setTop(offset);
		}
	};

	return (
		<Box className="group" ref={timePeriodFilterRef}>
			<StyledMenuItem
				className="flex items-center justify-between"
				id="format-list-menu"
				aria-haspopup="true"
				onClick={handleTooltipOpen}
				onMouseEnter={handleHover}
			>
				<Box className="flex items-center justify-between w-full">
					<Box className="flex items-center space-x-10">
						<span className="flex items-center justify-center w-20 h-20">
							<StyledIcon active={active}>
								<TimePeriodIcon stroke={theme.palette.text.primary} />
							</StyledIcon>
						</span>
						<span>Creation Date</span>
					</Box>
					<Box>
						<ArrowForwardIcon />
					</Box>
				</Box>
				<StyledScrollBox
					className={`${timePeriodStyle} pt-[4px] w-0 group-hover:w-max scale-95 group-hover:scale-100 opacity-0 group-hover:opacity-100 transition-all overflow-hidden`}
					style={{top: `${top}px`}}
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
}