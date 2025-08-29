import React, {useEffect, useRef, useState} from 'react';
import {Box, Paper, Typography} from '@mui/material';
import ReactApexCharts from 'react-apexcharts';
import moment from 'moment';
import {DownloadOptions} from './ChartDownloadButton';

export default function RevenueChart({charts}) {
	const [chartSeries, setChartSeries] = useState([{data: []}]);
	const chartRef = useRef(null);

	useEffect(() => {
		const series = [
			{
				data: charts?.map((value) => [
					moment.unix(value.date_timestamp ? value.date_timestamp : value.name).format('MM-DD-YYYY'),
					value.revenue,
				]),
			},
		];
		setChartSeries(series);
	}, [charts]);

	return (
		<Box className="px-32 py-16">
			<Paper className="rounded-8 shadow-0 border-1">
				<Box className="flex items-center justify-between p-16 border-b-1">
					<Typography className="text-18 font-bold leading-4 border-gray-200">Total revenue over time</Typography>
					<DownloadOptions chartRef={chartRef} filename={'Total Revenue'}></DownloadOptions>
				</Box>

				<ReactApexCharts
					ref={chartRef}
					options={{
						chart: {
							id: 'bar-chart',
							toolbar: {
								show: false,
							},
						},
						xaxis: {
							type: 'datetime',
							labels: {
								position: 'bottom',
								style: {
									colors: ['#3E3E66'],
									fontFamily: 'Roboto',
									fontSize: '12px',
								},
								formatter: function (value) {
									const date = new Date(value);
									const options = {
										month: 'long',
										day: 'numeric',
										year: 'numeric',
									};
									return date.toLocaleDateString('en-US', options);
								},
							},
						},
						yaxis: {
							labels: {
								formatter: function (value) {
									if (value === 0) {
										return value;
									}
									return value / 1000 + 'k';
								},
							},
						},
						plotOptions: {
							bar: {
								columnWidth: '50%',
								dataLabels: {
									position: 'top',
								},
							},
						},
						dataLabels: {
							enabled: true,
							offsetY: -40,
							formatter: (val) => {
								return val?.toLocaleString('en-US', {
									style: 'currency',
									currency: 'USD',
									minimumFractionDigits: 0,
								});
							},
							style: {
								colors: ['#fff'],
								fontFamily: 'Roboto',
								fontWeight: 'bold',
							},
							background: {
								enabled: true,
								foreColor: '#12121F',
								padding: 8,
								borderRadius: 8,
								borderColor: 'rgba(60, 61, 63, 0.247)',
								dropShadow: {
									enabled: true,
									left: 1,
									right: 1,
									blur: 1,
									top: 1,
									color: 'rgba(17, 23, 44, 0.08)',
								},
							},
						},
						tooltip: {
							y: {
								formatter: function (value) {
									return value?.toLocaleString('en-US', {
										style: 'currency',
										currency: 'USD',
										minimumFractionDigits: 0,
									});
								},
							},
						},
						colors: ['#50CD89'],
					}}
					series={chartSeries}
					type="bar"
					height={256}
					width={`100%`}
				/>
			</Paper>
		</Box>
	);
}
