import {useEffect, useState} from 'react';
import {styled} from '@mui/material/styles';
import Box from '@mui/material/Box';
import FusePageSimple from '@fuse/core/FusePageSimple';
import SubscriptionHomePage from './StripeHomePage';
import {useDispatch, useSelector} from 'react-redux';
import {setBreadcrumbs} from 'app/store/fuse/breadcrumbsSlice';
import {useGetUserSubTypeQuery} from './api';
import {Typography} from '@mui/material';
import FuseLoading from '@fuse/core/FuseLoading/FuseLoading';
import {selectUserProps} from 'app/store/userSlice';
import FreeSubscription from './FreeSubscription';
import NoCreditDialog from 'app/shared-components/noCreditDialog';
import jwtDecode from 'jwt-decode';

const Root = styled(FusePageSimple)(({theme}) => ({
	'& .FusePageSimple-header': {
		backgroundColor: theme.palette.background.paper,
		borderBottomWidth: 1,
		borderStyle: 'solid',
		borderColor: theme.palette.divider,
	},
	'& .FusePageSimple-toolbar': {},
	'& .FusePageSimple-content': {},
	'& .FusePageSimple-sidebarHeader': {},
	'& .FusePageSimple-sidebarContent': {},
}));

function SubscriptionPage(props) {
	const [showNoCreditAlert, setShowNoCreditAlert] = useState(false);
	const [subModel, setSubModel] = useState(0);
	const [creditLimitReached, setCreditLimitReached] = useState(false);
	useEffect(() => {
		const authToken = localStorage.getItem('jwt_access_token');
		let decodedToken = jwtDecode(authToken);

		const isAdmin = decodedToken.isAdmin;
		const isFreeAccess = decodedToken.freeAccess;
		setSubModel(decodedToken.subModel);
		setCreditLimitReached(decodedToken.dailyHourlyLimitReached);
		console.log(decodedToken);
		if (!(isAdmin || isFreeAccess) && (decodedToken.credits == 0 || decodedToken.dailyHourlyLimitReached)) {
			setShowNoCreditAlert(true);
		}
	}, []);

	const dispatch = useDispatch();
	const {freeAccess, isAdmin} = useSelector(selectUserProps);
	const {data, isLoading, isFetching, isError} = useGetUserSubTypeQuery();
	const breadCrumbs = [
		{
			id: 1,
			name: 'Subscription',
			path: '/subscription',
			type: 'redirect',
			onClick: () => {},
			isCurrentPage: true,
		},
	];
	useEffect(() => {
		dispatch(setBreadcrumbs(breadCrumbs));
	}, []);

	const handleCloseDialog = () => {
		setShowNoCreditAlert(false);
	};

	return (
		<Root
			content={
				isLoading || isFetching ? (
					<Box className="w-full flex items-center justify-center" style={{height: '70vh'}}>
						<FuseLoading />
					</Box>
				) : isError ? (
					<Box className="w-full flex items-center justify-center" style={{height: '70vh'}}>
						<Typography className="text-20">Please refresh the page</Typography>
					</Box>
				) : (
					<Box className="py-32 w-full flex justify-center">
						{showNoCreditAlert == true ? (
							<NoCreditDialog
								open={showNoCreditAlert}
								subModel={subModel}
								handleCloseDialog={handleCloseDialog}
								limitReached={creditLimitReached}
							/>
						) : (
							''
						)}
						<Box className="w-full px-6 md:w-1/2">
							<Box className="text-center">
								<Typography color="text.secondary" className="text-32 leading-5 font-bold mb-14">
									Plan settings
								</Typography>
								<Typography color="text.primary" className="text-14 mb-8 leading-5">
									Here you can find answers to most of your questions and learn about AfterLib interface
								</Typography>
							</Box>

							{/* <SubscriptionHomePage /> */}
							{!Boolean(data?.paymentMethod) && <FreeSubscription />}
							{(data?.paymentMethod === 'Stripe' || data?.paymentMethod === 'STRIPE') && <SubscriptionHomePage />}
						</Box>
					</Box>
				)
			}
			scroll="content"
		/>
	);
}

export default SubscriptionPage;
