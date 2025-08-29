import React, {useEffect, useState} from 'react';
import {Box, styled, IconButton, Typography} from '@mui/material';
import {CloseIcon} from './svgs';
import {actionsList} from '../main/ads/components/Filters/AllFilters/CallToAction';
import StyledWebsiteGroup from 'app/shared-components/StyledWebsiteGroup';

export default function SelectedCTAGroup({filter, show, onClose = () => {}, onClick = () => {}, Icon}) {
	if (!show || !Boolean(filter)) {
		return <></>;
	}
	const [filterLength, setFilterLength] = useState(0);
	const [filtersArray, setFiltersArray] = useState([]);

	useEffect(() => {
		setFilterLength(filter.length);
		setFiltersArray(actionsList.filter((action) => filter.includes(action.value)));
	}, [filter]);

	return (
		<StyledWebsiteGroup className="flex items-center">
			<Box className="flex items-center justify-center w-24 h-24 px-6 link-icon rounded-s-8">{Icon}</Box>
			<Box className="flex items-center h-24 px-6 py-4 space-x-4 font-medium websites-groups rounded-e-8">
				<Typography color="text.primary" className="font-medium capitalize cursor-pointer text-12" onClick={onClick}>
					{filtersArray
						.filter((val, index) => index <= 2)
						.map((val, key) => val.label)
						.join(', ')}

					<span className="ml-4 text-12">{filterLength > 3 ? `+${filterLength - 3}` : ''}</span>
				</Typography>
				<IconButton
					className="w-14 h-14 flex items-center px-3 !mr-0"
					onClick={(evt) => {
						evt.stopPropagation();
						evt.preventDefault();
						onClose();
					}}
				>
					<CloseIcon />
				</IconButton>
			</Box>
		</StyledWebsiteGroup>
	);
}
