import React, {useEffect, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import PresetListItem from './PresetListItem';
import {Box, Button} from '@mui/material';
import {selectAdsState} from 'app/main/ads/store/adsSlice';
import {selectPagesData} from 'app/main/pages-page/store/pagesSlice';
import {ThemeColor} from 'app/main/ads/components/Filters/util';
import _ from 'lodash';

export default function PresetList({page, handleShowSavePresets, appliedFilters}) {
	const filters = useSelector(page === 'ads' ? selectAdsState : selectPagesData);

	let filterKeys = Object.keys(appliedFilters);
	const [hasEqualPreset, setHasEqualPreset] = useState(false);
	useEffect(() => {
		setHasEqualPreset(filters.presets.filter((preset) => _.isEqual(preset.info, appliedFilters)).length);
	}, [filters, appliedFilters]);

	return (
		<>
			<Box className="overflow-auto" style={{maxHeight: 400, margin: '-12px'}}>
				{filters.presets.map((preset, idx) => {
					return <PresetListItem page={page} key={idx} index={idx} preset={preset} />;
				})}
			</Box>
			{filterKeys.length > 0 && !hasEqualPreset && (
				<Box
					className="p-12"
					style={{
						margin: '12px -12px -12px -12px',
						borderTop: 'solid 1px ' + ThemeColor('primary_5'),
					}}
				>
					<Button color="success" variant="contained" className="w-full font-semibold" onClick={handleShowSavePresets}>
						Save active filters to preset
					</Button>
				</Box>
			)}
		</>
	);
}
