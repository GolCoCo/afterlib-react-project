import {Box, Button, Skeleton, useMediaQuery} from '@mui/material';
import {
	NextSearchIcon,
	PrevSearchIcon,
	PreviousSearchAdIcon,
	PreviousSearchIcon,
	PreviousSearchPageIcon,
	PreviousSearchTimeIcon,
} from 'app/shared-components/svgs';
import React, {useState} from 'react';
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import {useGetPreviousSearchFiltersMutation} from '../api';
import {useEffect} from 'react';
import {formatDistanceToNow} from 'date-fns';
import {makeKiroText} from 'app/utils/index';
import {adsFilterInitialState, applyFilterPreset as applyAdsFilterPreset} from '../../ads/store/filterSlice';
import {useDispatch} from 'react-redux';
import {applyFilterPreset as applyPageFilterPreset, pageInitialState} from '../../pages-page/store/filterSlice';
import {useTheme} from '@mui/styles';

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
	const dispatch = useDispatch();
	const handleSearch = () => {
		if (type == 'ad') {
			localStorage.setItem('afterlib_filter_ads', JSON.stringify({...adsFilterInitialState, ...filter}));
			dispatch(applyAdsFilterPreset({...adsFilterInitialState, ...filter}));
			window.open(`${window.location.origin}/ads`, '_blank');
		} else {
			let _filter = {...filter};
			// const altKeyPairs = {
			// 	creationDate: 'dateRange',
			// };
			// Object.keys(altKeyPairs).map((key) => {
			// 	if (_filter.hasOwnProperty(key)) {
			// 		_filter[altKeyPairs[key]] = _filter[key];
			// 		delete _filter[key];
			// 	}
			// });
			localStorage.setItem('afterlib_filter_page', JSON.stringify({...pageInitialState, ..._filter}));
			dispatch(applyPageFilterPreset({...pageInitialState, ..._filter}));
			window.open(`${window.location.origin}/pages`, '_blank');
		}
	};
	return (
		<Box
			className={`bg-white w-full rounded-[8px] p-[8px] flex flex-col gap-[4px] text-[12px] font-[500] cursor-pointer border-[0.5px] select-none border-solid border-[#D0D0D0] ${_className} m-[1px] hover:border-[1.5px] hover:border-[#BFBFBF] h-fit`}
			onClick={handleSearch}
		>
			<Box className="leading-[16px] text-[#3D3D3D] font-[500] flex flex-row items-center">
				<Box className="pr-[5px]">{type == 'ad' ? <PreviousSearchAdIcon /> : <PreviousSearchPageIcon />}</Box>
				<Box className="pr-[5px]">
					{makeKiroText(adCount)} {type == 'ad' ? 'ads' : 'pages'} • {filterCount} filters
				</Box>
			</Box>
			<Box className="flex items-center justify-start text-[#999999] font-[500] leading-[16px] ">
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
		breakpoint: {max: 3000, min: 1600},
		items: 4,
	},
	smallDesktop: {
		breakpoint: {max: 1600, min: 899},
		items: 4,
	},
	tablet: {
		breakpoint: {max: 899, min: 768},
		items: 4,
	},
	mobile: {
		breakpoint: {max: 768, min: 0},
		items: 2,
	},
};

const CarouselButtonGroup = ({next, previous, goToSlide, ...rest}) => {
	const {
		carouselState: {currentSlide, totalItems, slidesToShow},
	} = rest;
	return (
		<div className="absolute w-full">
			<button
				className={`absolute top-[-12px] left-[-30px] w-[24px] h-[24px] flex justify-center items-center bg-[#FFF] rounded-[8px] disabled:cursor-not-allowed border-solid border-[#BFBFBF] ${
					currentSlide === 0 ? 'text-[#BFBFBF] cursor-not-allowed' : 'text-[#242424] hover:border-[1.5px] '
				}`}
				onClick={() => previous()}
			>
				<PrevSearchIcon />
			</button>
			<button
				className={`absolute top-[-12px] right-[-36px] w-[24px] h-[24px] flex justify-center items-center bg-[#FFF] rounded-[8px] disabled:cursor-not-allowed hover:border-[1.5px] border-solid border-[#BFBFBF] ${
					currentSlide === totalItems - slidesToShow ? 'text-[#BFBFBF] cursor-not-allowed' : 'text-[#242424] hover:border-[1.5px] '
				}`}
				onClick={() => next()}
			>
				<NextSearchIcon />
			</button>
		</div>
	);
};

const PreviousSearch = () => {
	const [getPreviousSearchFilters, {data, isLoading, isError, isSuccess, error}] = useGetPreviousSearchFiltersMutation();
	const [filterHistory, setFilterHistory] = useState([]);

	const theme = useTheme();
	const isTablet = useMediaQuery(theme.breakpoints.down('md'));
	useEffect(() => {
		getPreviousSearchFilters();
	}, []);

	useEffect(() => {
		if (isSuccess && data && data.data) {
			let filters = [];
			if (data.data.adsHistory) {
				data.data.adsHistory.map((fh) => {
					if (fh.filteredCount > 0)
						filters.push({
							...fh,
							type: 'ad',
						});
				});
			}
			if (data.data.pagesHistory) {
				data.data.pagesHistory.map((fh) => {
					if (fh.filteredCount > 0)
						filters.push({
							...fh,
							type: 'page',
						});
				});
			}
			filters.sort((a, b) => new Date(b.date) - new Date(a.date));
			setFilterHistory(filters);
		}
	}, [isSuccess, isError]);

	return (
		<Box className="w-full flex flex-col mt-[16px] gap-[8px]">
			<Box className="flex flex-row items-center gap-[3px] px-4">
				<PreviousSearchTimeIcon />

				<Box className="text-[12px] font-[500] text-[#999999] leading-[16px]"> Your previous search</Box>
			</Box>
			<Box className="flex flex-row items-center relative">
				<Carousel
					className="w-full flex flex-row pl-[4px]"
					responsive={responsive}
					arrows={false}
					customButtonGroup={isTablet ? null : <CarouselButtonGroup />}
					renderButtonGroupOutside={true}
					partialVisible={false}
					removeArrowOnDeviceType={'tablet'}
					itemClass="pr-[8px]"
					containerClass="flex flex-row items-center "
				>
					{isLoading
						? [...Array(7)].map((_, index) => <PreviousSearchCardSkeleton key={index} />)
						: filterHistory &&
						  filterHistory.map((fh, index) => (
								<PreviousSearchCard
									adCount={fh.filteredCount ?? 0}
									filterCount={fh.usedFilterCount ?? 0}
									filter={fh.filterSetting}
									timeStamp={formatDistanceToNow(new Date(fh.date))}
									type={fh.type}
									key={index}
								/>
						  ))}
				</Carousel>
			</Box>
		</Box>
	);
};

export default PreviousSearch;
