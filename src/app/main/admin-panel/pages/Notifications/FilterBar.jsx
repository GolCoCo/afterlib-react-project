import React, {useEffect, useState} from 'react';
import {Box, Button, LinearProgress, Paper, Typography} from '@mui/material';
import {styled} from '@mui/material/styles';
import {selectNotification} from '../../store/notificationSlice';
import {useSelector} from 'react-redux';
import Badge from '@mui/material/Badge';
import {notificationStatusData, notificationTypeData} from 'app/shared-components/static/adminFilterData';
import {NotificationStatusMenu} from './Filters/NotificationStatusMenu';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import {NotificationTypeMenu} from './Filters/NotificationTypeMenu';
import FilterButton from '../../components/FilterButton';

export default function NotificationListFilterBar() {
	//redux store state
	const {status: selectedNotificationStatus, type: selectedNotificationType, notificationSlice} = useSelector(selectNotification);

	//component states
	const [notificationStatusAnchorEl, setNotificationStatusAnchorEl] = useState(null);
	const [notificationTypeAnchorEl, setNotificationTypeAnchorEl] = useState(null);

	const isNotificationStatusOpen = !!notificationStatusAnchorEl;
	const isNotificationTypeOpen = !!notificationTypeAnchorEl;

	//click handlers of filter items
	const handleNotificationStatusClick = (event) => {
		setNotificationStatusAnchorEl(event.currentTarget);
	};
	const handleNotificationTypeClick = (event) => {
		setNotificationTypeAnchorEl(event.currentTarget);
	};

	//close handlers of filter items
	const handleNotificationStatusClose = (event) => {
		setNotificationStatusAnchorEl(null);
	};
	const handleNotificationTypeClose = (event) => {
		setNotificationTypeAnchorEl(null);
	};

	//component life cycle
	useEffect(() => {
		handleNotificationStatusClose();
		handleNotificationTypeClose();
	}, [notificationSlice]);

	return (
		<Box className="flex space-x-10 items-center flex-wrap text-gray-700 text-xs">
			<Badge
				badgeContent={selectedNotificationType.length === notificationTypeData.length ? 'All' : selectedNotificationType.length}
				color="cta"
			>
				<FilterButton isActive={!!selectedNotificationType.length} onClick={handleNotificationTypeClick}>
					Type <ExpandMoreIcon fontSize="small" />
				</FilterButton>
			</Badge>

			<Badge
				badgeContent={selectedNotificationStatus.length === notificationStatusData.length ? 'All' : selectedNotificationStatus.length}
				color="cta"
			>
				<FilterButton isActive={!!selectedNotificationStatus.length} onClick={handleNotificationStatusClick}>
					Status <ExpandMoreIcon fontSize="small" />
				</FilterButton>
			</Badge>

			<NotificationStatusMenu
				open={isNotificationStatusOpen}
				anchorEl={notificationStatusAnchorEl}
				handleClose={handleNotificationStatusClose}
				className="!max-h-512"
				anchorOrigin={{
					horizontal: 'left',
					vertical: 'bottom',
				}}
			/>

			<NotificationTypeMenu
				open={isNotificationTypeOpen}
				anchorEl={notificationTypeAnchorEl}
				handleClose={handleNotificationTypeClose}
				className="!max-h-512"
				anchorOrigin={{
					horizontal: 'left',
					vertical: 'bottom',
				}}
			/>
		</Box>
	);
}
