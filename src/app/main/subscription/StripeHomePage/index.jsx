import React, {useState, useEffect} from 'react';
import {useSelector} from 'react-redux';
import {Box} from '@mui/material';
import PlanSection from './PlanSection';
import PaymentMethods from './PaymentMethods';
import BillingInfo from './BillingInfo';
import InvoiceHistory from './InvoiceHistory';
import {useGetUserStripeSubInfoQuery, useGetTeamMemberInfoQuery} from '../api';
import {selectUserProps} from 'app/store/userSlice';
import TeamMembers from '../TeamMembers';

export default function SubscriptionHomePage() {
	const {subModel, freeAccess} = useSelector(selectUserProps);
	const [availableSeat, setAvailableSeat] = useState(0);
	const {data} = useGetUserStripeSubInfoQuery();
	const {data: teamMemberData, isSuccess} = useGetTeamMemberInfoQuery();
	useEffect(() => {
		if (isSuccess) {
			setAvailableSeat(teamMemberData.availableSeats);
		}
	}, [teamMemberData]);
	return (
		<Box>
			{!freeAccess && <PlanSection planPrice={data ? data.planPrice : 0} />}
			{subModel === 3 || subModel === 4 || subModel === 5 || subModel === 6 ? (
				(subModel === 3) & (availableSeat === 0) ? (
					<></>
				) : (
					<TeamMembers subModel={subModel} />
				)
			) : (
				<></>
			)}
			<PaymentMethods data={data} />
			<BillingInfo data={data} />
			<InvoiceHistory data={data} />
		</Box>
	);
}
