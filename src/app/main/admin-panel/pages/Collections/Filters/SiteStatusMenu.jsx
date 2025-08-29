import React, {useState} from 'react';
import {Box, Divider, styled, Button, Typography} from '@mui/material';

import {toggleSiteStatusFilter, selectCollection, setSiteStatusFilter} from '../../../store/collectionSlice';

import {HoverMenu, StyledMenuItem} from 'app/shared-components/StyleMenuComponents';
import {siteStatusData} from 'app/shared-components/static/adminFilterData';
import StyledCheckBox from 'app/shared-components/StyledCheckbox';
import {useDispatch, useSelector} from 'react-redux';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import StyledBox from 'app/shared-components/StyledPaletteBox';
import StyledButton from 'app/shared-components/StyledAdvancedFilterButton';

const SiteStatusItem = ({siteStatus, selectedStatues, disabled}) => {
	const dispatch = useDispatch();
	return (
		<StyledMenuItem
			className={`flex items-center justify-between h-32 ${disabled ? 'opacity-80' : ''}`}
			disabled={disabled}
			onClick={() => !disabled && dispatch(setSiteStatusFilter(siteStatus.name))}
		>
			<Box className="flex items-center space-x-12">
				<span>{siteStatus.label}</span>
			</Box>
			<Box className={`flex justify-between`}>
				<StyledCheckBox checked={selectedStatues.indexOf(siteStatus.name) > -1} className="px-0" />
			</Box>
		</StyledMenuItem>
	);
};
const MenuCard = () => {
	const {siteStatuses: selectedSiteStatues} = useSelector(selectCollection);
	const dispatch = useDispatch();
	return (
		<Box>
			<StyledBox className="flex p-4 cursor-pointer">
				<StyledButton
					className="flex items-center justify-start w-full sm:h-72 border-b-1 py-6 px-8"
					startIcon={
						<FilterAltIcon>
							<FilterAltIcon />
						</FilterAltIcon>
					}
					sx={{padding: 0}}
				>
					<Typography className="font-medium text-14" color="#50CD89">
						Collection Site Status
					</Typography>
				</StyledButton>
				<StyledCheckBox
					indeterminate={!!(selectedSiteStatues && selectedSiteStatues.length && selectedSiteStatues.length !== siteStatusData.length)}
					checked={selectedSiteStatues && selectedSiteStatues.length === siteStatusData.length}
					className="px-4"
					onClick={() => dispatch(toggleSiteStatusFilter())}
				/>
			</StyledBox>
			<Divider />
			<Box className="p-4">
				<Box className="my-6 mx-8"></Box>
				{siteStatusData.map((siteStatus, key) => (
					<SiteStatusItem siteStatus={siteStatus} key={key} selectedStatues={selectedSiteStatues} disabled={false} />
				))}
			</Box>
		</Box>
	);
};

export const SiteStatusMenu = ({open, handleClose, anchorEl, parentMenuItemRef, ...props}) => {
	return <HoverMenu {...{open, handleClose, anchorEl, parentMenuItemRef, ...props}} MenuCard={() => <MenuCard />} />;
};
