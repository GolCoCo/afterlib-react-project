import React from 'react';
import Box from '@mui/material/Box';
import { CloseIcon } from 'app/shared-components/svgs';
import {HoverMenu, StyledMenuItem} from 'app/shared-components/StyleMenuComponents';
import {selectAdsFilters, setEuropeanTargetedFilter} from '../../../store/filterSlice';
import { useSelector } from 'react-redux';
import {ThemeConfigColor} from '../util';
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
			MenuCard={() => valueList.map((value, key) => <EuropeanTargetedMenuItem item={value} key={key} value={european_targeted} setEuropeanTargetedFilter={setEuropeanTargetedFilter} />)}
		/>
	);
};

export default function EuropeanTargetedFilter({handleCloseFilter, disabled}) {
	return (
		<StyledMenuItem
			key="european-targeted"
			className={'flex items-center justify-between rounded ' + (disabled ? 'disabled' : '')}
			style={{background: ThemeConfigColor('palette.background.default')}}
		>
			<Box className="flex items-start justify-between w-full">
				<Box className="flex items-start space-x-10 font-medium">
					<span
						className="pr-24 font-normal text-12"
						style={{
							wordWrap: 'break-word',
							whiteSpace: 'normal',
							width: 245,
						}}
					>
						These filters show ads that have any kind of activity in EU countries
					</span>
				</Box>
				<Box className="w-20 h-20 px-6 py-6" style={{marginRight: 2}} onClick={handleCloseFilter}>
					<CloseIcon stroke="#9696B2" />
				</Box>
			</Box>
		</StyledMenuItem>
	);
}
