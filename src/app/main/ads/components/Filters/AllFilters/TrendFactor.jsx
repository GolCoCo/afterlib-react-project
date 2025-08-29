import React, {useEffect, useState, useRef} from 'react';
import Box from '@mui/material/Box';
import {ArrowForwardIcon, RocketFilter} from 'app/shared-components/svgs';
import {HoverMenu, StyledMenuItem} from 'app/shared-components/StyleMenuComponents';
import StyledSlider from 'app/shared-components/StyledSlider';
import {useDispatch, useSelector} from 'react-redux';
import {selectAdsFilters, setTrendFactorFilter} from '../../../store/filterSlice';
import {Typography} from '@mui/material';
import PerformanceMenuCard from 'app/shared-components/Filters/PerformanceMenuCard';

const MenuCard = () => {
	const {trendFactor} = useSelector(selectAdsFilters);
	const initialState = [0, 100];

	return (
		<PerformanceMenuCard
			performance={trendFactor}
			initialState={initialState}
			setFilter={setTrendFactorFilter}
			isNameFilter={false}
			displayName="Trend Factor"
		></PerformanceMenuCard>
	);
};

export const TrendFactorMenu = ({open, handleClose, anchorEl, parentMenuItemRef, ...props}) => {
	return (
		<HoverMenu
			{...{open, handleClose, anchorEl, parentMenuItemRef, ...props}}
			MenuCard={() => <MenuCard />}
		/>
	);
};

export default function TrendFactorFilter({eventMethod}) {
	const [anchorEl, setAnchorEl] = useState(null);
	const {trendFactor} = useSelector(selectAdsFilters);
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
        id="format-list-menu"
        aria-controls={open ? "format-menu" : undefined}
        aria-haspopup="true"
        aria-expanded={open ? "true" : undefined}
        itemstate={open ? "active" : undefined}
        onMouseEnter={handleClick}
      > */}
			<Box ref={menuItemRef} className="flex items-center justify-between w-full" {...BoxProps} style={{padding: '6px 4px'}}>
				<Box className="flex items-center space-x-10 font-medium">
					<span className="flex items-center justify-center w-20 h-20">
						<RocketFilter size="20" />
					</span>
					<span>Trend Factor</span>
				</Box>
				<Box>
					<ArrowForwardIcon />
				</Box>
			</Box>
			{/* </StyledMenuItem> */}

			{/* Styled Menu */}
			<TrendFactorMenu {...{open, handleClose, anchorEl}} parentMenuItemRef={menuItemRef} />
		</>
	);
}
