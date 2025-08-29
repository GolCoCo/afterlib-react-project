import React, {useEffect, useState, useRef} from 'react';
import Box from '@mui/material/Box';
import {ArrowForwardIcon, AverageIcon} from 'app/shared-components/svgs';
import {HoverMenu, StyledMenuItem, StyledScrollBox} from 'app/shared-components/StyleMenuComponents';
import {adsFilterInitialState, selectAdsFilters, setRangeFilter} from '../../../../store/filterSlice';
import { useSelector } from 'react-redux';
import { useMediaQuery } from '@mui/material';
import StyledIcon from 'app/shared-components/StyledIcon';
import {makeKiroText} from 'app/utils';
import {useTheme} from '@mui/material/styles';
import StyledHoverMenu from 'app/shared-components/StyledHoverMenu';
import AverageDuplicationMenuCard from 'app/shared-components/Filters/AverageDuplicationMenuCard';

const MenuCard = () => {
	const {pageAverageDuplicates} = useSelector(selectAdsFilters);
	const initialState = [adsFilterInitialState.pageAverageDuplicates[0], adsFilterInitialState.pageAverageDuplicates[1]];

	return (
		<AverageDuplicationMenuCard averageDuplicates={pageAverageDuplicates} initialState={initialState} setRangeFilter={setRangeFilter} filterName="pageAverageDuplicates"></AverageDuplicationMenuCard>
	);
};

export const AverageDuplicationMenu = ({open, handleClose, anchorEl, parentMenuItemRef, ...props}) => {
	return <HoverMenu {...{open, handleClose, anchorEl, parentMenuItemRef, ...props}} MenuCard={() => <MenuCard />} />;
};

export default function AverageDuplication({active = false, handleOpen}) {
	const [anchorEl, setAnchorEl] = useState(null);
	const {pageAverageDuplicates} = useSelector(selectAdsFilters);
	const [showSelection, setShowSelection] = useState(false);
	const theme = useTheme();
	const [open, setOpen] = useState(false);
	const [averageDuplicationStyle, setAverageDuplicationStyle] = useState('left-[-16px] sm:left-[280px]');
	const averageDuplicationFilterRef = useRef(null);

	const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

	const handleTooltipOpen = () => {
		setOpen(true);
		handleOpen(true);
	};

	const handleTooltipClose = () => {
		setOpen(false);
		handleOpen(false);
	};

	const handleHover = () => {
		const averageDuplicationFilterRect = averageDuplicationFilterRef.current.getBoundingClientRect();
		const windowWidth = window.innerWidth;

		if (windowWidth - averageDuplicationFilterRect.right < 300) {
			setAverageDuplicationStyle('right-[-16px] sm:right-[280px]');
		} else {
			setAverageDuplicationStyle('left-[-16px] sm:left-[280px]');
		}
	};

	useEffect(() => {
		if (
			pageAverageDuplicates[0] > adsFilterInitialState.pageAverageDuplicates[0] ||
			pageAverageDuplicates[1] < adsFilterInitialState.pageAverageDuplicates[1]
		) {
			setShowSelection(true);
		} else {
			setShowSelection(false);
		}
	}, [pageAverageDuplicates]);
	return (
		<Box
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
			ref={averageDuplicationFilterRef}
		>
			<StyledHoverMenu>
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
								<StyledIcon active={showSelection}>
									<AverageIcon stroke={theme.palette.text.primary} />
								</StyledIcon>
							</span>
							<span>
								Average Duplicates{' '}
								{showSelection &&
									`(${pageAverageDuplicates.map((item) => makeKiroText(item)).join(' - ')}${
										adsFilterInitialState.pageAverageDuplicates[1] == pageAverageDuplicates[1] ? '+' : ''
									})`}
							</span>
						</Box>
						<Box className="mr-4">
							<ArrowForwardIcon />
						</Box>
					</Box>
					<StyledScrollBox
						className={`scroll_menu_container ${averageDuplicationStyle} top-[32px] sm:top-[-12px] pt-[4px] w-0 scale-95 opacity-0 transition-all overflow-hidden`}
					>
						<Box className="menu-card border dark:border-transparent min-w-[298px]">
							<Box className="menu-body">
								<MenuCard />
							</Box>
						</Box>
					</StyledScrollBox>
				</StyledMenuItem>
			</StyledHoverMenu>
		</Box>
	);
}
