import React, {useState, useEffect} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import Box from '@mui/material/Box';
import {FilterBarsIcon} from 'app/shared-components/svgs';
import {Button} from '@mui/material';
import {changeIsShowPresets, selectPagesData} from '../../../store/pagesSlice';
import {useTheme} from '@mui/material/styles';

function AllFilters({isFilterMenuShow, setIsFilterMenuShow}) {
	const dispatch = useDispatch();
	const [anchorEl, setAnchorEl] = useState(null);
	const theme = useTheme();
	const open = Boolean(anchorEl);

	const handleClick = (event) => {
		setIsFilterMenuShow(!isFilterMenuShow);
		dispatch(changeIsShowPresets(false));
	};
	return (
		<Box className="flex mr-6 space-x-8">
			<Button
				startIcon={<FilterBarsIcon stroke={theme.palette.text.primary} />}
				id="all-filters-button"
				aria-controls={open ? 'basic-menu' : undefined}
				aria-haspopup="true"
				aria-expanded={open ? 'true' : undefined}
				onClick={handleClick}
				color="secondary"
				variant="outlined"
				className="rounded-8 bg-[#50CD89]"
			>
				All Filters
			</Button>
		</Box>
	);
}

export default AllFilters;
