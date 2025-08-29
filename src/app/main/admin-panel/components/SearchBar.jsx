import StyledSearch from 'app/shared-components/StyledSearch';
import {useState, useCallback} from 'react';
import SearchIcon from '@mui/icons-material/Search';
import debounce from 'lodash/debounce';

export default ({handleSearch}) => {
	const [searchVal, setSearchVal] = useState('');
	return (
		<StyledSearch
			startAdornment={<SearchIcon />}
			disableUnderline
			placeholder="Type what you looking for..."
			className="h-32 w-200 p-3"
			value={searchVal}
			onKeyPress={handleSearch}
			onChange={({target}) => setSearchVal(target.value)}
		/>
	);
};

export const SeachBarWithDebounce = ({handleSearch, defaultValue}) => {
	const [searchVal, setSearchVal] = useState(defaultValue);

	const callHandleSeach = useCallback(
		debounce((e) => handleSearch(e), 500),
		[handleSearch],
	);

	const onHandleChange = (e) => {
		setSearchVal(e.target.value);
		callHandleSeach(e);
	};

	return (
		<StyledSearch
			startAdornment={<SearchIcon />}
			disableUnderline
			placeholder="Type what you're looking for..."
			className="h-32 w-200 p-3"
			value={searchVal}
			onChange={onHandleChange}
		/>
	);
};
