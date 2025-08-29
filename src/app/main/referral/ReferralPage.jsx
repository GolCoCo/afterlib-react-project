import React, {useState, useEffect} from 'react';
import {Box, Typography} from '@mui/material';
import InfoPanel from './InfoPanel';
import LinkPanel from './LinkPanel';
import {useGetStatisticsInfoQuery} from './api';
import axios from 'axios';
import {InfiniteScrollSpinner} from 'app/shared-components/svgs';

export default function ReferralPage() {
	const [data, setData] = useState([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		async function fetchData() {
			let config = {
				method: 'get',
				maxBodyLength: Infinity,
				url: `${import.meta.env.REACT_APP_API_URL}/partner/statistics`,
				headers: {
					Authorization: 'Bearer ' + localStorage.getItem('jwt_access_token'),
				},
			};
			setLoading(true);
			await axios
				.request(config)
				.then((response) => {
					setData(response.data.data.statistics);
				})
				.catch((error) => {
					console.log(error);
				})
				.finally(() => {
					setLoading(false);
				});
		}
		fetchData();
	}, []);

	// const { data } = useGetStatisticsInfoQuery();

	return (
		<Box className="py-32 w-full flex justify-center">
			<Box className="w-full md:w-4/6">
				<Typography color="text.secondary" className="text-36 font-bold text-center">
					Affiliate program
				</Typography>
				<Typography color="text.secondary" className="text-16 font-semibold mb-14 text-center">
					If you have a custom link or code, please contact us
				</Typography>

				{loading && <InfiniteScrollSpinner />}
				{!loading &&
					data &&
					data.map((clickData, index) => (
						<Box className="my-16" key={index}>
							<InfoPanel statisticsInfo={clickData?.clickStatistics} />
							<LinkPanel
								statisticsInfo={clickData?.clickStatistics}
								partnerLink={`${import.meta.env.REACT_APP_LANDING_URL + clickData?.partner_link}`}
							/>
						</Box>
					))}

				<Typography color="text.primary_30" className="text-center mt-16">
					Minimum payout amount is $500 USD
				</Typography>
			</Box>
		</Box>
	);
}
