import React from 'react';
import Box from '@mui/material/Box';
import {useTheme} from '@mui/material/styles';
import {CloseIcon} from 'app/shared-components/svgs';
import {HoverMenu, StyledMenuItem} from 'app/shared-components/StyleMenuComponents';
import {selectAdsFilters, setEuropeanTargetedFilter} from '../../../../store/filterSlice';
import {useDispatch, useSelector} from 'react-redux';
import {setShowEuropeFilter} from 'app/main/ads/store/adsSlice';
import EuropeanTargetedMenuItem from 'app/shared-components/Filters/EuropeanTargetedMenuItem';

const valueList = [
	{
		id: 1,
		value: 'europe',
		label: 'European region-targeted',
	},
];

export const EuropeanTargetedMenu = ({open, handleClose, anchorEl, parentMenuItemRef, ...props}) => {
	const {european_targeted} = useSelector(selectAdsFilters);

	return (
		<HoverMenu
			{...{open, handleClose, anchorEl, parentMenuItemRef, ...props}}
			anchorOrigin={{
				vertical: 'bottom',
				horizontal: 'center',
			}}
			transformOrigin={{
				vertical: 'top',
				horizontal: 'center',
			}}
			MenuCard={() => valueList.map((value, key) => <EuropeanTargetedMenuItem item={value} key={key} value={european_targeted} setEuropeanTargetedFilter={setEuropeanTargetedFilter} />)}
		/>
	);
};

export default function EuropeanTargetedFilter() {
	const theme = useTheme();
	const bgColor = theme.palette.background.default;

	const dispatch = useDispatch();

	const handleCloseFilter = () => {
		dispatch(setShowEuropeFilter(false));
	};

	return (
		<StyledMenuItem className="flex items-center justify-between" sx={{backgroundColor: bgColor}}>
			<Box className="flex items-start justify-between w-full">
				<Box className="flex items-start space-x-10 font-medium max-w-256">
					<span className="pr-24 font-normal text-12" style={{wordWrap: 'break-word', whiteSpace: 'normal'}}>
						This filter show ads that have any kind of activity in EU countries
					</span>
				</Box>
				<Box className="w-20 h-20 px-6 py-6" style={{marginRight: 2}} onClick={handleCloseFilter}>
					<CloseIcon stroke="#9696B2" />
				</Box>
			</Box>
		</StyledMenuItem>
	);
}