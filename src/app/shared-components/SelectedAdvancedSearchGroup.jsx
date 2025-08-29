import React, {useEffect, useState} from 'react';
import {Box, styled, IconButton, Typography} from '@mui/material';
import {CloseIcon} from './svgs';
import StyledTooltip from './StyledTooltip';
import {setOpenSearchDialog} from 'app/main/ads/store/adsSlice';
import {useDispatch} from 'react-redux';
import StyledWebsiteGroup from 'app/shared-components/StyledWebsiteGroup';

export default function SelectedAdvancedSearchGroup({filter, show, onClose = () => {}, Icon, searchText, type = 'ads'}) {
	const dispatch = useDispatch();
	const [filterLength, setFilterLength] = useState(0);
	const [tooltipText, setTooltipText] = useState([]);

	useEffect(() => {
		let keys = 0;
		let text = '';
		if (filter) {
			keys += filter
				.map((val) => val[1].length)
				.reduce((accumulator, currentValue) => {
					return accumulator + currentValue;
				}, 0);
			text = filter
				.filter((val) => val[1].length > 0)
				.map((val) => `${val[0]}: ${val[1].map((val) => `${val[0]}-${val[1] == 'include' ? 'in' : 'ex'}`)}`);
		}
		if (searchText != undefined && searchText != '') {
			text = [`Simple search : ${searchText}`];
			keys += 1;
		}
		setFilterLength(keys);
		setTooltipText(text);
	}, [filter, searchText]);

	if (!show || filterLength === 0) {
		return <></>;
	}

	return (
		<StyledWebsiteGroup className="flex items-center">
			<Box className="flex items-center justify-center w-24 h-24 px-6 link-icon rounded-s-8">{Icon}</Box>
			<Box className="flex items-center h-24 px-6 py-4 space-x-4 font-medium websites-groups rounded-e-8">
				<StyledTooltip
					title={
						<>
							{tooltipText.map((text, index) => (
								<Typography key={index} className="text-10">
									{text}
								</Typography>
							))}
						</>
					}
					placement="bottom"
				>
					<Typography
						color="text.primary"
						className="font-medium capitalize cursor-pointer text-12"
						onClick={() => {
							if (type === 'ads') {
								dispatch(setOpenSearchDialog(true));
							} else if (type === 'pages') {
							}
						}}
					>
						{`${filterLength} Keyword${filterLength > 1 ? 's' : ''}`}
					</Typography>
				</StyledTooltip>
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
