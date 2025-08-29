import React, {useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {Box, Button, useTheme} from '@mui/material';
import AdvancedFilter from './AdvancedFilter';
import FirstBlock from './FirstBlock';
import SecondBlock from './SecondBlock';
import ThirdBlock from './ThirdBlock';
import FourthBlock from './FourthBlock';
import FifthBlock from './FifthBlock';
import PresetFilter from './presetFilter';
import {selectPresetPageState} from 'app/main/presets/store/filterSlice';

function FilterMenu({setIsFilterMenuShow}) {
	const dispatch = useDispatch();
	const [isAdvanced, setIsAdvanced] = useState(false);
	const {currentPagePresetName} = useSelector(selectPresetPageState);

	return (
		<Box className="flex flex-col space-y-8">
			<AdvancedFilter setIsFilterMenuShow={setIsFilterMenuShow} isAdvanced={isAdvanced} setIsAdvanced={setIsAdvanced} />
			{currentPagePresetName !== 'Save filter preset' && <PresetFilter />}
			<FirstBlock />
			<SecondBlock />
			<ThirdBlock />
			<FourthBlock />
			<FifthBlock />
		</Box>
	);
}

export default FilterMenu;
