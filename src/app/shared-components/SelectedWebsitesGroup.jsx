import React, {useEffect, useState} from 'react';
import {Box, styled, IconButton, Typography} from '@mui/material';
import {CloseIcon} from './svgs';
import websiteList from 'app/shared-components/static/websiteList';
import StyledWebsiteGroup from 'app/shared-components/StyledWebsiteGroup';

export default function SelectedWebsitesGroup({filter, advancedFilter, show, onClose = () => {}, onClick = () => {}, Icon}) {
	if (!show || (!Boolean(filter) && (!Boolean(advancedFilter) || advancedFilter.technologies.length === 0))) {
		return <></>;
	}
	const filterLength =
		advancedFilter &&
		(advancedFilter.filterScope !== 'any_added' || advancedFilter.technologies.filter((lang) => lang[1] == 'exclude').length > 0)
			? 0
			: filter?.length;
	const advancedFilterLength = advancedFilter
		? advancedFilter.filterScope == 'any_added' && advancedFilter.technologies.filter((lang) => lang[1] == 'exclude').length == 0
			? 0
			: advancedFilter.technologies?.length
		: undefined;

	const filtersArray = websiteList.filter((action) => filter?.includes(action.slug));

	return (
		<StyledWebsiteGroup className="flex items-center">
			<Box className="flex items-center justify-center w-24 h-24 px-6 link-icon rounded-s-8">{Icon}</Box>

			<Box className="flex items-center h-24 px-6 py-4 space-x-4 font-medium websites-groups rounded-e-8">
				<Box className="flex items-center" onClick={(event) => onClick(event, advancedFilterLength > 0 ? true : false)}>
					{filterLength > 0 && (
						<Box className="flex space-x-4 cursor-pointer">
							{filtersArray
								.filter((val, index) => index <= 2)
								.map((val, key) => (
									<img
										className="w-16 h-16"
										src={`/assets/afterlib/images/tech-icons/${val.slug}.png`}
										alt={val.label}
										title={val.label}
										key={key}
									/>
								))}
						</Box>
					)}
					{filterLength > 0 && (
						<Typography color="text.primary" className="font-medium capitalize text-12">
							<span className="ml-4 text-12">{filterLength > 3 ? ` +${filterLength - 3}` : ''}</span>
						</Typography>
					)}
					{advancedFilterLength > 0 && (
						<Box className="flex space-x-4 cursor-pointer">
							{advancedFilter?.technologies
								.filter((val, index) => index <= 2)
								.map((filter) => ({
									...websiteList.find((item) => item.slug == filter[0]),
									inc: filter[1],
								}))
								.map((val, key) => (
									<React.Fragment key={key}>
										<img className="w-16 h-16" src={`/assets/afterlib/images/tech-icons/${val.slug}.png`} alt={val.label} title={val.label} />
										{`${val.inc == 'include' ? '-in' : '-ex'}`}
									</React.Fragment>
								))}
						</Box>
					)}
					{advancedFilterLength > 0 && (
						<Typography color="text.primary" className="font-medium capitalize text-12">
							<span className="ml-4 text-12">{advancedFilterLength > 3 ? ` +${advancedFilterLength - 3}` : ''}</span>
						</Typography>
					)}
				</Box>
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
