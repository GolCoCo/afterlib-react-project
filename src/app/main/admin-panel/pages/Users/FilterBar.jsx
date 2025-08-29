import React, {useEffect, useState} from 'react';
import {Box, Button, LinearProgress, Paper, Typography} from '@mui/material';
import {styled} from '@mui/material/styles';
import {selectUsers} from '../../store/userSlice';
import {useSelector} from 'react-redux';
import Badge from '@mui/material/Badge';
import {SubPlanMenu} from './Filters/SubPlanMenu';
import {subPlanData, subStatusData} from 'app/shared-components/static/adminFilterData';
import {SubStatusMenu} from './Filters/SubStatusMenu';
import {PaymentMethodMenu} from './Filters/PaymentMethodMenu';
import {JoinedDateRangeMenu} from './Filters/JoinedDateRangeMenu';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import FilterButton from '../../components/FilterButton';

export default function UserListFilterBar() {
	//redux store state
	const {
		usersState,
		subPlans,
		subStatuses,
		paymentMethods,
		joinedDateRange,
		attributes,
		activeAttribute,
		freeAccessAttribute,
		banStatusAttribute,
	} = useSelector(selectUsers);

	//component states
	const [subPlanAnchorEl, setSubPlanAnchorEl] = useState(null);
	const [subStatusAnchorEl, setSubStatusAnchorEl] = useState(null);
	const [paymentMethodAnchorEl, setPaymentMethodAnchorEl] = useState(null);
	const [joinedDRAnchorEl, setJoinedDRAnchorEl] = useState(null);
	const [attributesAnchorEl, setAttributesAnchorEl] = useState(null);

	const isSubPlanOpen = !!subPlanAnchorEl;
	const isSubStatusOpen = !!subStatusAnchorEl;
	const isPaymentMethodOpen = !!paymentMethodAnchorEl;
	const isJoinedDROpen = !!joinedDRAnchorEl;

	//click handlers of filter items
	const handleSubPlanClick = (event) => {
		setSubPlanAnchorEl(event.currentTarget);
	};
	const handleSubStatusClick = (event) => {
		setSubStatusAnchorEl(event.currentTarget);
	};
	const handlePaymentMethodClick = (event) => {
		setPaymentMethodAnchorEl(event.currentTarget);
	};
	const handlejoinedDRClick = (event) => {
		setJoinedDRAnchorEl(event.currentTarget);
	};
	const handleAttributesClick = (event) => {
		setAttributesAnchorEl(event.currentTarget);
	};

	//close handlers of filter items
	const handleSubPlanClose = (event) => {
		setSubPlanAnchorEl(null);
	};
	const handleSubStatusClose = (event) => {
		setSubStatusAnchorEl(null);
	};
	const handlePaymentMethodClose = (event) => {
		setPaymentMethodAnchorEl(null);
	};
	const handlejoinedDRClose = (event) => {
		setJoinedDRAnchorEl(null);
	};

	//component life cycle
	useEffect(() => {
		handleSubPlanClose();
	}, [usersState]);

	return (
		<Box className="flex space-x-10 items-center flex-wrap text-gray-700 text-xs">
			{/* <FilterAltIcon></FilterAltIcon> */}
			<Badge badgeContent={subPlans.length === subPlanData.length ? 'All' : subPlans.length} color="cta">
				<FilterButton isActive={!!subPlans.length} onClick={handleSubPlanClick}>
					Subscription Plan <ExpandMoreIcon fontSize="small" />
				</FilterButton>
			</Badge>
			<Badge badgeContent={subStatuses.length === subStatusData.length ? 'All' : subStatuses.length} color="cta">
				<FilterButton isActive={!!subStatuses.length} onClick={handleSubStatusClick}>
					Subscription Status <ExpandMoreIcon fontSize="small" />
				</FilterButton>
			</Badge>
			<Badge badgeContent={paymentMethods.length} color="cta">
				<FilterButton isActive={!!paymentMethods.length} onClick={handlePaymentMethodClick}>
					Payment Method <ExpandMoreIcon fontSize="small" />
				</FilterButton>
			</Badge>
			<Badge badgeContent={joinedDateRange.length ? '' : 0} color="cta">
				<FilterButton isActive={!!joinedDateRange.length} onClick={handlejoinedDRClick}>
					Joined Date <ExpandMoreIcon fontSize="small" />
				</FilterButton>
			</Badge>
			{/* <Badge badgeContent={attributes.length} color="cta">
            <FilterButton isActive={!!attributes.length} onClick={handleAttributesClick}> 
            Attributes <MoreVertIcon fontSize="small"/>
            </FilterButton>
        </Badge> */}

			<SubPlanMenu
				open={isSubPlanOpen}
				anchorEl={subPlanAnchorEl}
				handleClose={handleSubPlanClose}
				className="!max-h-512"
				anchorOrigin={{
					horizontal: 'left',
					vertical: 'bottom',
				}}
			/>

			<SubStatusMenu
				open={isSubStatusOpen}
				anchorEl={subStatusAnchorEl}
				handleClose={handleSubStatusClose}
				className="!max-h-512"
				anchorOrigin={{
					horizontal: 'left',
					vertical: 'bottom',
				}}
			/>

			<PaymentMethodMenu
				open={isPaymentMethodOpen}
				anchorEl={paymentMethodAnchorEl}
				handleClose={handlePaymentMethodClose}
				className="!max-h-512"
				anchorOrigin={{
					horizontal: 'left',
					vertical: 'bottom',
				}}
			/>

			<JoinedDateRangeMenu
				open={isJoinedDROpen}
				anchorEl={joinedDRAnchorEl}
				handleClose={handlejoinedDRClose}
				className="!max-h-512"
				anchorOrigin={{
					horizontal: 'left',
					vertical: 'bottom',
				}}
			/>
		</Box>
	);
}
