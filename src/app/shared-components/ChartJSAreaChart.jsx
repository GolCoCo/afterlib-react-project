import React, { useRef } from 'react';
import { Chart as ChartJS, registerables } from 'chart.js';
import { Chart } from 'react-chartjs-2';
import ChartDataLabels from 'chartjs-plugin-datalabels';

import { Box, Divider, styled } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { formatNumberWithSpaces, makeKiroText } from '../utils';
import { ActiveAdsIcon, AudienceReachDotIcon } from './svgs';

export function ChartJSAreaChart({ data, xField, xFieldType, yField, width, height, position, type, lineColor = '#50CD89', showType = 'normal' }) {
	ChartJS.register(...registerables);
	ChartJS.register(ChartDataLabels);

	const theme = useTheme();
	const maxTicksLimitByType = showType == 'normal' ? 5 : 3

	const generateLabels = () => {
		let monthList = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
		let labels = data.map((item) => {
			let label = item[xField];
			switch (xFieldType) {
				case 'date':
					let dt = new Date(label);
					label = `${monthList[dt.getMonth()]} ${dt.getDate() + 1}, ${dt.getFullYear()}`;
					break;
				// Add additional cases for other field types if needed
				default:
					break;
			}
			return label;
		});

		return labels;
	};

	const generateData = () => {
		let values = data.map((item) => item[yField]);
		return values;
	};

	const getMaxVal = (data) => {
		let maxVal = data.reduce((max, item) => (max < item[yField] ? item[yField] : max), 0);
		return Math.ceil((maxVal / 4) * 5);
	};

	let maxVal = getMaxVal(data);

	const chartData = {
		labels: generateLabels(),
		datasets: [
			{
				label: '',
				data: generateData(),
				borderColor: lineColor,
				backgroundColor: (context) => {
					return 'transparent';
				},
				fill: 'start',
				pointStyle: 'circle',
				pointBackgroundColor: theme.palette.secondary.light,
				pointBorderColor: lineColor,
				pointBorderWidth: 2,
				pointRadius: 5,
				pointHoverRadius: 5,
				pointHoverBackgroundColor: lineColor,
				pointHoverBorderWidth: 2,
				pointHoverBorderColor: theme.palette.secondary.main,
				// datalabels: {
				//   display: false,
				// },
			},
		],
	};

	const config = {
		type: 'line',
		data: chartData,
		options: {
			tension: 0.2,
			fontFamily: 'Roboto',
			maintainAspectRatio: true,
			responsive: false,
			tooltips: {
				mode: 'label',
				intersect: false,
			},
			plugins: {
				filler: {
					propagate: false,
				},
				title: {
					display: false,
				},
				legend: {
					display: false,
				},
				datalabels: {
					anchor: 'end',
					offset: -25,
					size: 10,
					align: 'start',
					backgroundColor: theme.palette.background.bg_chart,
					borderColor: theme.palette.outlined.brChart,
					borderRadius: 8,
					borderWidth: 1,
					padding: 4,
					color: theme.palette.text.secondary,
					font: {
						weight: '700',
					},
					clamp: true, // Limit the count of data labels
					clampMax: 5, // Set the maximum count of data labels to 3
					autoSkip: true,
					maxTicksLimit: maxTicksLimitByType,
				},
				tooltip: {
					backgroundColor: theme.palette.background.paper,
					titleColor: theme.palette.text.secondary,
					titleAlign: 'center',
					bodyAlign: 'center',
					bodyColor: theme.palette.text.secondary,
					borderWidth: 1,
					borderColor: lineColor,
					displayColors: false,
					xAlign: 'center',
					yAlign: 'bottom',
					titleFont: {
						family: 'Roboto',
						size: 10,
						weight: 700,
					},
					bodyFont: {
						family: 'Roboto',
						size: 10,
						weight: 700,
					},
					layout: {
						padding: {
							left: 6,
							right: 6,
							top: 2,
							bottom: 2,
						},
					},
					callbacks: {
						title: function (tooltipItems) {
							let sum = 0;

							tooltipItems.forEach(function (tooltipItem) {
								sum += tooltipItem.parsed.y;
							});
							return formatNumberWithSpaces(sum) + (type === 'activeAds' ? ' active ads' : type === 'usedCredits' ? ' credits used' : ' reach');
						},
						label: function (context) {
							return context.label.replace(',,', ', ');
						},
					},
				},
			},
			interaction: {
				axis: 'x',
				intersect: false,
			},
			scales: {
				x: {
					ticks: {
						autoSkip: true,
						maxTicksLimit: maxTicksLimitByType,
						color: theme.palette.text.primary,
					},
					grid: {
						display: false,
					},
				},
				y: {
					min: 0,
					max: maxVal,
					ticks: {
						count: 5,
						color: theme.palette.text.primary,
						callback: (val) => {
							return makeKiroText(val, 0);
						},
					},
					position: position,
					grid: {
						color: theme.palette.text.primary_10,
					},
				},
			},
		},
	};

	return <Chart {...config} data={chartData} width={width} height={height} style={{ fontFamily: 'Roboto !important' }} />;
}

export function CompareChartJSAreaChart({
	dataActive,
	dataAudience,
	xField,
	xFieldType,
	yAdField = null,
	yAuField = null,
	yField = null,
	width,
	height,
	showType = 'normal',
}) {
	ChartJS.register(...registerables);
	ChartJS.register(ChartDataLabels);

	const theme = useTheme();
	const tooltipRef = useRef();
	const maxTicksLimitByType = showType == 'normal' ? 5 : 3

	const getLabel = (value) => {
		let monthList = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

		let label = '';
		switch (xFieldType) {
			case 'date':
				let dt = new Date(value);
				label = `${monthList[dt.getMonth()]} ${dt.getDate()}, ${dt.getFullYear()}`;
				break;
			case 'week':
				label = value;
				break;
			// Add additional cases for other field types if needed
			default:
				break;
		}

		return label;
	};

	const generateLabels = (data1, data2) => {
		let data = [...data1, ...data2];
		let labels = [];
		let labelArr = data.map((item) => item[xField]);
		labelArr.sort();
		for (const item of labelArr) {
			let label = getLabel(item);
			if (labels.indexOf(label) < 0) labels.push(label);
		}
		return labels;
	};

	const generateData = (data, labelList, type) => {
		let lastVal = [];
		let values = labelList.map((label) => {
			let val = data.filter((item) => getLabel(item[xField]) === label);
			if (val.length > 0) {
				lastVal = val;
			} else {
				val = lastVal;
			}
			return val.length === 0 ? null : yField ? val[0][yField] : type == 'ad' ? val[0][yAdField] : val[0][yAuField];
		});
		return values;
	};

	const getMaxVal = (data, type) => {
		let maxVal;
		if (yField) {
			maxVal = data.reduce((max, item) => (max < item[yField] ? item[yField] : max), 0);
		} else if (type == 'ad') {
			maxVal = data.reduce((max, item) => (max < item[yAdField] ? item[yAdField] : max), 0);
		} else {
			maxVal = data.reduce((max, item) => (max < item[yAuField] ? item[yAuField] : max), 0);
		}
		return Math.ceil((maxVal / 4) * 5);
	};

	let maxValActive = getMaxVal(dataActive, 'ad');
	let maxValAudience = getMaxVal(dataAudience, 'au');

	const labels = generateLabels(dataActive, dataAudience);
	const chartDataActive = generateData(dataActive, labels, 'ad');
	const chartDataAudience = generateData(dataAudience, labels, 'au');

	const chartData = {
		labels: labels,
		datasets: [
			{
				yAxisID: 'yActive',
				label: 'ActiveAds',
				data: chartDataActive,
				borderColor: '#50CD89',
				backgroundColor: (context) => {
					return 'transparent';
				},
				fill: false,
				pointStyle: 'circle',
				pointBackgroundColor: 'transparent',
				pointBorderColor: 'transparent',
				pointBorderWidth: 2,
				pointRadius: 5,
				pointHoverRadius: 5,
				pointHoverBackgroundColor: theme.palette.cta.main,
				pointHoverBorderWidth: 2,
				pointHoverBorderColor: theme.palette.secondary.main,
			},
			{
				yAxisID: 'yAudience',
				label: 'AudienceReach',
				data: chartDataAudience,
				borderColor: '#EE8F0A',
				backgroundColor: (context) => {
					return 'transparent';
				},
				fill: false,
				pointStyle: 'circle',
				pointBackgroundColor: 'transparent',
				pointBorderColor: 'transparent',
				pointBorderWidth: 2,
				pointRadius: 5,
				pointHoverRadius: 5,
				pointHoverBackgroundColor: '#EE8F0A',
				pointHoverBorderWidth: 2,
				pointHoverBorderColor: theme.palette.secondary.main,
			},
		],
	};

	const config = {
		type: 'line',
		data: chartData,
		options: {
			tension: 0.2,
			fontFamily: 'Roboto',
			maintainAspectRatio: true,
			responsive: false,
			tooltips: {
				mode: 'label',
				intersect: false,
			},
			plugins: {
				filler: {
					propagate: false,
				},
				title: {
					display: false,
				},
				legend: {
					display: false,
				},
				datalabels: {
					display: false,
					anchor: 'end',
					offset: -25,
					size: 10,
					align: 'start',
					backgroundColor: theme.palette.background.bg_chart,
					borderColor: theme.palette.outlined.brChart,
					borderRadius: 8,
					borderWidth: 1,
					padding: 4,
					color: theme.palette.text.secondary,
					font: {
						weight: '700',
					},
					clamp: true, // Limit the count of data labels
					clampMax: 5, // Set the maximum count of data labels to 3
					autoSkip: true,
					maxTicksLimit: maxTicksLimitByType,
				},
				tooltip: {
					enabled: false,
					external: (context) => {
						// Get the hovered point index
						const index = context.tooltip.dataPoints[0].dataIndex;

						// Get draw data
						let day = labels[index];
						let dayList = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
						let date = new Date(day);
						day =
							xFieldType == 'date'
								? dayList[date.getDay()] + ', ' + date.toLocaleString('default', { month: 'long' }) + ' ' + date.getDate() + ', ' + date.getFullYear()
								: xFieldType == 'week'
									? day
									: '';
						let valueActive = chartDataActive[index] ? chartDataActive[index] : 0;
						let valueAudience = chartDataAudience[index] ? chartDataAudience[index] : 0;

						// Create a custom HTML string for the tooltip
						const html = `<div class="tooltip">
                <div class="day">${day}</div>
                <div class="flex">
                  <div class="flex-1 active-ads">
                    <div class="value">${valueActive === 0 ? '-' : formatNumberWithSpaces(valueActive)}</div>
                    <div class="desc flex">
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5 9H3C1.89543 9 1 8.10457 1 7V3C1 1.89543 1.89543 1 3 1H7C8.10457 1 9 1.89543 9 3V5M7 13H11C12.1046 13 13 12.1046 13 11V7C13 5.89543 12.1046 5 11 5H7C5.89543 5 5 5.89543 5 7V11C5 12.1046 5.89543 13 7 13Z" stroke="#15B725" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      <span class="label flex-1">Active ads</span>
                    </div>
                  </div>
                  <div class="flex-1 reach-audience">
                    <div class="value">${valueAudience === 0 ? '-' : formatNumberWithSpaces(valueAudience)}</div>
                    <div class="desc flex">
                      <svg width="15" height="12" viewBox="0 0 15 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M11.3367 10.6666H12.3333C13.0697 10.6666 13.7113 10.0506 13.4773 9.35239C13.1208 8.2883 12.2437 7.64481 10.7018 7.42191M8.66675 5.24297C8.86073 5.30429 9.08292 5.33331 9.33334 5.33331C10.4444 5.33331 11 4.76188 11 3.33331C11 1.90474 10.4444 1.33331 9.33334 1.33331C9.08292 1.33331 8.86073 1.36234 8.66675 1.42366M5.33333 7.33331C7.35255 7.33331 8.58142 7.80618 9.19178 8.75191C9.79075 9.67998 8.77124 10.6666 7.66667 10.6666H3C1.89543 10.6666 0.875913 9.67997 1.47488 8.75191C2.08525 7.80618 3.31411 7.33331 5.33333 7.33331ZM5.33333 5.33331C6.44444 5.33331 7 4.76188 7 3.33331C7 1.90474 6.44444 1.33331 5.33333 1.33331C4.22222 1.33331 3.66667 1.90474 3.66667 3.33331C3.66667 4.76188 4.22222 5.33331 5.33333 5.33331Z" stroke="#EE8F0A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>                    
                      <span class="label flex-1">Audience reach</span>
                    </div>
                  </div>
                </div>
              </div>`;

						// Create a new tooltip element and append the HTML
						const tooltip = document.createElement('div');
						tooltip.innerHTML = html;

						// Position the tooltip based on the mouse event
						tooltip.style.position = 'absolute';
						let left = context.tooltip.caretX;
						if (left + 240 > 560) {
							left = 300;
						}
						let top = context.tooltip.caretY;
						if (top + 100 > 270) {
							top = 150;
						}
						tooltip.style.left = `${left}px`;
						tooltip.style.top = `${top}px`;

						// Append the tooltip to the body
						tooltipRef.current.innerHTML = '';
						tooltipRef.current.appendChild(tooltip);
					},
				},
			},
			interaction: {
				axis: 'x',
				intersect: false,
			},
			scales: {
				x: {
					ticks: {
						autoSkip: true,
						maxTicksLimit: maxTicksLimitByType,
						color: theme.palette.text.primary,
						fontSize: 12,
					},
					grid: {
						display: false,
					},
				},
				yActive: {
					min: 0,
					max: maxValActive,
					type: 'linear',
					ticks: {
						count: 5,
						fontSize: 12,
						color: '#50CD89',
						callback: (val) => {
							return makeKiroText(val, 0);
						},
					},
					position: 'right',
					grid: {
						color: theme.palette.text.primary_10,
					},
					title: {},
				},
				yAudience: {
					min: 0,
					max: maxValAudience,
					type: 'linear',
					ticks: {
						count: 5,
						fontSize: 12,
						color: '#EE8F0A',
						callback: (val) => {
							return makeKiroText(val, 0);
						},
					},
					grid: {
						display: false,
					},
				},
			},
		},
	};

	const StyledBox = React.useMemo(
		() =>
			styled(Box)(({ theme }) => ({
				'& .tooltip': {
					width: 240,
					background: 'white',
					border: '1px solid ' + theme.palette.text.primary_10,
					padding: 12,
					borderRadius: 8,
					boxShadow: '0px 4px 5px 0px rgba(10, 19, 53, 0.08)',
					'& .day': {
						fontWeight: 500,
						fontSize: 10,
						marginBottom: 12,
					},
					'& .active-ads': {
						color: '#15B725',
					},
					'& .reach-audience': {
						color: '#EE8F0A',
					},
					'& .value': {
						maginBottom: 4,
						fontSize: 18,
						fontWeight: 500,
					},
					'& .desc .label': {
						marginLeft: 4,
						fontSize: 12,
						fontWeight: 500,
					},
				},
			})),
		[],
	);

	return (
		<Box className="relative">
			<Chart {...config} data={chartData} width={width} height={height} style={{ fontFamily: 'Roboto !important' }} />
			<StyledBox ref={tooltipRef}></StyledBox>
			<Box className="flex justify-center items-start py-8 gap-16 ">
				<Box className="flex items-center gap-4">
					<p className="text-12 text-[#242424] font-medium">Active ads</p> <ActiveAdsIcon />
				</Box>
				<Box className="flex items-center gap-4">
					<p className="text-12 text-[#242424] font-medium">Audience reach</p> <AudienceReachDotIcon />
				</Box>
			</Box>
		</Box>
	);
}
