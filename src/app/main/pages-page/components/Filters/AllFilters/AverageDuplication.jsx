import React, { useState, useRef } from 'react';
import Box from '@mui/material/Box';
import {ArrowForwardIcon, AverageIcon} from 'app/shared-components/svgs';
import {HoverMenu, StyledMenuItem, StyledScrollBox} from 'app/shared-components/StyleMenuComponents';
import {pageInitialState, selectPagesFilter, setRangeFilter} from '../../../store/filterSlice';
import { useSelector } from 'react-redux';
import { useMediaQuery } from '@mui/material';
import StyledIcon from 'app/shared-components/StyledIcon';
import {makeKiroText} from 'app/utils';
import {useTheme} from '@mui/material/styles';
import AverageDuplicationMenuCard from 'app/shared-components/Filters/AverageDuplicationMenuCard';

const MenuCard = () => {
	const {pagesAverageDuplicates} = useSelector(selectPagesFilter);
	const initialState = [pageInitialState.pagesAverageDuplicates[0], pageInitialState.pagesAverageDuplicates[1]];

	return (
		<AverageDuplicationMenuCard averageDuplicates={pagesAverageDuplicates} initialState={initialState} setRangeFilter={setRangeFilter} filterName="pagesAverageDuplicates"></AverageDuplicationMenuCard>
	);
};

export const AverageDuplicationMenu = ({open, handleClose, anchorEl, parentMenuItemRef, ...props}) => {
	return <HoverMenu {...{open, handleClose, anchorEl, parentMenuItemRef, ...props}} MenuCard={() => <MenuCard />} />;
};

export default function AverageDuplication({active = false}) {
	const [anchorEl, setAnchorEl] = useState(null);
	const {pagesAverageDuplicates} = useSelector(selectPagesFilter);
	const theme = useTheme();
	const [open, setOpen] = useState(false);
	const [averageDuplicationStyle, setAverageDuplicationStyle] = useState('left-[-16px] sm:left-[286px]');

	const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
	const averageDuplicationFilterRef = useRef(null);

	const handleTooltipOpen = () => {
		setOpen(true);
	};

	const handleTooltipClose = () => {
		setOpen(false);
	};

	const handleHover = () => {
		const averageDuplicationFilterRect = averageDuplicationFilterRef.current.getBoundingClientRect();
		const windowWidth = window.innerWidth;

		if (windowWidth - averageDuplicationFilterRect.right < 300 && averageDuplicationFilterRect.left > 300) {
			setAverageDuplicationStyle('right-[-16px] sm:right-[266px]');
		} else {
			setAverageDuplicationStyle('left-[-16px] sm:left-[286px]');
		}
	};

	return (
		<Box className="group" ref={averageDuplicationFilterRef}>
			<StyledMenuItem
				className="flex items-center justify-between"
				id="average-duplication-menu-item"
				aria-haspopup="true"
				onClick={handleTooltipOpen}
				onMouseEnter={handleHover}
			>
				<Box className="flex items-center justify-between w-full">
					<Box className="flex items-center space-x-10">
						<span className="flex items-center justify-center w-20 h-20">
							<StyledIcon active={active}>
								<AverageIcon stroke={theme.palette.text.primary} />
							</StyledIcon>
						</span>
						<span>
							Average Duplicates{' '}
							{active &&
								`(${pagesAverageDuplicates.map((item) => makeKiroText(item)).join(' - ')}${
									pageInitialState.pagesAverageDuplicates[1] == pagesAverageDuplicates[1] ? '+' : ''
								})`}
						</span>
					</Box>
					<Box>
						<ArrowForwardIcon />
					</Box>
				</Box>
				<StyledScrollBox
					className={`${averageDuplicationStyle} top-[32px] sm:top-[-12px] pt-[4px] w-0 group-hover:w-max scale-95 group-hover:scale-100 opacity-0 group-hover:opacity-100 transition-all overflow-hidden`}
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
