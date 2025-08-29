import React, {useEffect, useState} from 'react';
import {Box, Button, LinearProgress, Paper, Typography} from '@mui/material';
import {styled} from '@mui/material/styles';
import {selectCollection} from '../../store/collectionSlice';
import {useSelector} from 'react-redux';
import Badge from '@mui/material/Badge';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import {siteStatusData} from 'app/shared-components/static/adminFilterData';
import technologySlugData from 'app/shared-components/static/websiteList';
import {SiteStatusMenu} from './Filters/SiteStatusMenu';
import {TechnologySlugMenu} from './Filters/TechSlugMenu';
import FilterButton from '../../components/FilterButton';

export default function CollectionListFilterBar() {
	//redux store state
	const {siteStatuses, techSlugs, collectionSlice} = useSelector(selectCollection);

	//component states
	const [siteStatusAnchorEl, setSiteStatusAnchorEl] = useState(null);
	const [techSlugAnchorEl, setTechSlugAnchorEl] = useState(null);

	const isSiteStatusOpen = !!siteStatusAnchorEl;
	const isTechSlugOpen = !!techSlugAnchorEl;

	//click handlers of filter items
	const handleSiteStatusClick = (event) => {
		setSiteStatusAnchorEl(event.currentTarget);
	};
	const handleTechSlugClick = (event) => {
		setTechSlugAnchorEl(event.currentTarget);
	};

	//close handlers of filter items
	const handleSiteStatusClose = (event) => {
		setSiteStatusAnchorEl(null);
	};
	const handleTechSlugClose = (event) => {
		setTechSlugAnchorEl(null);
	};

	//component life cycle
	useEffect(() => {
		handleSiteStatusClose();
		handleTechSlugClose();
	}, [collectionSlice]);

	return (
		<Box className="flex space-x-10 items-center flex-wrap text-gray-700 text-xs">
			<Badge badgeContent={siteStatuses.length === siteStatusData.length ? 'All' : siteStatuses.length} color="cta">
				<FilterButton isActive={!!siteStatuses.length} onClick={handleSiteStatusClick}>
					Status <ExpandMoreIcon fontSize="small" />
				</FilterButton>
			</Badge>

			<Badge badgeContent={techSlugs.length === technologySlugData.length ? 'All' : techSlugs.length} color="cta">
				<FilterButton isActive={!!techSlugs.length} onClick={handleTechSlugClick}>
					Technology <ExpandMoreIcon fontSize="small" />
				</FilterButton>
			</Badge>

			<SiteStatusMenu
				open={isSiteStatusOpen}
				anchorEl={siteStatusAnchorEl}
				handleClose={handleSiteStatusClose}
				className="!max-h-512"
				anchorOrigin={{
					horizontal: 'left',
					vertical: 'bottom',
				}}
			/>

			<TechnologySlugMenu
				open={isTechSlugOpen}
				anchorEl={techSlugAnchorEl}
				handleClose={handleTechSlugClose}
				className="!max-h-512"
				anchorOrigin={{
					horizontal: 'left',
					vertical: 'bottom',
				}}
			/>
		</Box>
	);
}
