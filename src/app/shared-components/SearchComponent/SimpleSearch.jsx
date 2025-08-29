import React, {useState, useEffect, useRef} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {Box, Divider, Typography, Button, useMediaQuery} from '@mui/material';
import {useTheme} from '@mui/material/styles';
import {SearchIcon} from 'app/shared-components/svgs';
import {selectAdsFilters, setSearch as setAdsSearch} from 'app/main/ads/store/filterSlice';
import {selectPagesFilter, setSearch as setPageSearch} from 'app/main/pages-page/store/filterSlice';
import {isDarkMode} from 'app/utils/index';

export default function SimpleSearch({filterType}) {
	const [showSearch, setShowSearch] = useState(false);
	const [searchVal, setSearchVal] = useState('');
	const theme = useTheme();
	const matchesXS = useMediaQuery(theme.breakpoints.down(420));
	const dispatch = useDispatch();

	const {searchTextAds} = useSelector(selectAdsFilters);
	const {searchTextPage} = useSelector(selectPagesFilter);

	const refSearchInput = useRef();

	useEffect(() => {
		const handleKeyDown = (event) => {
			if ((event.ctrlKey || event.metaKey) && event.key === 'k') {
				event.stopPropagation();
				event.preventDefault();
				if (!showSearch) setShowSearch(true);
				if (refSearchInput && refSearchInput.current) refSearchInput.current.focus();
			}
		};

		document.addEventListener('keydown', handleKeyDown);

		return () => {
			document.removeEventListener('keydown', handleKeyDown);
		};
	}, []);

	// useEffect(() => {
	//   if (searchTextAds) setSearchVal(searchTextAds);
	// }, [searchTextAds]);

	useEffect(() => {
		if (searchTextPage) setSearchVal(searchTextPage);
	}, [searchTextPage]);

	const handleClickSearch = () => {
		setShowSearch(true);
	};

	const onChangeSearchVal = (e) => {
		setSearchVal(e.target.value);
	};

	const onKeyDown = (e) => {
		if (e.key === 'Enter') {
			if (searchVal === '' || !searchVal) {
				setShowSearch(false);
			}

			if (filterType === 'meta_ads') dispatch(setAdsSearch(searchVal));
			else if (filterType === 'pages_library') dispatch(setPageSearch(searchVal));
		}
	};

	const afterLibTheme = window.localStorage.getItem('afterlib-theme');

	return (
		<Box className={`${matchesXS ? ' flex-1' : ''}`}>
			{/* Search */}
			<Button
				className="flex h-32 border rounded-8 cursor-pointer"
				startIcon={<SearchIcon stroke={isDarkMode() ? '#9F9FCB' : '#3E3E66'} />}
				style={{
					width: matchesXS ? '100%' : 300,
					padding: '8px',
					position: 'relative',
				}}
				onClick={handleClickSearch}
				color="primary"
				variant="outlined"
			>
				<Typography color="text.primary" className="font-medium text-12" style={{lineHeight: '14px'}}>
					Search
				</Typography>
				<Typography color="text.primary_30" className="ml-3 font-medium text-12" style={{lineHeight: '14px'}}>
					(CMD + K)
				</Typography>
				{showSearch && (
					<input
						ref={refSearchInput}
						placeholder="Search (CMD + K)"
						autoFocus
						style={{
							position: 'absolute',
							right: 12,
							top: 2,
							width: 95,
							height: 26,
							fontFamily: 'Roboto',
							fontSize: 12,
							fontWeight: 500,
							background: afterLibTheme === 'dark' ? '#111114' : '#FFF',
						}}
						value={searchVal}
						onChange={onChangeSearchVal}
						onKeyDown={onKeyDown}
					/>
				)}
			</Button>
		</Box>
	);
}
