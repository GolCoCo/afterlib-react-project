import React, {useEffect, useState} from 'react';
import {Box, Button, LinearProgress, Paper, Typography} from '@mui/material';
import {styled} from '@mui/material/styles';
import {selectKeywords} from '../../store/keywordSlice';
import {useSelector} from 'react-redux';
import Badge from '@mui/material/Badge';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import {KeywordCountryMenu} from './Filters/KeywordCountryMenu';
import {KeywordStatusMenu} from './Filters/KeywordStatusMenu';
import {StartedAtDateRangeMenu} from './Filters/StartedAtDateRageMenu';
import keywordCountriesList from 'app/shared-components/static/countriesList';
import {keywordStatusdata} from 'app/shared-components/static/adminFilterData';
import FilterButton from '../../components/FilterButton';

export default function KeywordListFilterBar() {
	//redux store state
	const {countries, status: keywordStatus, startedAt, keywordSlice} = useSelector(selectKeywords);
	//component states
	const [keywordCountryAnchorEl, setKeywordCountryAnchorEl] = useState(null);
	const [keywordStatusAnchorEl, setKeywordStatusAnchorEl] = useState(null);
	const [keywordStartedAtAnchorEl, setKeywordStartedAtAnchorEl] = useState(null);

	const isKeywordCountryOpen = !!keywordCountryAnchorEl;
	const isKeywordStatusOpen = !!keywordStatusAnchorEl;
	const isKeywordStartedAtOpen = !!keywordStartedAtAnchorEl;

	//click handlers of filter items
	const handleKeywordCountryClick = (event) => {
		setKeywordCountryAnchorEl(event.currentTarget);
	};
	const handleKeywordStatusClick = (event) => {
		setKeywordStatusAnchorEl(event.currentTarget);
	};
	const handleKeywordStartedAtClick = (event) => {
		setKeywordStartedAtAnchorEl(event.currentTarget);
	};

	//close handlers of filter items
	const handleKeywordCountryClose = (event) => {
		setKeywordCountryAnchorEl(null);
	};
	const handleKeywordStatusClose = (event) => {
		setKeywordStatusAnchorEl(null);
	};
	const handleKeywordStartedAtClose = (event) => {
		setKeywordStartedAtAnchorEl(null);
	};

	//component life cycle
	useEffect(() => {
		handleKeywordCountryClose();
		handleKeywordStatusClose();
		handleKeywordStartedAtClose();
	}, [keywordSlice]);

	return (
		<Box className="flex space-x-10 items-center flex-wrap text-gray-700 text-xs">
			<Badge badgeContent={countries.length === keywordCountriesList.length ? 'All' : countries.length} color="cta">
				<FilterButton isActive={!!countries.length} onClick={handleKeywordCountryClick}>
					Country <ExpandMoreIcon fontSize="small" />
				</FilterButton>
			</Badge>
			<Badge badgeContent={keywordStatus.length === keywordStatusdata.length ? 'All' : keywordStatus.length} color="cta">
				<FilterButton isActive={!!keywordStatus.length} onClick={handleKeywordStatusClick}>
					Status <ExpandMoreIcon fontSize="small" />
				</FilterButton>
			</Badge>
			<Badge badgeContent={startedAt.length ? '' : 0} color="cta">
				<FilterButton isActive={!!startedAt.length} onClick={handleKeywordStartedAtClick}>
					Started Date <ExpandMoreIcon fontSize="small" />
				</FilterButton>
			</Badge>

			<KeywordCountryMenu
				open={isKeywordCountryOpen}
				anchorEl={keywordCountryAnchorEl}
				handleClose={handleKeywordCountryClose}
				className="!max-h-512"
				anchorOrigin={{
					horizontal: 'left',
					vertical: 'bottom',
				}}
			/>
			<KeywordStatusMenu
				open={isKeywordStatusOpen}
				anchorEl={keywordStatusAnchorEl}
				handleClose={handleKeywordStatusClose}
				className="!max-h-512"
				anchorOrigin={{
					horizontal: 'left',
					vertical: 'bottom',
				}}
			/>
			<StartedAtDateRangeMenu
				open={isKeywordStartedAtOpen}
				anchorEl={keywordStartedAtAnchorEl}
				handleClose={handleKeywordStartedAtClose}
				className="!max-h-512"
				anchorOrigin={{
					horizontal: 'left',
					vertical: 'bottom',
				}}
			/>
		</Box>
	);
}
