import React, {useEffect, useState} from 'react';
import {useSelector} from 'react-redux';
import {PresetIcon} from 'app/shared-components/svgs';
import {Button, styled, Tooltip} from '@mui/material';
import {adsFilterInitialState, selectAdsFilters} from 'app/main/ads/store/filterSlice';
import {selectAdsState} from 'app/main/ads/store/adsSlice';
import {pageInitialState, selectPagesFilter} from 'app/main/pages-page/store/filterSlice';
import {selectPagesData, changeIsShowPresets} from 'app/main/pages-page/store/pagesSlice';
import StyledPopover from '../StyledPopover';
import NoPresets from './NoPresets';
import SavePresets from './SavePresets';
import PresetList from './PresetList';
import {filterUpdatedValuesExt, isDarkMode} from 'app/utils/index';
import {useTheme} from '@mui/material/styles';
import {useDispatch} from 'react-redux';

const StyledTooltip = styled(({className, ...props}) => <Tooltip {...props} classes={{popper: className}} />)(({theme}) => ({
	zIndex: theme.zIndex.tooltip + 1,
	[`& .MuiTooltip-arrow:before`]: {
		// borderColor: theme.palette.cta.main,
		backgroundColor: theme.palette.cta.main,
		border: 'none',
	},
	[`& .MuiTooltip-tooltip`]: {
		border: 'solid 1px',
		borderColor: theme.palette.cta.main,
		color: theme.palette.text.secondary,
		backgroundColor: theme.palette.cta.main,
		fontSize: 12,
		lineHeight: '16px',
		fontWeight: 500,
	},
}));

const StyledButton = styled(Button)(({theme}) => ({
	border: `1px solid ${theme.palette.divider}`,
}));

export default function Presets({page, setIsFilterMenuShow}) {
	const theme = useTheme();
	const dispatch = useDispatch();
	const selectStatesAds = useSelector(selectAdsState);
	const selectStatesPage = useSelector(selectPagesData);

	const [closePopover, setClosePopover] = useState(0);
	const [appliedFiltersAds, setAppliedFiltersAds] = useState({});
	const [appliedFiltersPage, setAppliedFiltersPage] = useState({});
	const [showSavePreset, setShowSavePreset] = useState(false);

	const selectStatesFilterAds = useSelector(selectAdsFilters);
	const selectStatesFilterPage = useSelector(selectPagesFilter);

	useEffect(() => {
		const afAds = filterUpdatedValuesExt(adsFilterInitialState, selectStatesFilterAds, [
			'rowsPerPage',
			'favoritesOnly',
			'hiddenAdsOnly',
			'page',
		]);
		setAppliedFiltersAds(afAds);
	}, [selectStatesFilterAds]);

	useEffect(() => {
		const afPage = filterUpdatedValuesExt(pageInitialState, selectStatesFilterPage, [
			'rowsPerPage',
			'favoritesOnly',
			'hiddenAdsOnly',
			'page',
		]);
		setAppliedFiltersPage(afPage);
	}, [selectStatesFilterPage]);

	const handleClosePopover = () => {
		setClosePopover(closePopover + 1);
		setShowSavePreset(false);
	};

	const handleShowSavePresets = () => {
		// show saving presets form
		setShowSavePreset(true);
	};

	let presetsBody = <div></div>;
	// no presets
	if ((page === 'ads' && selectStatesAds.presets.length === 0) || (page === 'page' && selectStatesPage.presets.length === 0)) {
		presetsBody = <NoPresets></NoPresets>;
	}
	if (
		showSavePreset ||
		(page === 'ads' && Object.keys(appliedFiltersAds).length > 0) ||
		(page === 'page' && Object.keys(appliedFiltersPage).length > 0)
	) {
		presetsBody = (
			<SavePresets handleCancel={handleClosePopover} page={page} appliedFilters={page === 'ads' ? appliedFiltersAds : appliedFiltersPage} />
		);
	}
	if (
		!showSavePreset &&
		((page === 'ads' && selectStatesAds.presets.length > 0) || (page === 'page' && selectStatesPage.presets.length > 0))
	) {
		presetsBody = (
			<PresetList
				page={page}
				handleShowSavePresets={handleShowSavePresets}
				appliedFilters={page === 'ads' ? appliedFiltersAds : appliedFiltersPage}
			/>
		);
	}

	return (
		<div className="presets mr-6">
			<StyledTooltip title="You can save those filters to presets" arrow>
				<StyledButton
					className="border border-solid rounded-8 bg-[#50CD89] min-w-fit px-10 py-12"
					onClick={() => {
						dispatch(changeIsShowPresets(true));
						setIsFilterMenuShow(false);
					}}
				>
					<PresetIcon stroke={theme.palette.text.primary} />
				</StyledButton>
			</StyledTooltip>
		</div>
	);
}
