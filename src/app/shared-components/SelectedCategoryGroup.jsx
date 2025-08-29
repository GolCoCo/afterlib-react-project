import React, {useEffect, useState} from 'react';
import {Box, styled, IconButton, Typography} from '@mui/material';
import {CloseIcon} from './svgs';
import {categoryList} from '../main/ads/components/Filters/util';
import StyledWebsiteGroup from 'app/shared-components/StyledWebsiteGroup';

export default function SelectedCategoryGroup({filter, advancedFilter, show, onClose = () => {}, onClick = () => {}, Icon}) {
	if (!show || (!Boolean(filter) && (!Boolean(advancedFilter) || advancedFilter.categories.length === 0))) {
		return <></>;
	}
	// const [showText, setShowText] = useState("");

	// useEffect(() => {
	//   let filterLength = filter.length;
	//   let filtersArray = categoryList.filter((category) =>
	//     filter.includes(category.value)
	//   );

	//   let text = filtersArray
	//     .filter((val, index) => index <= 2)
	//     .map((val, key) => val.label)
	//     .join(", ");
	//   if (filterLength > 3) text += " +" + (filterLength - 3);

	//   setShowText(text);
	// }, [filter]);

	const filterLength =
		advancedFilter &&
		(advancedFilter.filterScope !== 'any_added' || advancedFilter.categories.filter((lang) => lang[1] == 'exclude').length > 0)
			? 0
			: filter?.length;
	const advancedFilterLength = advancedFilter
		? advancedFilter.filterScope == 'any_added' && advancedFilter.categories.filter((lang) => lang[1] == 'exclude').length == 0
			? 0
			: advancedFilter.categories?.length
		: undefined;

	const filtersArray = categoryList.filter((action) => filter?.includes(action.value));

	return (
		<StyledWebsiteGroup className="flex items-center">
			<Box className="flex items-center justify-center w-24 h-24 px-6 link-icon rounded-s-8">{Icon}</Box>

			<Box className="flex items-center h-24 px-6 py-4 space-x-4 font-medium websites-groups rounded-e-8">
				<Box className="flex items-center" onClick={(event) => onClick(event, advancedFilterLength > 0 ? true : false)}>
					{filterLength > 0 && (
						<Box className="flex space-x-4 cursor-pointer">
							{filter
								?.filter((val, index) => index <= 2)
								.map((filter) => categoryList.find((item) => item.value == filter))
								.map((val, key) => val.label)
								.join(', ')}
						</Box>
					)}
					{filterLength > 0 && (
						<Typography color="text.primary" className="font-medium capitalize text-12">
							<span className="ml-4 text-12">{filterLength > 3 ? ` +${filterLength - 3}` : ''}</span>
						</Typography>
					)}
					{advancedFilterLength > 0 && (
						<Box className="flex space-x-4 cursor-pointer">
							{advancedFilter?.categories
								.filter((val, index) => index <= 2)
								.map((filter) => ({
									...categoryList.find((item) => item.value == filter[0]),
									inc: filter[1],
								}))
								.map((val, key) => (
									<Box key={key}>
										{val.label}
										{`${val.inc == 'include' ? '-in' : '-ex'}`}
									</Box>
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

	// return (
	//   <StyledWebsiteGroup className="flex items-center">
	//     <Box className="flex items-center justify-center w-24 h-24 px-6 link-icon rounded-s-8">
	//       {Icon}
	//     </Box>
	//     <Box className="flex items-center h-24 px-6 py-4 space-x-4 font-medium websites-groups rounded-e-8">
	//       <Typography
	//         color="text.primary"
	//         className="font-medium capitalize cursor-pointer text-12"
	//         onClick={onClick}
	//         style={{
	//           overflow: "hidden",
	//           textOverflow: "ellipsis",
	//           display: "-webkit-box",
	//           WebkitBoxOrient: "vertical",
	//           whiteSpace: "normal",
	//           WebkitLineClamp: 1, // Number of lines to show before truncating
	//         }}
	//       >
	//         {showText}
	//       </Typography>
	//       <IconButton
	//         className="w-14 h-14 flex items-center px-3 !mr-0"
	//         onClick={(evt) => {
	//           evt.stopPropagation();
	//           evt.preventDefault();
	//           onClose();
	//         }}
	//       >
	//         <CloseIcon />
	//       </IconButton>
	//     </Box>
	//   </StyledWebsiteGroup>
	// );
}
