import React, { useState, useRef } from 'react';
import { Box } from '@mui/material';
import {ArrowForwardIcon, TimePeriodFilterIcon} from 'app/shared-components/svgs';
import {HoverMenu, StyledMenuItem, StyledScrollBox} from 'app/shared-components/StyleMenuComponents';
import { useSelector } from 'react-redux';
import { selectAdsFilters, setPageDatePeriod, setPageDateRange } from '../../../../store/filterSlice';
import {useTheme} from '@mui/material/styles';
import {selectAdsState} from '../../../../store/adsSlice';
import StyledIcon from 'app/shared-components/StyledIcon';
import TimePeriodMenuCard from 'app/shared-components/Filters/TimePeriodMenuCard';

export const MenuCard = ({onChange, pageDateRange = [], visibleToolBar = true}) => {
	const {isAdsLoading} = useSelector(selectAdsState);

	return (
		<TimePeriodMenuCard
			onChange={onChange}
			dateRange={pageDateRange}
			visibleToolBar={visibleToolBar}
			isLoading={isAdsLoading}
			setDatePeriod={setPageDatePeriod}
			setDateRange={setPageDateRange}
			resetElPos={5}
		/>
	);
};

export const TimePeriodMenu = ({open, handleClose, anchorEl, parentMenuItemRef, ...props}) => {
	const {pageDateRange} = useSelector(selectAdsFilters);

	return (
		<HoverMenu
			{...{open, handleClose, anchorEl, parentMenuItemRef, ...props}}
			bodyClassName="overflow-auto"
			MenuCard={() => <MenuCard pageDateRange={pageDateRange} />}
		/>
	);
};

const TimePeriodFilter = React.memo(({active = false}) => {
	const theme = useTheme();
	const [timePeriodStyle, setTimePeriodStyle] = useState('left-[-16px] sm:left-[280px]');
	const [timePeriodInline, setTimePeriodInline] = useState({});
	const [subStyle, setSubStyle] = useState('');

	const timePeriodFilterRef = useRef(null);

	const {pageDateRange} = useSelector(selectAdsFilters);

	const handleHover = () => {
		const timePeriodFilterRect = timePeriodFilterRef.current.getBoundingClientRect();
		const windowWidth = window.innerWidth,
			windowHeight = window.innerHeight;

		if (windowWidth < 600) {
			setSubStyle('overflow-auto !w-screen');
		}
		if (windowWidth - timePeriodFilterRect.right < 300) {
			setTimePeriodStyle('right-[-16px] sm:right-[280px]');
		} else {
			setTimePeriodStyle('left-[-16px] sm:left-[280px]');
		}

		let top, left;
		let calendarHeight = 392,
			calendarWidth = 576;

		if (timePeriodFilterRect.top + calendarHeight < windowHeight) {
			top = -12;
		} else {
			top = windowHeight - timePeriodFilterRect.bottom - calendarHeight + timePeriodFilterRect.height;
		}
		if (timePeriodFilterRect.right + calendarWidth > windowWidth) {
			left = windowWidth - timePeriodFilterRect.right - calendarWidth + timePeriodFilterRect.width - 6;
		} else {
			left = timePeriodFilterRect.width - 6;
		}
		setTimePeriodInline({top, left});
	};

	return (
		<Box
			className="group"
			ref={timePeriodFilterRef}
			sx={{
				'&:hover .scroll_menu_container': {
					opacity: 1,
					width: 'max-content',
					transform: 'scale(1)',
					overflow: 'visible !important',
				},
				'&:hover .scroll_menu_container > div': {
					padding: '4px 8px',
					margin: '4px 4px 2px',
				},
			}}
		>
			<StyledMenuItem className="flex items-center justify-between" id="page-date-range" aria-haspopup="true" onMouseEnter={handleHover}>
				<Box className="flex items-center justify-between w-full">
					<Box className="flex items-center space-x-10">
						<span className="relative flex items-center justify-center w-20 h-20">
							<StyledIcon active={active}>
								<TimePeriodFilterIcon stroke={theme.palette.text.primary} />
							</StyledIcon>
						</span>
						<span>Page Creation date</span>
					</Box>
					<Box className="mr-4">
						<ArrowForwardIcon />
					</Box>
				</Box>
				<StyledScrollBox
					className={`scroll_menu_container ${timePeriodStyle} pt-[4px] w-0 scale-95 opacity-0 transition-all overflow-hidden`}
					style={{...timePeriodInline}}
				>
					<Box className={`${subStyle} menu-card border dark:border-transparent min-w-[298px]`}>
						<Box className="menu-body">
							<MenuCard pageDateRange={pageDateRange} />
						</Box>
					</Box>
				</StyledScrollBox>
			</StyledMenuItem>
		</Box>
	);
});

export default TimePeriodFilter;