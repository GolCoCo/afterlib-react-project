import React, { useState, useRef } from 'react';
import Box from '@mui/material/Box';
import {ArrowForwardIcon, PerformanceIcon} from 'app/shared-components/svgs';
import {HoverMenu, StyledMenuItem} from 'app/shared-components/StyleMenuComponents';
import {adsFilterInitialState, selectAdsFilters, setPerformanceFilter} from '../../../store/filterSlice';
import { useSelector } from 'react-redux';
import PerformanceMenuCard from 'app/shared-components/Filters/PerformanceMenuCard';

const MenuCard = () => {
	const {performance} = useSelector(selectAdsFilters);
	const initialState = [adsFilterInitialState.performance[0], adsFilterInitialState.performance[1]];

	return (
		<PerformanceMenuCard
			performance={performance}
			initialState={initialState}
			setFilter={setPerformanceFilter}
			isNameFilter={false}
			displayName="Performance"
		></PerformanceMenuCard>
	);
};

export const PerformanceMenu = ({open, handleClose, anchorEl, parentMenuItemRef, ...props}) => {

	return (
		<HoverMenu
			{...{open, handleClose, anchorEl, parentMenuItemRef, ...props}}
			MenuCard={() => <MenuCard />}
		/>
	);
};

export default function PerformanceFilter({eventMethod}) {
	const [anchorEl, setAnchorEl] = useState(null);
	const {performance} = useSelector(selectAdsFilters);
	const menuItemRef = useRef(null);
	const open = Boolean(anchorEl);
	const handleClick = (event) => {
		setAnchorEl(event.currentTarget);
	};
	const handleClose = () => {
		setAnchorEl(null);
	};

	const BoxProps = eventMethod === 'click' ? {onClick: handleClick} : {onMouseEnter: handleClick};

	return (
		<>
			{/* <StyledMenuItem
        className="flex items-center justify-between"
        id="performance-menu"
        aria-controls={open ? "performance-menu" : undefined}
        aria-haspopup="true"
        aria-expanded={open ? "true" : undefined}
        itemstate={open ? "active" : undefined}
        onMouseEnter={handleClick}
      > */}
			<Box ref={menuItemRef} className="flex items-center justify-between w-full" {...BoxProps} style={{padding: '6px 8px'}}>
				<Box className="flex items-center space-x-10 font-medium">
					<span className="flex items-center justify-center w-20 h-20">
						<PerformanceIcon />
					</span>
					<span>Performance</span>
				</Box>
				<Box>
					<ArrowForwardIcon />
				</Box>
			</Box>
			{/* </StyledMenuItem> */}

			{/* Styled Menu */}
			<PerformanceMenu {...{open, handleClose, anchorEl}} parentMenuItemRef={menuItemRef} />
		</>
	);
}
