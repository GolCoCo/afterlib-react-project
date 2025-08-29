import React, {useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {Box, Button, useTheme} from '@mui/material';
import {FilterBarsIcon} from 'app/shared-components/svgs';
import {isDarkMode} from 'app/utils/index';
import AdvancedFilter from './AdvancedFilter';
import FirstBlock from './FirstBlock';
import SecondBlock from './SecondBlock';
import ThirdBlock from './ThirdBlock';
import FourthBlock from './FourthBlock';
import FifthBlock from './FifthBlock';

function FilterMenu({setIsFilterMenuShow}) {
	const dispatch = useDispatch();
	const theme = useTheme();
	const [isAdvanced, setIsAdvanced] = useState(false);

	return (
		<Box className="flex flex-col space-y-8">
			<AdvancedFilter setIsFilterMenuShow={setIsFilterMenuShow} isAdvanced={isAdvanced} setIsAdvanced={setIsAdvanced} />
            <FirstBlock />
            <SecondBlock />
            <ThirdBlock />
            <FourthBlock />
            <FifthBlock />
		</Box>
	);
}

export default FilterMenu;