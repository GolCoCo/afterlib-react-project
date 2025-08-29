import React, {useState} from 'react';
import {Box, Divider, styled, Button, Typography} from '@mui/material';

import {toggleNotificationTypeFilter, selectNotification, setNotificationTypeFilter} from '../../../store/notificationSlice';

import {HoverMenu, StyledMenuItem} from 'app/shared-components/StyleMenuComponents';
import {notificationTypeData} from 'app/shared-components/static/adminFilterData';
import StyledCheckBox from 'app/shared-components/StyledCheckbox';
import {useDispatch, useSelector} from 'react-redux';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import StyledBox from 'app/shared-components/StyledPaletteBox';
import StyledButton from 'app/shared-components/StyledAdvancedFilterButton';

const NotificationTypeItem = ({notificationType, selectedTypes, disabled}) => {
	const dispatch = useDispatch();
	return (
		<StyledMenuItem
			className={`flex items-center justify-between h-32 ${disabled ? 'opacity-80' : ''}`}
			disabled={disabled}
			onClick={() => !disabled && dispatch(setNotificationTypeFilter(notificationType.name))}
		>
			<Box className="flex items-center space-x-12">
				<span>{notificationType.label}</span>
			</Box>
			<Box className={`flex justify-between`}>
				<StyledCheckBox checked={selectedTypes.indexOf(notificationType.name) > -1} className="px-0" />
			</Box>
		</StyledMenuItem>
	);
};
const MenuCard = () => {
	const {type: selectedNotificationType} = useSelector(selectNotification);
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
						Notification Type
					</Typography>
				</StyledButton>
				<StyledCheckBox
					indeterminate={
						!!(selectedNotificationType && selectedNotificationType.length && selectedNotificationType.length !== notificationTypeData.length)
					}
					checked={selectedNotificationType && selectedNotificationType.length === notificationTypeData.length}
					className="px-4"
					onClick={() => dispatch(toggleNotificationTypeFilter())}
				/>
			</StyledBox>
			<Divider />
			<Box className="p-4">
				<Box className="my-6 mx-8"></Box>
				{notificationTypeData.map((notificationType, key) => (
					<NotificationTypeItem notificationType={notificationType} key={key} selectedTypes={selectedNotificationType} disabled={false} />
				))}
			</Box>
		</Box>
	);
};

export const NotificationTypeMenu = ({open, handleClose, anchorEl, parentMenuItemRef, ...props}) => {
	return <HoverMenu {...{open, handleClose, anchorEl, parentMenuItemRef, ...props}} MenuCard={() => <MenuCard />} />;
};
