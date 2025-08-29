import React, {useState} from 'react';
import {Box, Divider, styled, Button, Typography} from '@mui/material';

import {toggleNotificationStatusFilter, selectNotification, setNotificationStatusFilter} from '../../../store/notificationSlice';

import {HoverMenu, StyledMenuItem} from 'app/shared-components/StyleMenuComponents';
import {notificationStatusData} from 'app/shared-components/static/adminFilterData';
import StyledCheckBox from 'app/shared-components/StyledCheckbox';
import {useDispatch, useSelector} from 'react-redux';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import StyledBox from 'app/shared-components/StyledPaletteBox';
import StyledButton from 'app/shared-components/StyledAdvancedFilterButton';

const NotificationStatusItem = ({notificationStatus, selectedStatues, disabled}) => {
	const dispatch = useDispatch();
	return (
		<StyledMenuItem
			className={`flex items-center justify-between h-32 ${disabled ? 'opacity-80' : ''}`}
			disabled={disabled}
			onClick={() => !disabled && dispatch(setNotificationStatusFilter(notificationStatus.name))}
		>
			<Box className="flex items-center space-x-12">
				<span>{notificationStatus.label}</span>
			</Box>
			<Box className={`flex justify-between`}>
				<StyledCheckBox checked={selectedStatues.indexOf(notificationStatus.name) > -1} className="px-0" />
			</Box>
		</StyledMenuItem>
	);
};
const MenuCard = () => {
	const {status: selectedNotificationStatus} = useSelector(selectNotification);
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
						Notification Status
					</Typography>
				</StyledButton>
				<StyledCheckBox
					indeterminate={
						!!(
							selectedNotificationStatus &&
							selectedNotificationStatus.length &&
							selectedNotificationStatus.length !== notificationStatusData.length
						)
					}
					checked={selectedNotificationStatus && selectedNotificationStatus.length === notificationStatusData.length}
					className="px-4"
					onClick={() => dispatch(toggleNotificationStatusFilter())}
				/>
			</StyledBox>
			<Divider />
			<Box className="p-4">
				<Box className="my-6 mx-8"></Box>
				{notificationStatusData.map((notificationStatus, key) => (
					<NotificationStatusItem
						notificationStatus={notificationStatus}
						key={key}
						selectedStatues={selectedNotificationStatus}
						disabled={false}
					/>
				))}
			</Box>
		</Box>
	);
};

export const NotificationStatusMenu = ({open, handleClose, anchorEl, parentMenuItemRef, ...props}) => {
	return <HoverMenu {...{open, handleClose, anchorEl, parentMenuItemRef, ...props}} MenuCard={() => <MenuCard />} />;
};
