import React, {useEffect, useState} from 'react';
import {Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, Divider, Menu, MenuItem} from '@mui/material';
import {PreviousSearchAdIcon, PreviousSearchIcon, PreviousSearchPageIcon, PreviousSearchTimeIcon} from 'app/shared-components/svgs';
import {makeKiroText} from 'app/utils/index';
import Carousel from 'react-multi-carousel';
import {useGetMyPresetsMutation} from './api';
import ProgressBar from 'app/shared-components/ProgressBar';
import {PresetCard, PresetCardSkeleton} from './PresetCard';

const PreviousSearchCardSkeleton = () => {
	return (
		<Box className={`bg-white w-full rounded-[4px] p-[8px] flex flex-col text-[12px] font-[400]`} style={{userSelect: 'none'}}>
			<Box className="font-[700] leading-[16px] font-['Roboto'] text-[#3E3E66] flex flex-row items-center mt-5">
				<Skeleton variant="rounded" className="w-1/3" height={10} />
				<Skeleton variant="rounded" className="w-1/3 ml-5" height={10} />
			</Box>
			<Box className="flex items-center justify-start text-[#9696B2] pt-10 mt-5">
				<Skeleton variant="rounded" className="w-full" height={10} />
			</Box>
		</Box>
	);
};

const PreviousSearchCard = ({adCount, filterCount, timeStamp, filter, className: _className, type, ...rest}) => {
	// const dispatch = useDispatch();
	const handleSearch = () => {};
	return (
		<Box
			className={`bg-white w-full rounded-[8px] p-[8px] flex flex-col gap-[4px] text-[12px] font-[550] cursor-pointer border-[0.5px] select-none border-solid border-[#D0D0D0] m-[1px] ${_className}`}
			onClick={handleSearch}
		>
			<Box className="leading-[16px] font-['Roboto'] text-[#3D3D3D] flex flex-row items-center">
				<Box className="pr-[5px]">{type == 'ad' ? <PreviousSearchAdIcon /> : <PreviousSearchPageIcon />}</Box>
				<Box className="pr-[5px]">
					{makeKiroText(adCount)} ads • {filterCount} filters
				</Box>
			</Box>
			<Box className="flex items-center justify-start text-[#999] font-[500]">
				<Box className="pr-[5px]">
					<PreviousSearchTimeIcon />
				</Box>
				<span className="pr-[5px]">{timeStamp} ago</span>
			</Box>
		</Box>
	);
};
const responsive = {
	superLargeDesktop: {
		// the naming can be any, depends on you.
		breakpoint: {max: 4000, min: 3000},
		items: 4,
	},
	desktop: {
		breakpoint: {max: 3000, min: 1024},
		items: 4,
	},
	tablet: {
		breakpoint: {max: 1024, min: 464},
		items: 2,
	},
	mobile: {
		breakpoint: {max: 464, min: 0},
		items: 1,
	},
};

const PrevIcon = () => {
	return (
		<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
			<path d="M15 18L9 12L15 6" stroke="#DCDCE5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
		</svg>
	);
};
const NextIcon = () => {
	return (
		<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
			<path d="M9 18L15 12L9 6" stroke="#999999" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
		</svg>
	);
};
const CarouselButtonGroup = ({next, previous, goToSlide, ...rest}) => {
	const {
		carouselState: {currentSlide, totalItems, slidesToShow},
	} = rest;
	return (
		<div className="absolute w-full">
			<button
				className={`absolute top-[-12px] left-[-30px] flex justify-center items-center rounded-[8px] ${
					currentSlide === 0 ? 'text-[#DCDCE5] cursor-default' : 'text-[#242424]'
				}`}
				onClick={() => previous()}
			>
				<PrevIcon />
			</button>
			<button
				className={`absolute top-[-12px] right-[-36px] flex justify-center items-center rounded-[8px] ${
					currentSlide === totalItems - slidesToShow ? 'text-[#DCDCE5] cursor-default' : 'text-[#242424]'
				}`}
				onClick={() => next()}
			>
				<NextIcon />
			</button>
		</div>
	);
};

const HeadingIcon = () => {
	return (
		<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
			<path
				d="M8 5.33333H8.00667M8 10.6667V7H7.33333M8 10.6667H7.33333M8 10.6667H8.66667M8 14C11.3137 14 14 11.3137 14 8C14 4.68629 11.3137 2 8 2C4.68629 2 2 4.68629 2 8C2 11.3137 4.68629 14 8 14Z"
				stroke="white"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</svg>
	);
};

const HowToSavePresetsDialog = ({open, setShowHowTo}) => {
	return (
		<Dialog open={open} className="font-[550]">
			<DialogTitle className="p-0">
				<div className="px-[12px] py-[8px] flex flex-row gap-[12px] border-b-[1px] border-solid border-[#D0D0D0] items-center bg-[#F5F5F5] ">
					<span className="text-[12px] text-[#242424] flex-grow font-[550]">How to save presets</span>
					<div onClick={() => setShowHowTo(false)} className="cursor-pointer">
						<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
							<path d="M7 7L13 13M13 7L7 13" stroke="#242424" strokeLinecap="round" strokeLinejoin="round" />
						</svg>
					</div>
				</div>
			</DialogTitle>
			<DialogContent className="p-[12px] min-w-[446px] m-0">
				<div className="mt-[12px] text-[#3D3D3D] font-500">
					<div>1. Go to any of the library.</div>
					<div>2. Select the filters you use frequently.</div>
					<div>3. Save these filters as a preset.</div>
					<div>4. Use your presets anytime you want.</div>
				</div>
			</DialogContent>
			<DialogActions className="flex flex-row justify-end items-center px-[12px] py-[8px] gap-[8px] bg-[#F5F5F5] border-t-1 border-solid border-[#D0D0D0]">
				<Button className="flex flex-row justify-center items-center p-[4px] gap-[4px] border-1 border-solid border-[#D0D0D0] rounded-[4px] bg-[#FFF] text-[#242424] font-550">
					<svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
						<path
							d="M6.69454 6.69454L9.5 9.5M4.75 7.5C6.26878 7.5 7.5 6.26878 7.5 4.75C7.5 3.23122 6.26878 2 4.75 2C3.23122 2 2 3.23122 2 4.75C2 6.26878 3.23122 7.5 4.75 7.5Z"
							stroke="#242424"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
					</svg>
					<span>Search ads</span>
				</Button>
				<Button className="flex flex-row justify-center items-center p-[8px] gap-[4px] border-1 border-solid border-[#D0D0D0] rounded-[4px] bg-[#FFF] text-[#242424] font-550">
					<svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
						<path
							d="M6.69454 6.69454L9.5 9.5M4.75 7.5C6.26878 7.5 7.5 6.26878 7.5 4.75C7.5 3.23122 6.26878 2 4.75 2C3.23122 2 2 3.23122 2 4.75C2 6.26878 3.23122 7.5 4.75 7.5Z"
							stroke="#242424"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
					</svg>
					<span>Search pages</span>
				</Button>
			</DialogActions>
		</Dialog>
	);
};
const PresetsPageHeading = () => {
	const [showHowTo, setShowHowTo] = useState(false);

	return (
		<div className="flex flex-col gap-[16px] ">
			<p className="font-[700] text-[32px] text-[#242424]">You don’t have any saved Filter Presets yet</p>
			<p className="font-[500] text-[14px] text-[#3D3D3D]">
				Save filter presets with your favorite filters & <br />
				quickly find ads and pages you look for most frequently
			</p>
			<HowToSavePresetsDialog open={showHowTo} setShowHowTo={setShowHowTo}></HowToSavePresetsDialog>
			<button
				className="w-[139px] h-[32px] p-[8px] flex flex-row gap-[4px] bg-[#242424] hover:bg-[#242424] rounded-[8px]"
				onClick={() => {
					setShowHowTo(true);
				}}
			>
				<HeadingIcon />
				<span className="text-[12px] font-[500] text-white">How to save preset</span>
			</button>
		</div>
	);
};

export const NonePresetsView = () => {
	const [
		getMyPresets,
		{data: presetsData, isSuccess: isPresetsFetched, isLoading: isLoadingPresets, isError: isErrorLoadingPresets, error: loadingPresetsError},
	] = useGetMyPresetsMutation();

	useEffect(() => {
		getMyPresets({page: 1, isGeneralRecomm: true});
	}, [getMyPresets]);

	return (
		<div className="w-full h-full relative overflow-auto">
			<div className="w-full absolute flex justify-center align-middle">
				<Box className="w-7/12 p-[32px]">
					<PresetsPageHeading />
					<Box className="w-full flex flex-col mt-[40px] gap-5">
						<Box className="flex flex-row items-center gap-5 text-[#999]">
							<PreviousSearchIcon />
							<Box className="text-[12px] font-[500] "> Your previous search</Box>
						</Box>
						<Box className="flex flex-row items-center relative">
							<Carousel
								className="w-full flex flex-row pl-[4px]"
								responsive={responsive}
								arrows={false}
								customButtonGroup={<CarouselButtonGroup />}
								renderButtonGroupOutside={true}
								partialVisible={false}
								itemClass="pr-[8px]"
							>
								<PreviousSearchCard adCount={3000} filterCount={12} filter={null} timeStamp={'Recent'} type={'ad'} />
								<PreviousSearchCard adCount={3000} filterCount={12} filter={null} timeStamp={'Recent'} type={'ad'} />
								<PreviousSearchCard adCount={3000} filterCount={12} filter={null} timeStamp={'Recent'} type={'ad'} />
								<PreviousSearchCard adCount={3000} filterCount={12} filter={null} timeStamp={'Recent'} type={'ad'} />
							</Carousel>
						</Box>
					</Box>

					<Box className="w-full flex flex-col mt-[40px] gap-5">
						<Box className="flex flex-row items-center gap-5 ">
							<Box className="text-[32px] font-[700] text-[#12121F]"> Suggested Presets</Box>
						</Box>
						<Box className="grid md:grid-cols-2 sm:grid-cols-1 gap-8">
							{presetsData && presetsData.result.map((preset) => <PresetCard preset={preset} key={preset.id} isSuggested={true} />)}
							{isLoadingPresets && [...Array(6)].map((_) => <PresetCardSkeleton />)}
						</Box>
					</Box>
				</Box>
			</div>
		</div>
	);
};
