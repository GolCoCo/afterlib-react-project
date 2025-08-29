import {Box, Dialog, IconButton, Typography} from '@mui/material';
import React, {useState, useEffect} from 'react';
import CloseIcon from '@mui/icons-material/Close';
import Chart from 'react-apexcharts';
import moment from 'moment';
import axios from 'axios';
import {DownChewIcon, GrowDownIcon, GrowUpIcon} from 'app/shared-components/svgs';
import {styled} from '@mui/styles';

export default function ProgressChartDialog({cardData, index}) {
	const [anchorEl, setAnchorEl] = useState(null);
	const [chartData, setChartData] = useState([]);
	const [page, setPageNumber] = useState(1);
	const open = Boolean(anchorEl);
	const afterLibTheme = window.localStorage.getItem('afterlib-theme');

	const handleClick = (event, adId) => {
		axios
			.post(import.meta.env.REACT_APP_API_URL + '/mov_ads', {
				adId: adId,
				page: page,
			})
			.then((response) => {
				let data = response.data.newRoot;
				setChartData(data);
			})
			.catch((error) => {
				console.log(error);
			});
		setAnchorEl(event.currentTarget);
	};
	const handleClose = () => {
		setAnchorEl(null);
	};

	const StyledBox = styled(Box)(({theme}) => ({
		borderRadius: '4px',
		marginLeft: 10,
		padding: 4,
		'&.grow-icon.increase': {
			background: '#E6FDF1',
			color: '#15B725',
			'& svg': {
				marginTop: 3,
			},
			'& .down-chew': {
				marginTop: 5,
				marginLeft: 5,
				'& path': {
					stroke: '#15B725',
				},
			},
		},
		'&.grow-icon.decrease': {
			background: '#FDE6E6',
			color: '#D12626',
			'& svg': {
				marginTop: 3,
			},
			'& .down-chew': {
				marginTop: 5,
				marginLeft: 5,
				'& path': {
					stroke: '#D12626',
				},
			},
		},
	}));

	return (
		<Box>
			{
				<StyledBox
					className={'flex items-center space-x-4 grow-icon ' + (cardData.calcMovedPercentageAll > 0 ? 'increase' : 'decrease')}
					onClick={() => handleClick(event, cardData.id)}
				>
					<Typography className="flex px-3 br-4">
						{cardData.calcMovedPercentageAll > 0 && <GrowUpIcon />}
						{cardData.calcMovedPercentageAll < 0 && <GrowDownIcon />}
						<span className="ml-5 text-10 font-bold">
							{cardData.calcMovedPercentageAll > 0 ? `+${cardData.calcMovedPercentageAll}` : cardData.calcMovedPercentageAll}
						</span>
						<span className="text-10">%</span>
						<DownChewIcon className="down-chew" />
					</Typography>
				</StyledBox>
			}
			<Dialog fullWidth maxWidth="sm" onClose={handleClose} open={open}>
				<Box className="flex justify-between items-center mt-12 mx-12">
					<Typography className="flex-1 ml-16 text-18 font-medium text-center">Active Ads - History</Typography>
					<IconButton onClick={handleClose}>
						<CloseIcon />
					</IconButton>
				</Box>
				<Box className="flex items-center justify-center">
					<Box className="px-24 pb-24 w-full">
						{chartData && chartData.data && chartData.data.length >= 1 && (
							<>
								<div className="px-4">
									{
										<Chart
											options={{
												chart: {
													id: 'afterLib-historyData',
													type: 'area',
													zoom: {
														enabled: false,
													},
													toolbar: {
														show: false,
													},
												},
												theme: {
													mode: afterLibTheme === 'dark' ? 'dark' : 'light',
												},
												xaxis: {
													categories: chartData.data.map((item) => item.moved_at),
													labels: {
														formatter: (value) => {
															return moment(value).format('ll');
														},
													},
													type: 'datetime',

													tooltip: {
														enabled: false,
													},
												},
												tooltip: {
													enabled: true,
													marker: {
														show: false,
													},
													onDatasetHover: {
														highlightDataSeries: false,
													},
													intersect: false,
													followCursor: false,
												},
												fill: {
													type: 'gradient',
													gradient: {
														shadeIntensity: 1,
														opacityFrom: 0.7,
														opacityTo: 0.9,
														stops: [0, 90, 100],
													},
												},
												colors: ['#00a19f'],
												grid: {
													borderColor: 'rgba(0,0,0,0.3)',
													strokeDashArray: 1,
													yaxis: {
														lines: {
															show: true,
														},
													},
												},
												states: {
													hover: {
														filter: {
															type: 'none',
														},
													},
												},
											}}
											series={[
												{
													name: 'Ads',
													data: chartData.data.map((item) => item.duplicates),
												},
											]}
											type="area"
										/>
									}
								</div>
							</>
						)}
					</Box>
				</Box>
			</Dialog>
		</Box>
	);
}
