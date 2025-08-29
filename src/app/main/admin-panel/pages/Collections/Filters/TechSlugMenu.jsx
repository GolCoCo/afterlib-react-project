import React, {useState} from 'react';
import {Box, Divider, styled, Button, Typography} from '@mui/material';

import {toggleTechSlugFilter, selectCollection, setTechnologySlugFilter} from '../../../store/collectionSlice';

import {HoverMenu, StyledMenuItem} from 'app/shared-components/StyleMenuComponents';
import technologySlugData from 'app/shared-components/static/websiteList';
import StyledCheckBox from 'app/shared-components/StyledCheckbox';
import {useDispatch, useSelector} from 'react-redux';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import StyledBox from 'app/shared-components/StyledPaletteBox';
import StyledButton from 'app/shared-components/StyledAdvancedFilterButton';

const TechSlugItem = ({techSlug, selectedSlugs, disabled}) => {
	const dispatch = useDispatch();
	return (
		<StyledMenuItem
			className={`flex items-center justify-between h-32 ${disabled ? 'opacity-80' : ''}`}
			disabled={disabled}
			onClick={() => !disabled && dispatch(setTechnologySlugFilter(techSlug.slug))}
		>
			<Box className="flex items-center space-x-12">
				<img className="w-24 h-24" src={`/assets/afterlib/images/tech-icons/${techSlug.slug}.png`} alt={techSlug.slug} />
				<span>{techSlug.label}</span>
			</Box>
			<Box className={`flex justify-between`}>
				<StyledCheckBox checked={selectedSlugs.indexOf(techSlug.slug) > -1} className="px-0" />
			</Box>
		</StyledMenuItem>
	);
};
const MenuCard = () => {
	const {techSlugs: selectedTechSlugs} = useSelector(selectCollection);
	const dispatch = useDispatch();
	return (
		<Box>
			<StyledBox className="flex p-4 cursor-pointer">
				<StyledButton
					className="flex items-center justify-start w-full sm:h-72 border-b-1 py-6 px-8"
					startIcon={
						<FilterAltIcon>
							<FilterAltIcon />
						</FilterAltIcon>
					}
					sx={{padding: 0}}
				>
					<Typography className="font-medium text-14" color="#50CD89">
						Site Technology
					</Typography>
				</StyledButton>
				<StyledCheckBox
					indeterminate={!!(selectedTechSlugs && selectedTechSlugs.length && selectedTechSlugs.length !== technologySlugData.length)}
					checked={selectedTechSlugs && selectedTechSlugs.length === technologySlugData.length}
					className="px-4"
					onClick={() => dispatch(toggleTechSlugFilter())}
				/>
			</StyledBox>
			<Divider />
			<Box className="p-4">
				<Box className="my-6 mx-8"></Box>
				{technologySlugData.map((techSlug, key) => (
					<TechSlugItem techSlug={techSlug} key={key} selectedSlugs={selectedTechSlugs} disabled={false} />
				))}
			</Box>
		</Box>
	);
};

export const TechnologySlugMenu = ({open, handleClose, anchorEl, parentMenuItemRef, ...props}) => {
	return <HoverMenu {...{open, handleClose, anchorEl, parentMenuItemRef, ...props}} MenuCard={() => <MenuCard />} />;
};
