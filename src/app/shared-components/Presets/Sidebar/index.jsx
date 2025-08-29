import React, {useState, useEffect, useRef} from 'react';
import {styled, useTheme} from '@mui/material/styles';
import themesConfig from 'app/configs/themesConfig';
import {Typography, Box, Button, InputBase} from '@mui/material';
import {useDispatch, useSelector} from 'react-redux';
import {SearchIcon, GoBackAdsStore, PlusIcon, AuthSpinner} from 'app/shared-components/svgs';
import {changeIsShowPresets, selectPagesData} from 'app/main/pages-page/store/pagesSlice';
import {useGetMyPresetsMutation} from 'app/main/presets/api';
import ProgressBar from 'app/shared-components/ProgressBar';
import {TempPresets} from './TempPresets';

const StyledSearchBox = styled(Box)(({theme}) => ({
	display: 'flex',
	flexDirection: 'row',
	alignItems: 'center',
	padding: 8,
	gap: 6,
	width: '100%',
	height: 32,
	borderRadius: 8,
	border: '1px solid #ECEEF5',
	backgroundColor: theme.palette.secondary.main,
}));

const StyledSearchInput = styled(InputBase)(() => ({
	width: 200,
	height: 16,
	fontFamily: 'Roboto',
	fontWeight: 400,
	fontSize: 12,
	borderRadius: 8,
	color: '#9696B2',
}));

const StyledDiv = styled(Box)(({theme}) => ({
	display: 'flex',
	flexDirection: 'row',
	justifyContent: 'center',
	alignItems: 'center',
	width: '100%',
	gap: 4,
	padding: 4,
	height: 32,
	backgroundColor: theme.palette.secondary.main,
	borderRadius: 8,
	border: '0.5px solid #BFBFBF',
	fontFamily: 'Roboto',
	fontWeight: 500,
	fontSize: 12,
	color: theme.palette.background.bg_color,
	cursor: 'pointer',
}));

export const PresetsSidebar = ({type}) => {
	const darkTheme = themesConfig['defaultDark'];
	const lightTheme = themesConfig['default'];
	const dispatch = useDispatch();
	const theme = useTheme();

	const presets = useRef([]);

	const {isShowPresets} = useSelector(selectPagesData);

	const [activeArray, setActiveArray] = useState([]);
	const [activeNumber, setActiveNumber] = useState(0);

	// get preset api
	const [
		getMyPresets,
		{data: presetsData, isSuccess: isPresetsFetched, isLoading: isLoadingPresets, isError: isErrorLoadingPresets, error: loadingPresetsError},
	] = useGetMyPresetsMutation();

	const pageNoRef = useRef(1);
	const [refreshKey, setRefreshKey] = useState(0);

	useEffect(() => {
		if (isShowPresets) getMyPresets({page: pageNoRef.current, isGeneralRecomm: activeNumber == 0 ? false : true});
	}, [isShowPresets, activeNumber]);

	useEffect(() => {
		if (activeNumber == 0) {
			setActiveArray([false, true]);
		} else {
			setActiveArray([true, false]);
		}
	}, [activeNumber]);

	const showMyPresets = () => {
		setActiveNumber(0);
	};

	const showSuggestion = () => {
		setActiveNumber(1);
	};

	useEffect(() => {
		const filteredPresets = presetsData?.result.filter(
			(preset) => (type === 'ads' && !preset.isPageSetting) || (type === 'page' && preset.isPageSetting),
		);
		presets.current = filteredPresets;
		setRefreshKey((refreshKey) => refreshKey + 1);
	}, [getMyPresets, isPresetsFetched]);

	const updatePresets = (action, payload) => {
		if (action == 'DELETE') {
			const {presetId} = payload;
			presets.current = presets.current.filter((_) => _.id != presetId);
			if (presets.current.length == 0 && isNoMore.current == true) {
				reload();
			}
			setRefreshKey((refreshKey) => refreshKey + 1);
		}
		if (action == 'UPDATE NAME') {
			const {id, name} = payload;
			const index = presets.current.findIndex((_) => _.id == id);
			if (index != -1) {
				presets.current = presets.current.map((preset, idx) => (idx == index ? {...preset, name} : preset));
			}
			setRefreshKey((refreshKey) => refreshKey + 1);
		}
		if (action == 'DUPLICATE') {
			const {originId, duplicateData} = payload;
			const index = presets.current.findIndex((_) => _.id == originId);
			const hasSame = presets.current.findIndex((_) => _.id == duplicateData.id);
			if (index != -1 && hasSame == -1) {
				presets.current = [...presets.current.slice(0, index + 1), duplicateData, ...presets.current.slice(index + 1)];
			}
			setRefreshKey((refreshKey) => refreshKey + 1);
		}
		if (action == 'UPDATE FILTER') {
			const {originId, updatedData} = payload;
			const index = presets.current.findIndex((_) => _.id == originId);
			if (index != -1) {
				presets.current = presets.current.map((preset, idx) => (idx == index ? {...updatedData} : preset));
			}
			setRefreshKey((refreshKey) => refreshKey + 1);
		}
	};

	return (
		<Box className="flex flex-col items-start w-full bg-[#EBEBEB] rounded-12 border-[0.5px] solid border-[#D0D0D0]">
			<Box className="flex flex-col items-start p-8 gap-8 w-full">
				<Box className="flex justify-end w-full p-8 gap-8">
					<Box className="flex flex-col w-full items-start">
						<p className="text-[#999999] text-[12px] font-medium">Filters presets</p>
					</Box>
					<Box className="cursor-pointer" onClick={() => dispatch(changeIsShowPresets(false))}>
						<GoBackAdsStore />
					</Box>
				</Box>
				<Box className="flex flex-col items-start w-full gap-8">
					<StyledSearchBox>
						<SearchIcon stroke="#999999" />
						<StyledSearchInput onChange={(e) => setSearch(e.target.value)} placeholder="Search" />
					</StyledSearchBox>
				</Box>
				<StyledDiv className="flex gap-4">
					<Box
						className="flex items-center justify-center p-8 gap-6 w-full h-[2.4rem] rounded-4 cursor-pointer"
						sx={{
							backgroundColor: `${activeArray[0] ? theme.palette.secondary.main : theme.palette.background.bg_color}`,
							color: `${activeArray[0] ? '#000000' : theme.palette.secondary.main}`,
						}}
						onClick={showMyPresets}
					>
						<pre>
							<span>Your presets</span>
						</pre>
					</Box>
					<Box
						className="flex items-center justify-center p-8 gap-6 w-full h-[2.4rem] rounded-4 cursor-pointer"
						sx={{
							backgroundColor: `${activeArray[1] ? theme.palette.secondary.main : theme.palette.background.bg_color}`,
							color: `${activeArray[1] ? '#000000' : theme.palette.secondary.main}`,
						}}
						onClick={showSuggestion}
					>
						Suggestion
					</Box>
				</StyledDiv>
			</Box>
			{isLoadingPresets ? (
				<Box className="w-full h-[30rem]">
					<ProgressBar />
				</Box>
			) : presets.current?.length == 0 ? (
				<Box className="flex flex-col items-start p-12 gap-12">
					<Box className="flex flex-col items-start gap-6">
						<p className="text-14 font-medium text-[#242424]">You don’t have any saved Filter Presets yet</p>
						<p className="text-12 font-400 text-[#3D3D3D]">
							Save filter presets with your favorite filters & quickly find ads and pages you look for most frequently
						</p>
					</Box>
					<Box className="flex justify-center items-center p-4 gap-4 text-[#FFFFFF] text-10 font-medium bg-[#3D3D3D] rounded-4">
						<PlusIcon stroke="#FFFFFF" size="12" />
						Save first Filters Preset
					</Box>
				</Box>
			) : (
				<Box className="flex flex-col w-full p-8 gap-8">
					{presets.current?.map((_, index) => (
						<TempPresets item={_} key={index} updatePresets={updatePresets} type={type} />
					))}
				</Box>
			)}
			<Box className="flex flex-col w-full items-start p-8 gap-8"></Box>
		</Box>
	);
};
