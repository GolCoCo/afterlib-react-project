import React from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {Box, Button, useTheme} from '@mui/material';
import {FilterBarsIcon} from 'app/shared-components/svgs';
import {isDarkMode} from 'app/utils/index';

function FilterMenuButton({isFilterMenuShow, setIsFilterMenuShow}) {
	const dispatch = useDispatch();
	const theme = useTheme();

	const handleClick = (e) => {
		setIsFilterMenuShow(!isFilterMenuShow);
	};
	
	return (
		<Box className="flex mr-6 space-x-8">
			<Button
				startIcon={<FilterBarsIcon stroke="#052C17" />}
				onClick={handleClick}
				variant="outlined"
				sx={{
					background: theme.palette.cta.main,
					color: '#052C17',
					...(isDarkMode() && { 
						'&:hover': {
							color: "#FFFFFF",
							'& svg': {
								color: "#FFFFFF !important",
							},
							'& path': {
							  stroke: `#FFFFFF !important`,
							},
						}
					}),
				}}
				className='rounded-8'
			>
				All Filters
			</Button>
		</Box>
	);
}

export default FilterMenuButton;