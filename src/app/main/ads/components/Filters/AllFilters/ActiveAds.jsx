import React from 'react';
import Box from '@mui/material/Box';
import {ArrowForwardIcon, DuplicationIcon} from 'app/shared-components/svgs';
import { HoverMenu } from 'app/shared-components/StyleMenuComponents';
import { useSelector } from 'react-redux';
import {selectAdsFilters, setActiveAdsFilter} from '../../../store/filterSlice';
import StyledHoverMenu from 'app/shared-components/StyledHoverMenu';
import SliderFilterMenuCard from 'app/shared-components/Filters/SliderFilterMenuCard';

const MenuCard = () => {
	const {duplicates} = useSelector(selectAdsFilters);
	const initialState = [0, 1000];
	const filterRange = [50, 200];

	return (
		<SliderFilterMenuCard
			selectFilter={duplicates}
			initialState={initialState}
			setFilter={setActiveAdsFilter}
			isNameFilter={false}
			filterRange={filterRange}
			displayName="Active Ads"
		></SliderFilterMenuCard>
	);
};

export const ActiveAdsMenu = ({open, handleClose, anchorEl, parentMenuItemRef, ...props}) => {
	return <HoverMenu {...{open, handleClose, anchorEl, parentMenuItemRef, ...props}} MenuCard={() => <MenuCard />} />;
};

export default function ActiveAdsFilter({eventMethod}) {
	const {duplicates} = useSelector(selectAdsFilters);

	return (
		<StyledHoverMenu
			title={
				<Box className="menu-card">
					<Box className="menu-body">
						<MenuCard />
					</Box>
				</Box>
			}
			placement="right"
		>
			<Box className="flex items-center justify-between w-full" style={{padding: '6px 8px'}}>
				<Box className="flex items-center space-x-10 font-medium">
					<span className="flex items-center justify-center w-20 h-20">
						<DuplicationIcon size="20" />
					</span>
					<span>Active Ads</span>
				</Box>
				<Box>
					<ArrowForwardIcon />
				</Box>
			</Box>
		</StyledHoverMenu>
	);
}
