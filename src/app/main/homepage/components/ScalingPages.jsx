import React, {useEffect, useState} from 'react';
import {Box, Skeleton} from '@mui/material';
import {
	AudienceReachFilterIcon,
	ContinueSmallIcon,
	DuplicateFilterIcon1,
	DuplicationFilterIcon,
	PageIcon,
	PreviousSearchIcon,
	ScalingPageFacebookIcon,
	ScalingPageInstagramIcon,
	ScalingPageTimeIcon,
	ScalingPagesIcon,
	UniqueAdsIcon,
} from 'app/shared-components/svgs';
import {ImageWithSkeleton, SearchFilterCard, SearchResultActionButton} from './Common';
import {useGetScalingPagesQuery} from '../api';
import {formatDistanceToNow} from 'date-fns';
import {formatNumber, makeKiroText} from 'app/utils/index';
import {useDispatch} from 'react-redux';
import {adsFilterInitialState, applySearchPage} from '../../ads/store/filterSlice';

const SkeletonPageCard = () => {
	return (
		<Box
			className="w-full flex flex-col p-[0px] bg-[#FFF] rounded-[8px] border-[1px] border-[#eceff5] border-solid"
			style={{
				flexBasis: 'calc(33% - 4px)',
				userSelect: 'none',
			}}
		>
			{/* Title */}
			<Box className="flex flex-row items-center p-[8px] gap-[8px] border-b-[0.5px] border-solid border-[#DCDCE5]">
				<Skeleton variant="circular" width={34} height={34} />
				<Box>
					<Skeleton variant="text" sx={{fontSize: '14px'}} className="w-[100px]" />
					<Skeleton variant="text" sx={{fontSize: '10px'}} className="w-[100px]" />
				</Box>
			</Box>
			{/* Filter */}
			<Box className="flex flex-wrap p-[8px] gap-[8px]">
				<Skeleton variant="text" sx={{fontSize: '14px'}} className="w-1/2" style={{flexBasis: 'calc(50% - 4px)'}} />
				<Skeleton variant="text" sx={{fontSize: '14px'}} className="w-1/2" style={{flexBasis: 'calc(50% - 4px)'}} />
				<Skeleton variant="text" sx={{fontSize: '14px'}} className="w-1/2" style={{flexBasis: 'calc(50% - 4px)'}} />
				<Skeleton variant="text" sx={{fontSize: '14px'}} className="w-1/2" style={{flexBasis: 'calc(50% - 4px)'}} />
			</Box>
			{/* Media */}
			<Box className="flex flex-wrap p-0 border-1 border-x-0 border-[#ECEFF5] border-solid">
				<ImageWithSkeleton width={'50%'} onlySkeleton={true} className="w-1/2 border-r-1 border-[#FFFFFF]" />
				<ImageWithSkeleton width={'50%'} onlySkeleton={true} className="w-1/2 border-l-1 border-[#FFFFFF]" />
			</Box>
			{/* Actions */}
			<Box className="flex flex-col justify-center p-[8px] gap-[4px]">
				<Skeleton variant="rounded" className="w-full" height={20} />
				<Skeleton variant="rounded" className="w-full" height={20} />
			</Box>
		</Box>
	);
};

const PageCard = ({pageData}) => {
	const dispatch = useDispatch();
	const handleSearch = () => {
		dispatch(applySearchPage(pageData.pageId));
		localStorage.setItem(
			'afterlib_filter_ads',
			JSON.stringify({
				...adsFilterInitialState,
				searchText: pageData.pageId,
				page: 1,
				isAdvancedSearch: false,
				search_groups: [],
				search_scope: 'none',
			}),
		);
		window.open(`${window.location.origin}/ads`, '_blank');
	};
	return (
		<Box className="w-full flex flex-col p-[0px] bg-[#FFF] rounded-[8px] border-[1px] border-[#D0D0D0] border-solid select-none">
			{/* <Box className="w-full flex flex-col p-[0px] bg-[#FFF] rounded-[8px] border-[1px] border-[#D0D0D0] border-solid [flex-basis:calc(100%-4px)] sm:[flex-basis:calc(50%-4px)] md:[flex-basis:calc(33%-4px)] select-none"> */}
			{/* Title */}
			<Box className="flex flex-row items-start p-[8px] gap-[8px] border-b-[0.5px] border-solid border-[#DCDCE5]">
				<ImageWithSkeleton
					width={'24px'}
					height={'24px'}
					src={`https://cdn.afterlib.com/${pageData.media[0].url}`}
					className="border-1 border-[#D0D0D0] border-solid rounded-[8px]"
				/>
				<Box>
					<div className="text-[14px] font-[700] leading-[16px] text-[#242424]">{pageData.pageName}</div>
					<Box className="flex flex-wrap text-[#999999] text-[10px] font-[500] leading-[14px] gap-[8px]">
						{!!pageData.botStartedAt && (
							<Box className="flex flex-row gap-2">
								<ScalingPageTimeIcon /> <span>{formatDistanceToNow(new Date(pageData.botStartedAt))}</span>
							</Box>
						)}
						{!!pageData.pageLikes && (
							<Box className="flex flex-row gap-2">
								<ScalingPageFacebookIcon />
								<div>{formatNumber(pageData.pageLikes)}</div>
							</Box>
						)}
						{!!pageData.pageIgFollowers && (
							<Box className="flex flex-row gap-2">
								<ScalingPageInstagramIcon />
								<div>{formatNumber(pageData.pageIgFollowers)}</div>
							</Box>
						)}
					</Box>
				</Box>
			</Box>
			{/* Filter */}
			<Box className="flex flex-wrap p-[8px] gap-[8px] text-[#999999] leading-[16px] text-[12px] font-[500]">
				<SearchFilterCard
					icon={<DuplicateFilterIcon1 />}
					text={makeKiroText(pageData.adsTotalDuplicates)}
					extra={pageData.totalAdsChange7}
					fitContent={false}
					fullView
					className="w-full"
				/>
				{/* <SearchFilterCard
					icon={<AudienceReachFilterIcon />}
					text={makeKiroText(pageData.audienceReach)}
					extra={pageData.audienceReachChange7}
					fitContent={false}
					className="w-1/2"
					style={{flexBasis: 'calc(50% - 4px)'}}
				/> */}
				<SearchFilterCard
					icon={<UniqueAdsIcon fill={'#242424'} stroke={'#242424'} />}
					text={makeKiroText(pageData.adsAmount)}
					extra={pageData.uniqueAdsChange7}
					fitContent={false}
					className="w-1/2"
					style={{flexBasis: 'calc(50% - 4px)'}}
				/>
				<SearchFilterCard
					icon={<DuplicateFilterIcon1 />}
					text={makeKiroText(pageData.averageDuplicates)}
					// extra={'+30%'}
					fitContent={false}
					className="w-1/2"
					style={{flexBasis: 'calc(50% - 4px)'}}
				/>
			</Box>
			{/* Media */}
			<Box className="flex flex-wrap p-0 border-y-[1px] border-[#ECEFF5] border-solid">
				<ImageWithSkeleton
					width={'50%'}
					src={`https://cdn.afterlib.com/${pageData.adImages[0] ? pageData.adImages[0].url : ''}`}
					className="w-1/2 border-r-1 border-[#FFFFFF]"
				/>
				<ImageWithSkeleton
					width={'50%'}
					src={`https://cdn.afterlib.com/${pageData.adImages[1] ? pageData.adImages[1].url : ''}`}
					className="w-1/2 border-[#FFFFFF]"
				/>
			</Box>
			{/* Actions */}
			{/* <Box className="flex flex-col justify-center items-center align-middle p-[8px] gap-[4px] h-full"> */}
			<Box className="flex flex-col justify-center items-center align-middle p-[8px] gap-[4px] h-full text-[#242424] font-[500] text-[12px] leading-[16px]">
				<SearchResultActionButton className="w-full" onClick={handleSearch}>
					<span>See page’s all stats & ads</span>
					<span>
						<svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
							<path
								d="M7.99988 4.40039V12.4004M11.9999 8.40039H3.99988"
								stroke="#242424"
								strokeWidth="1.5"
								strokeLinecap="round"
								strokeLinejoin="round"
							/>
						</svg>
					</span>
				</SearchResultActionButton>
				<SearchResultActionButton className="w-full">
					Find similar pages
					<PreviousSearchIcon />
				</SearchResultActionButton>
			</Box>
		</Box>
	);
};

const ScalingPages = () => {
	const [pagesData, setPagesData] = useState([]);
	const {data, isLoading, isError, isSuccess, error} = useGetScalingPagesQuery();

	useEffect(() => {
		if (isSuccess && data && data.result && data.result.items) {
			setPagesData(data.result.items);
		}
	}, [isSuccess, isError]);
	return (
		<Box className="mt-[25px] mb-[50px] px-4">
			{/* Component Heading */}
			<Box className="mb-[12px] text-[#242424]">
				<Box className="flex flex-row items-center">
					<Box className="px-[3px] py-[4.5px]">
						<ScalingPagesIcon />
					</Box>
					<Box className="font-[700] text-[18px] leading-[24px]">Scaling Pages</Box>
				</Box>
				<Box className="font-[400] text-[14px] leading-[20px] text-[#999]">
					Discover and analyze the rise of product trends using our database
				</Box>
			</Box>
			{/* <Box className="flex flex-wrap gap-[8px] p-0 mt-[20px] sm:justify-center"> */}
			<Box className="grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-8">
				{isLoading ? (
					<>
						<SkeletonPageCard />
						<SkeletonPageCard />
						<SkeletonPageCard />
						<SkeletonPageCard />
						<SkeletonPageCard />
						<SkeletonPageCard />
					</>
				) : (
					pagesData &&
					pagesData.map((pd, index) => (
						<>
							<PageCard pageData={pd} key={index} />
						</>
					))
				)}
			</Box>
		</Box>
	);
};

export default ScalingPages;
