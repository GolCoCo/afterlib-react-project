import React, {useEffect, useState} from 'react';
import {Box, Skeleton, useMediaQuery} from '@mui/material';
import {
	FilterAdIcon,
	PageIcon,
	PopularCategoriesIcon,
	PreviousSearchIcon,
	NextSearchIcon,
	PrevSearchIcon,
} from 'app/shared-components/svgs';
import {ImageWithSkeleton, SearchResultActionButton} from './Common';
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import {useGetPopularCategoriesQuery} from '../api';
import {makeKiroText} from 'app/utils/index';
import {useDispatch} from 'react-redux';
import {adsFilterInitialState, applyFilterPreset, applySearchPage} from '../../ads/store/filterSlice';
import {useTheme} from '@mui/styles';

const CategorySkeleton = () => {
	return (
		<Box className="flex flex-col w-full bg-white rounded-[8px] p-0 border-[1px] border-[#D0D0D0] border-solid" style={{userSelect: 'none'}}>
			<Box className="font-[700] text-[14px] leading-[16px] text-[#242424] p-[8px] min-h-[48px]">
				<Skeleton variant="text" sx={{fontSize: '14px'}} className="w-[50px]" />
			</Box>
			<Box className="flex flex-wrap">
				<ImageWithSkeleton width={'50%'} onlySkeleton={true} className="w-1/2 border-1 border-t-2 border-l-0 border-[#FFFFFF]" />
				<ImageWithSkeleton width={'50%'} onlySkeleton={true} className="w-1/2 border-1 border-t-2 border-l-0 border-[#FFFFFF]" />
			</Box>
			<Box className="flex flex-col gap-[8px] p-[8px]">
				<Skeleton variant="rounded" className="w-full" height={20} />
				<Skeleton variant="rounded" className="w-full" height={20} />
			</Box>
		</Box>
	);
};

const categories = {
	pets_animals: 'Pet animals',
	fashion_clothing: 'Fashion clothing',
	electronics_gadgets: 'Electronics gadgets',
	other: 'Other',
	home_furniture: 'Home furniture',
	beauty_personal_care: 'Beauty personal care',
	baby_kids_children_toys: 'Baby kids children toys',
	food_beverages: 'Food beverages',
	health_sport_fitness: 'Health sport fitness',
	print_on_demand: 'Print on demand',
	jewelry_watches_glasses: 'Jewelry watches glasses',
	automotive_tools: 'Automotive tools',
	outdoor_hunting_camping_fishing: 'Outdoor hunting camping fishing',
	garden: 'Garden',
	kitchen: 'Kitchen',
	books_media: 'Books media',
	music: 'Music',
	travel_leisure: 'Travel leisure',
	handmade_crafts: 'Handmade crafts',
};

const Category = ({data}) => {
	const dispatch = useDispatch();
	const handleSearch = () => {
		let filter = {
			page: 1,
			infiniteScroll: true,
			hiddenAdsOnly: false,
			favoritesOnly: false,
			category_values: [data.category],
			advancedCategories: {
				categories: [[data.category, 'include']],
				filterScope: 'any_added',
			},
		};
		const altKeyPairs = {
			dateRangeFilter: 'dateRange',
			sortByFilter: 'sortBy',
			sortDirectionFilter: 'sortDirection',
		};
		Object.keys(altKeyPairs).map((key) => {
			if (filter.hasOwnProperty(key)) {
				filter[altKeyPairs[key]] = filter[key];
				delete filter[key];
			}
		});
		dispatch(applyFilterPreset({...adsFilterInitialState, ...filter}));
		localStorage.setItem('afterlib_filter_ads', JSON.stringify({...adsFilterInitialState, ...filter}));
		window.open(`${window.location.origin}/ads`, '_blank');
	};
	return (
		<Box className="flex flex-col w-full bg-white rounded-[8px] p-0 border-[1px] border-[#D0D0D0] border-solid" style={{userSelect: 'none'}}>
			<Box className="font-[700] text-[14px] leading-[16px] text-[#242424] p-[8px] min-h-[48px] content-start">
				{categories[data.category] ?? data.category}
			</Box>
			<Box className="flex flex-wrap border-y-[1px] border-[#eceff5]">
				<ImageWithSkeleton
					src={`https://cdn.afterlib.com/${data.urls[0]}`}
					className="w-1/2 border-1 border-y-0 border-l-0 border-[#FFFFFF]"
					width={'50%'}
				></ImageWithSkeleton>
				<ImageWithSkeleton
					src={`https://cdn.afterlib.com/${data.urls[1]}`}
					className="w-1/2 border-1 border-y-0 border-r-0  border-[#FFFFFF]"
					width={'50%'}
				></ImageWithSkeleton>
			</Box>
			<Box className="flex flex-col gap-[8px] p-[8px] font-[500] text-[10px] leading-[14px] text-[#242424]">
				<SearchResultActionButton className="w-full flex flex-row items-center justify-center overflow-hidden" onClick={handleSearch}>
					<svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
						<path
							d="M4.7998 8.40039H3.7998C2.69524 8.40039 1.7998 7.50496 1.7998 6.40039V4.40039C1.7998 3.29582 2.69524 2.40039 3.7998 2.40039H5.7998C6.90437 2.40039 7.7998 3.29582 7.7998 4.40039V5.40039M6.7998 11.4004H8.7998C9.90437 11.4004 10.7998 10.505 10.7998 9.40039V7.40039C10.7998 6.29582 9.90437 5.40039 8.7998 5.40039H6.7998C5.69524 5.40039 4.7998 6.29582 4.7998 7.40039V9.40039C4.7998 10.505 5.69524 11.4004 6.7998 11.4004Z"
							stroke="currentColor"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
					</svg>
					<span>{makeKiroText(data.adsCount)} ads</span>
					<svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
						<path
							d="M6.99435 7.59493L9.7998 10.4004M5.0498 8.40039C6.56859 8.40039 7.7998 7.16917 7.7998 5.65039C7.7998 4.13161 6.56859 2.90039 5.0498 2.90039C3.53102 2.90039 2.2998 4.13161 2.2998 5.65039C2.2998 7.16917 3.53102 8.40039 5.0498 8.40039Z"
							stroke="#242424"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
					</svg>
				</SearchResultActionButton>
				<SearchResultActionButton className="w-full flex flex-row overflow-hidden" onClick={handleSearch}>
					<svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
						<path
							d="M2.2998 5.40039L10.2998 5.40039M6.29981 10.9004V5.40039M10.2998 9.90039V3.90039C10.2998 3.34811 9.85209 2.90039 9.2998 2.90039L3.2998 2.90039C2.74752 2.90039 2.2998 3.34811 2.2998 3.90039L2.2998 9.90039C2.2998 10.4527 2.74752 10.9004 3.29981 10.9004H9.29981C9.85209 10.9004 10.2998 10.4527 10.2998 9.90039Z"
							stroke="#242424"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
					</svg>

					<span>{makeKiroText(data.pageCounts)} pages</span>
					<svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
						<path
							d="M6.99435 7.59493L9.7998 10.4004M5.0498 8.40039C6.56859 8.40039 7.7998 7.16917 7.7998 5.65039C7.7998 4.13161 6.56859 2.90039 5.0498 2.90039C3.53102 2.90039 2.2998 4.13161 2.2998 5.65039C2.2998 7.16917 3.53102 8.40039 5.0498 8.40039Z"
							stroke="#242424"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
					</svg>
				</SearchResultActionButton>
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
				className={`absolute top-[100px] left-[-30px] w-[24px] h-[24px] flex justify-center items-center bg-[#FFF] rounded-[8px] disabled:cursor-not-allowed border-solid border-[#BFBFBF] ${
					currentSlide === 0 ? 'text-[#BFBFBF] cursor-not-allowed' : 'text-[#242424] hover:border-[1.5px] '
				}`}
				onClick={() => previous()}
			>
				<PrevSearchIcon />
			</button>
			<button
				className={`absolute top-[100px] right-[-36px] w-[24px] h-[24px] flex justify-center items-center bg-[#FFF] rounded-[8px] disabled:cursor-not-allowed hover:border-[1.5px] border-solid border-[#BFBFBF] ${
					currentSlide === totalItems - slidesToShow ? 'text-[#BFBFBF] cursor-not-allowed' : 'text-[#242424] hover:border-[1.5px] '
				}`}
				onClick={() => next()}
			>
				<NextSearchIcon />
			</button>
		</div>
	);
};

const PopularCategories = () => {
	const {data, isLoading, isError, isSuccess, error} = useGetPopularCategoriesQuery();
	const [categoriesData, setCategoriesData] = useState([]);

	const theme = useTheme();
	const isTablet = useMediaQuery(theme.breakpoints.down('md'));
	useEffect(() => {
		if (isSuccess && data.result) {
			setCategoriesData(data.result);
		}
	}, [isSuccess, isError]);
	return (
		<Box className="mt-[25px] ">
			{/* Component Heading */}
			<Box className="px-4">
				<Box className="flex flex-row items-center">
					<Box className="px-[3px] py-[4.5px]">
						<PopularCategoriesIcon />
					</Box>
					<Box className="font-[700] text-[18px] text-[#242424] leading-[24px]">Popular categories</Box>
				</Box>
				<Box className="font-[400] text-[14px] leading-[20px] text-[#999]">AfterLib recommended filter presets</Box>
			</Box>
			{/* Recommendation Ad Collection Cards */}
			<Box className="flex flex-col w-full mt-[16px] relative">
				<Carousel
					className="w-full flex flex-row pl-4"
					responsive={responsive}
					arrows={false}
					customButtonGroup={isTablet ? null : <CarouselButtonGroup />}
					renderButtonGroupOutside={true}
					partialVisible={false}
					itemClass="pr-[8px] pl-[1px] py-[1px]"
				>
					{isLoading
						? [...Array(7)].map((_, index) => <CategorySkeleton key={index} />)
						: categoriesData && categoriesData.map((data, index) => <Category data={data} key={index} />)}
				</Carousel>
			</Box>
		</Box>
	);
};

export default PopularCategories;
