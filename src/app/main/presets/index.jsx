import React, {useEffect, useRef, useState} from 'react';
import {useGetMyPresetsMutation} from './api';
import {PresetsView} from './PresetsView';
import {NonePresetsView} from './NonePresetsView';
import ProgressBar from 'app/shared-components/ProgressBar';
import {styled} from '@mui/material';
import FusePageSimple from '@fuse/core/FusePageSimple';
import FuseLoading from '@fuse/core/FuseLoading';

const Root = styled(FusePageSimple)(({theme}) => ({
	'& .FusePageSimple-header': {
		backgroundColor: theme.palette.background.paper,
		borderBottomWidth: 1,
		borderStyle: 'solid',
		borderColor: theme.palette.divider,
	},
	'& .FusePageSimple-toolbar': {},
	'& .FusePageSimple-content': {},
	'& .FusePageSimple-sidebarHeader': {},
	'& .FusePageSimple-sidebarContent': {},
}));

const PresetsPage = () => {
	const [hasMyPresets, setHasMyPresets] = useState(true);
	const [
		getMyPresets,
		{data: presetsData, isSuccess: isPresetsFetched, isLoading: isLoadingPresets, isError: isErrorLoadingPresets, error: loadingPresetsError},
	] = useGetMyPresetsMutation();

	useEffect(() => {
		getMyPresets({page: 1, isGeneralRecomm: false, sortBy: 'name', sortDirection: 'desc'});
	}, [getMyPresets]);

	useEffect(() => {
		if (isPresetsFetched && presetsData) {
			setHasMyPresets(!!presetsData.result.length);
		}
		if (isErrorLoadingPresets) {
			setHasMyPresets(false);
		}
	}, [isPresetsFetched, isErrorLoadingPresets, loadingPresetsError, presetsData]);

	const reloadPresets = () => {
		setHasMyPresets(false);
		getMyPresets({page: 1, isGeneralRecomm: false});
	};

	if (isLoadingPresets || !isPresetsFetched) return <FuseLoading />;
	return <Root content={<>{hasMyPresets ? <PresetsView reload={reloadPresets} /> : <NonePresetsView />}</>} scroll="content" />;
};

export default PresetsPage;
