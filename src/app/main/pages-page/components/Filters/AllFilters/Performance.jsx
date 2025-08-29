import React, { useState, useRef } from 'react';
import Box from '@mui/material/Box';
import {ArrowForwardIcon, PerformanceIcon} from 'app/shared-components/svgs';
import {HoverMenu, StyledMenuItem, StyledScrollBox} from 'app/shared-components/StyleMenuComponents';
import {pageInitialState, selectPagesFilter, setRangeFilter} from '../../../store/filterSlice';
import { useSelector } from 'react-redux';
import { useMediaQuery } from '@mui/material';
import StyledIcon from 'app/shared-components/StyledIcon';
import { makeKiroText } from 'app/utils';
import {useTheme} from '@mui/material/styles';
import PerformanceMenuCard from 'app/shared-components/Filters/PerformanceMenuCard';

const MenuCard = () => {
	const {performance} = useSelector(selectPagesFilter);
	const initialState = [pageInitialState.performance[0], pageInitialState.performance[1]];

	return (
		<PerformanceMenuCard
			performance={performance}
			initialState={initialState}
			setFilter={setRangeFilter}
			isNameFilter={true}
			displayName="Performance"
		></PerformanceMenuCard>
	);
};

export const PerformanceMenu = ({open, handleClose, anchorEl, parentMenuItemRef, ...props}) => {
	return <HoverMenu {...{open, handleClose, anchorEl, parentMenuItemRef, ...props}} MenuCard={() => <MenuCard />} />;
};

export default function PerformanceFilter({active = false}) {
	const {performance} = useSelector(selectPagesFilter);
	const theme = useTheme();
	const [open, setOpen] = useState(false);
	const [performanceStyle, setPerformanceStyle] = useState('left-[-16px] sm:left-[286px]');

	const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
	const performanceFilterRef = useRef(null);

	const handleTooltipOpen = () => {
		setOpen(true);
	};

	const handleTooltipClose = () => {
		setOpen(false);
	};

	const handleHover = () => {
		const performanceFilterRect = performanceFilterRef.current.getBoundingClientRect();
		const windowWidth = window.innerWidth;

		if (windowWidth - performanceFilterRect.right < 300 && performanceFilterRect.left > 300) {
			setPerformanceStyle('right-[-16px] sm:right-[266px]');
		} else {
			setPerformanceStyle('left-[-16px] sm:left-[286px]');
		}
	};

	return (
		<Box className="group" ref={performanceFilterRef}>
			<StyledMenuItem
				className="flex items-center justify-between"
				id="performance-menu"
				aria-haspopup="true"
				onClick={handleTooltipOpen}
				onMouseEnter={handleHover}
			>
				<Box className="flex items-center justify-between w-full">
					<Box className="flex items-center space-x-10">
						<span className="flex items-center justify-center w-20 h-20">
							<StyledIcon active={active}>
								<PerformanceIcon stroke={theme.palette.text.primary} />
							</StyledIcon>
						</span>
						<span>Performance {active && `(${performance.map((item) => makeKiroText(item)).join(' - ')})`}</span>
					</Box>
					<Box>
						<ArrowForwardIcon />
					</Box>
				</Box>
				<StyledScrollBox
					className={`${performanceStyle} top-[32px] sm:top-[-12px] pt-[4px] w-0 group-hover:w-max scale-95 group-hover:scale-100 opacity-0 group-hover:opacity-100 transition-all overflow-hidden`}
				>
					<Box className="menu-card group-hover:p-[4px_8px] group-hover:m-[4px_4px_2px] w-[298px] border dark:border-transparent">
						<Box className="menu-body">
							<MenuCard />
						</Box>
					</Box>
				</StyledScrollBox>
			</StyledMenuItem>
		</Box>
	);
}
