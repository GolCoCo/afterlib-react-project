import React from 'react';
import {Box, useTheme, useMediaQuery} from '@mui/material';
import FiltersShortcuts from './FiltersShortcuts';
import EditCardComponent from './EditCard';
import SortComponent from './SortComponent';
import {AdvancedSearchInputBox} from 'app/shared-components/search/AdvancedSearchInputBox';

export default function Filters({isFilterMenuShow, setIsFilterMenuShow}) {
	const theme = useTheme();
	const matchesXS = useMediaQuery(theme.breakpoints.down(420));

	return (
		<Box className={`flex md:flex-row md:space-y-0 items-center md:justify-between w-full${matchesXS ? ' flex-wrap' : ''}`}>
			{/* filters bar right side */}
			<Box className="flex items-center space-x-4">
				<FiltersShortcuts
					isFilterMenuShow={isFilterMenuShow}
					setIsFilterMenuShow={setIsFilterMenuShow}
				/>
				<SortComponent />

				<div className='pt-7'>
					<AdvancedSearchInputBox hasAdvancedSearch={true} searchFor="meta_ads" />
				</div>
			</Box>
			<EditCardComponent />
		</Box>
	);
}
