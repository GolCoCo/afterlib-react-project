import React from 'react';
import {Paper, Typography, Table, TableBody, TableCell, TableRow, styled, Box, IconButton} from '@mui/material';
import moment from 'moment';
import DownloadIcon from '@mui/icons-material/Download';

import packageData from 'app/shared-components/static/packageData';

const StatusTagged = styled(Box)(({theme, variant}) => {
	if (variant === 'error') {
		return {
			padding: '0px 4px',
			background: '#FDE6E6',
			color: theme.palette.error.main,
			display: 'inline-block',
			fontSize: 12,
		};
	}
	return {
		padding: '0px 4px',
		background: '#E6FDF1',
		color: theme.palette.success.main,
		display: 'inline-block',
		fontSize: 12,
	};
});

export default function InvoiceHistory({data}) {
	const getPlan = (metadata) => {
		if (metadata) {
			const filterPkgInterval = (pkgGroup) => {
				return pkgGroup.intervalId === parseInt(metadata.paymentInterval);
			};
			const filterPkg = (pkg) => {
				return pkg.id === parseInt(metadata.packageNr);
			};
			const _currentPkg = packageData.filter(filterPkgInterval)[0]?.packages?.find(filterPkg);

			return _currentPkg;
		} else {
			return {fastspringId: 'Unknown'};
		}
	};

	return (
		<Paper className="rounded-8 shadow-0 border-1 p-16 my-32">
			<Typography color="text.secondary" className="text-14 font-bold leading-6 mb-16">
				Invoice history
			</Typography>
			<Table>
				<TableBody>
					{data?.invoiceInfo.map((row, key) => (
						<TableRow key={key}>
							<TableCell className="p-6 leading-4">
								<Typography color="text.primary" className="text-14">
									{moment.unix(row?.created).format('D MMMM YYYY')}
								</Typography>
							</TableCell>
							<TableCell className="p-6 leading-4">
								<Typography color="text.primary" className="text-14">
									{row.currency.toUpperCase()} ${row.total / 100}
								</Typography>
							</TableCell>
							<TableCell className="p-6 leading-4">
								<StatusTagged className="capitalize" variant={row.paid ? 'success' : 'error'}>
									{row.status}
								</StatusTagged>
							</TableCell>
							<TableCell className="p-6 leading-4">
								<Typography color="text.primary" className="text-14 capitalize">
									{getPlan(row.subscription_details?.metadata)?.fastspringId}
								</Typography>
							</TableCell>
							<TableCell className="p-6 leading-4">
								<IconButton onClick={() => window.open(row.invoice_pdf, '_blank', 'noreferrer,nofollow,noopener')}>
									<DownloadIcon />
								</IconButton>
							</TableCell>
						</TableRow>
					))}
				</TableBody>
			</Table>
		</Paper>
	);
}
