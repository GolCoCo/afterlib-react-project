import React, {useEffect, useRef, useState} from 'react';
import {Box, Paper, Button, Typography} from '@mui/material';
import {DownloadIcon} from 'app/shared-components/svgs';
import ReactApexCharts from 'react-apexcharts';
import moment from 'moment';
import {DownloadOptions} from './ChartDownloadButton';

export default function UniqueProductChart({charts}) {
	const [chartSeries, setChartSeries] = useState([{data: []}]);
	const chartRef = useRef(null);

	useEffect(() => {
		const series = [
			{
				data: charts?.map((value) => [
					moment.unix(value.date_timestamp ? value.date_timestamp : value.name).format('MM-DD-YYYY'),
					value.unique_products_sold,
				]),
			},
		];
		setChartSeries(series);
	}, [charts]);

	return (
		<Box>
			<Paper className="rounded-8 shadow-0 border-1">
				<Box className="flex items-center justify-between p-16 border-b-1">
					<Typography className="text-18 font-bold leading-4 border-gray-200">Unique products sold over time</Typography>
					<DownloadOptions chartRef={chartRef} filename={'Unique Products'}></DownloadOptions>
				</Box>
				<ReactApexCharts
					ref={chartRef}
					options={{
						chart: {
							type: 'area',
							zoom: {
								enabled: false,
							},
							toolbar: {
								show: false,
							},
						},
						colors: ['#50CD89'],
						dataLabels: {
							enabled: true,
							offsetY: -10,
							style: {
								fontSize: '10px',
								// fontWeight: "bold",
								fontFamily: 'Roboto',
								colors: ['#fff'],
							},
							background: {
								enabled: true,
								foreColor: '#12121F',
								padding: 6,
								borderRadius: 8,
								borderColor: 'rgba(60, 61, 63, 0.425)',
								dropShadow: {
									enabled: true,
									left: 1,
									right: 1,
									blur: 1,
									top: 1,
									color: 'rgba(10, 19, 53, 0.08)',
								},
							},
						},
						markers: {
							size: 6,
							hover: {
								size: 10,
							},
							colors: ['#fff'],
							strokeColors: '#50CD89',
							strokeWidth: 2,
							fillOpacity: 0,
						},
						stroke: {
							curve: 'straight',
							lineCap: 'square',
							colors: ['#50CD89'],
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
						tooltip: {
							x: {
								format: 'dd/MM/yy HH:mm',
							},
						},
					}}
					series={chartSeries || []}
					height={240}
					width={`100%`}
				/>
			</Paper>
		</Box>
	);
}
