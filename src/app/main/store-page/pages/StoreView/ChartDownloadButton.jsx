import {Box, Paper, Typography, Button, Popover} from '@mui/material';
import {DownloadIcon} from 'app/shared-components/svgs';
import PopupState, {bindPopover, bindTrigger} from 'material-ui-popup-state';

export function DownloadOptions({chartRef, filename}) {
	const downloadChoices = [{label: 'Download PNG'}, {label: 'Download SVG'}, {label: 'Download CSV'}];

	function convertPngToSvg(pngImageURI) {
		return new Promise((resolve, reject) => {
			const image = new Image();

			image.onload = () => {
				const canvas = document.createElement('canvas');
				const ctx = canvas.getContext('2d');
				canvas.width = image.width;
				canvas.height = image.height;
				ctx.drawImage(image, 0, 0);

				const svgString = `<svg xmlns="http://www.w3.org/2000/svg" width="${canvas.width}" height="${canvas.height}">
            <image href="${pngImageURI}" width="${canvas.width}" height="${canvas.height}"/>
          </svg>`;

				const svgBlob = new Blob([svgString], {type: 'image/svg+xml'});
				const svgImageURI = URL.createObjectURL(svgBlob);
				const link = document.createElement('a');
				link.href = svgImageURI;
				link.download = `${filename}.svg`;
				link.click();
				URL.revokeObjectURL(svgImageURI);
				resolve(svgImageURI);
			};

			image.onerror = () => {
				reject(new Error('Failed to load the PNG image.'));
			};

			image.src = pngImageURI;
		});
	}

	const handleDownload = (label) => {
		if (label === 'Download CSV') {
			const chart = chartRef.current.chart;
			const chartData = chart.w.config.series[0].data;

			const csvData = [
				['Date', filename],
				...chartData.map((dataPoint) => {
					return [dataPoint[0], dataPoint[1]];
				}),
			];

			const csvString = csvData.map((row) => row.join(',')).join('\n');
			const csvBlob = new Blob([csvString], {type: 'text/csv;charset=utf-8'});
			const csvURL = URL.createObjectURL(csvBlob);

			const link = document.createElement('a');
			link.href = csvURL;
			link.download = `${filename}.csv`;
			link.click();
			URL.revokeObjectURL(csvURL);
		} else if (label === 'Download SVG') {
			const chart = chartRef.current.chart;
			chart.dataURI().then(({imgURI}) => {
				convertPngToSvg(imgURI);
			});
		} else {
			const chart = chartRef.current.chart;
			chart.dataURI().then(({imgURI}) => {
				const link = document.createElement('a');
				link.href = imgURI;
				link.download = `${filename}.png`;
				link.click();
			});
		}
	};

	return (
		<div>
			<PopupState variant="popover" popupId="demo-popup-popover">
				{(popupState) => (
					<>
						<Button {...bindTrigger(popupState)} sx={{color: 'text.primary'}} className="text-12 hover:underline" endIcon={<DownloadIcon />}>
							Download
						</Button>
						<Popover
							{...bindPopover(popupState)}
							className="mt-6"
							anchorOrigin={{
								vertical: 'bottom',
								horizontal: 'center',
							}}
							transformOrigin={{
								vertical: 'top',
								horizontal: 'center',
							}}
						>
							<Paper className="rounded-8 min-w-92">
								{downloadChoices.map((option) => (
									<Box
										key={`option-${option.label}`}
										onClick={() => handleDownload(option.label)}
										className="flex items-center space-x-10 px-14 py-8 hover:bg-grey-100 cursor-pointer"
									>
										<Typography className="text-12">{option.label}</Typography>
									</Box>
								))}
							</Paper>
						</Popover>
					</>
				)}
			</PopupState>
		</div>
	);
}
