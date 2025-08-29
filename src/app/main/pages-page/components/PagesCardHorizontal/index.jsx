import {Card, styled, Box, useTheme, Tooltip, Skeleton, CardContent, Divider} from '@mui/material';
import React, {useState, useEffect} from 'react';
import {UniqueIcon, DuplicationIcon, ReachIcon, CategoryIcon, EuropeIconReach, DupIcon} from 'app/shared-components/svgs';
import PagesCardHorizontalHeader from './PagesCardHorizontalHeader';
import {PagesCardHorizontalFooter} from './PagesCardHorizontalFooter';
import {useHidePageApiMutation} from '../../api';
import {useSelector} from 'react-redux';
import {selectPagesData, setHiddenPages} from '../../store/pagesSlice';
import {useDispatch} from 'react-redux';

export default function PagesCardHorizontal({cardData, isSelected, handleClick, type}) {
	const theme = useTheme();
	const dispatch = useDispatch();
	const [hidePageApi, {isLoading: isLoadingHidePage, isSuccess: isSuccessHidePage}] = useHidePageApiMutation();
	const {cardFilter, hiddenPages} = useSelector(selectPagesData);
	const isPageHidden = hiddenPages.includes(cardData.pageId);

	const [imageWidth, setImageWidth] = useState();
	const [imageHeigth, setImageHeight] = useState();

	useEffect(() => {
		if (isSuccessHidePage) {
			const updateHiddenPages = hiddenPages.filter((item) => item !== cardData.pageId);
			dispatch(setHiddenPages(updateHiddenPages));
		}
	}, [isSuccessHidePage]);

	useEffect(() => {
		if (cardData.adImages.length == 1) {
			setImageWidth(99);
			setImageHeight(100);
		} else if (cardData.adImages.length == 2) {
			setImageWidth(49.8);
			setImageHeight(100);
		} else if (cardData.adImages.length > 2) {
			setImageWidth(49.8);
			setImageHeight(50);
		}
	}, []);

	const StyledCard = styled(Card)(({theme, isSelected = false}) => ({
		display: 'flex',
		flexDirection: 'column',
		alignItems: 'flex-start',
		minWidth: 250,
		backgroundColor: '#FFFFFF',
		borderRadius: 12,
		':hover': {
			border: '2px solid #BFBFBF',
		},
		border: isSelected ? '2px solid #50CD89' : '0.5px solid #D0D0D0',
	}));

	const StyledTooltip = styled(({className, ...props}) => <Tooltip {...props} classes={{popper: className}} />)(({theme}) => ({
		[`& .MuiTooltip-tooltip`]: {
			color: theme.palette.text.secondary,
			backgroundColor: theme.palette.text.primary_0,
			border: `solid 1px ${theme.palette.text.primary_10}`,
			boxShadow: '0px 0px 1px rgba(0, 0, 0, 0.5), 0px 4px 5px rgba(10, 19, 53, 0.08)',
			padding: 0,
			borderRadius: 8,
		},
		[`& .MuiTooltip-arrow:before`]: {
			backgroundColor: theme.palette.text.primary_0,
			borderBottom: `solid 1px ${theme.palette.text.primary_10}`,
			borderRight: `solid 1px ${theme.palette.text.primary_10}`,
		},
	}));

	const AudienceReachTooltipContent = () => (
		<Box className="p-8 gap-8 flex flex-col">
			<Box className="flex gap-4">
				<ReachIcon size="16" />
				<p className="text-12 text-[#242424] font-medium">Page audience reach</p>
			</Box>
			<Box className="p-4 gap-4 flex items-center justify-center cursor-pointer bg-[#50CD89] rounded-4">
				<p className="text-10 font-medium">Show scaling history</p>
			</Box>
		</Box>
	);

	const AudienceReachEUTooltipContent = () => (
		<Box className="p-8 gap-8 flex flex-col">
			<Box className="flex gap-4">
				<EuropeIconReach />
				<p className="text-12 text-[#242424] font-medium">Display only European Union countries data</p>
			</Box>
			<Box className="p-4 gap-4 flex items-center justify-center bg-[#F2F2F2] rounded-4">
				<p className="text-10 font-normal text-[#999999]">
					You can still use this metrics to estimate <br></br>the page's potential influence in other countries
				</p>
			</Box>
		</Box>
	);

	const UniqueAdsTooltipContent = () => (
		<Box className="p-8 gap-8 flex flex-col">
			<Box className="flex gap-4">
				<UniqueIcon size="16" />
				<p className="text-12 text-[#242424] font-medium">Unique ads</p>
			</Box>
			<Box className="p-4 gap-4 flex items-center justify-center cursor-pointer rounded-4">
				<p className="text-12 text-[#242424] font-medium">
					The number of distinct advertisements that share<br></br> the same ad copy.
				</p>
			</Box>
		</Box>
	);

	const AdsDuplicationTooltipContent = () => (
		<Box className="p-8 gap-8 flex flex-col">
			<Box className="flex gap-4">
				<DupIcon size="16" />
				<p className="text-12 text-[#242424] font-medium">Ads duplication rate</p>
			</Box>
		</Box>
	);

	const TotalActiveAdsTooltipContent = () => (
		<Box className="p-8 gap-8 flex flex-col">
			<Box className="flex gap-4">
				<DuplicationIcon size="16" />
				<p className="text-12 text-[#242424] font-medium">Total ads</p>
			</Box>
			<Box className="p-4 gap-4 flex items-center justify-center cursor-pointer rounded-4">
				<p className="text-12 text-[#242424] font-medium">
					The total number of advertisements, including all<br></br> duplicates associated with a specific page or unique ad.
				</p>
			</Box>
		</Box>
	);

	const getTooltipContent = (header) => {
		switch (header) {
			case 'Reach':
				return <AudienceReachTooltipContent />;
			case 'Unique ads':
				return <UniqueAdsTooltipContent />;
			case 'Ads dup. rate':
				return <AdsDuplicationTooltipContent />;
			default:
				return <TotalActiveAdsTooltipContent />;
		}
	};

	const BoxComponent = ({header, IconComponent, content, isBadge = false, percent}) => {
		return (
			<>
				<StyledTooltip
					title={getTooltipContent(header)}
					arrow
					placement="top"
					PopperProps={{
						modifiers: [
							{
								name: 'offset',
								options: {
									offset: [0, -5],
								},
							},
						],
					}}
				>
					<Box className="flex flex-col border-1 border-[#D0D0D0] cursor-pointer p-6 rounded-8 w-full hover:border-2">
						<Box className="flex items-start gap-4">
							{IconComponent && <IconComponent stroke={theme.palette.text.primary} size={16} />}
							<p className="text-12 text-[#242424] font-bold">{header}</p>
							{header == 'Reach' && (
								<StyledTooltip
									title={<AudienceReachEUTooltipContent />}
									arrow
									placement="top"
									PopperProps={{
										modifiers: [
											{
												name: 'offset',
												options: {
													offset: [0, -5],
												},
											},
										],
									}}
								>
									<Box>
										<EuropeIconReach />
									</Box>
								</StyledTooltip>
							)}
						</Box>
						<Box className="flex items-start gap-4">
							<p className="text-12 text-[#242424] font-medium">{content}</p>
							{isBadge && percent !== '0.00' && (
								<Box
									className={`flex items-center h-full ${header !== 'Ads dup. rate' && 'bg-[#E6FDF1]'} `}
									sx={{
										borderRadius: 4,
									}}
								>
									<p className={`${header !== 'Ads dup. rate' && 'text-[#15B725]'} text-10 font-medium`}>
										{header !== 'Ads dup. rate' ? `(${percent}%)` : '%'}
									</p>
								</Box>
							)}
						</Box>
					</Box>
				</StyledTooltip>
			</>
		);
	};

	const CategorySection = ({cardData}) => {
		const CategoryList = cardData.category == null ? [] : cardData.category;

		return (
			<Box className="flex flex-col border-1 border-[#D0D0D0] h-[8rem] cursor-pointer p-6 rounded-8">
				<Box className="flex gap-4">
					<CategoryIcon />
					<p className="text-12 text-[#242424]">Category</p>
				</Box>
				<Box className="flex items-center flex-wrap space-x-4 font-medium country-count text-12">
					{CategoryList[0] !== 'ALL' &&
						CategoryList.map((category, index) => (
							<Box className="flex justify-center" key={index}>
								<p className="text-12">
									{category?.category}
									{index == CategoryList.length - 1 ? '' : ' , '}
								</p>
							</Box>
						))}
				</Box>
			</Box>
		);
	};

	return (
		<StyledCard isSelected={isSelected}>
			{type == 'pageLibrary' && isPageHidden ? (
				<Box className="flex flex-col justify-center items-center px-32 gap-16 w-full h-[70rem]">
					<p className="text-14 font-normal text-[#3D3D3D]">Page hidden from feed</p>
					<p
						className="text-14 font-medium text-[#50CD89] cursor-pointer"
						onClick={() =>
							hidePageApi({
								pageId: cardData.pageId,
								hidePage: false,
							})
						}
					>
						Undo
					</p>
				</Box>
			) : (
				<Box className="flex flex-col w-full">
					<PagesCardHorizontalHeader cardData={cardData} />
					<Box className="flex flex-col w-full p-8 gap-4" onClick={() => handleClick()}>
						<Box className="flex gap-4 w-full">
							{cardData.audienceReach !== '0' && cardFilter.Page && (
								<BoxComponent
									header="Reach"
									IconComponent={ReachIcon}
									isBadge={true}
									content={cardData.audienceReach}
									percent={cardData.audienceReachChange7}
								/>
							)}
							{cardData.averageDuplicates !== 0 && cardFilter.Ads && (
								<BoxComponent header="Ads dup. rate" IconComponent={DupIcon} isBadge={true} content={cardData.averageDuplicates} />
							)}
						</Box>
						<Box className="flex gap-4 w-full">
							{cardData.adsAmount !== 0 && cardFilter.Unique && (
								<BoxComponent
									header="Unique ads"
									IconComponent={UniqueIcon}
									content={cardData.adsAmount}
									percent={cardData.uniqueAdsChange7}
									isBadge={true}
								/>
							)}
							{cardData.adsTotalDuplicates !== 0 && cardFilter.Total && (
								<BoxComponent
									header="Total Ads"
									IconComponent={DuplicationIcon}
									content={cardData.adsTotalDuplicates}
									isBadge={true}
									percent={cardData.totalAdsChange7}
								/>
							)}
						</Box>
						{cardFilter.Media && (
							<Box className="flex flex-wrap w-full h-[40rem] cursor-pointer gap-1">
								{cardData.adImages.map((item, index) => (
									<Box
										key={index}
										style={{
											backgroundImage: `url(${import.meta.env.REACT_APP_CDN_URL}/${item.url})`,
											backgroundSize: 'cover',
											width: `${imageWidth}%`,
											height: `${imageHeigth}%`,
											border: '0.5px solid #FFFFFF',
										}}
									/>
								))}
							</Box>
						)}
						{Boolean(cardData) && cardFilter.Category && <CategorySection cardData={cardData} />}
					</Box>
					<PagesCardHorizontalFooter cardData={cardData} />
				</Box>
			)}
		</StyledCard>
	);
}

const StyledCard = styled(Card)(({theme, full_view, isSelected = false}) => ({
	borderRadius: '8px',
	border: isSelected ? '2px solid #58CF8E' : `1px solid ${theme.palette.text.primary_5}`,
	boxShadow: 'none',
	width: '100%',
	margin: 'auto',
	position: 'relative',
	overflow: 'visible',
	[theme.breakpoints.up('sm')]: {
		textAlign: 'center',
		width: '100%%',
		margin: 'auto',
	},

	// Media query for screens that are at least 'md' (medium) size
	[theme.breakpoints.up('md')]: {
		width: '100%',
	},

	// Media query for screens that are at least 'lg' (large) size
	[theme.breakpoints.up('lg')]: {
		width: '100%',
	},
	[theme.breakpoints.up('xl')]: {
		width: '100%',
	},

	// hover
	'&.clickable': {
		cursor: 'pointer',
	},
	'&.clickable:hover': {
		border: '1.5px solid #BFBFBF',
		boxShadow: '0px 4px 6px 0px rgba(10, 19, 53, 0.12)',
		// clickable icon
		'& .click-icon-bar:after': {
			content:
				"url('data:image/svg+xml,%3Csvg%20%20%20%20%20%20%20width%3D%228%22%20%20%20%20%20%20%20height%3D%228%22%20%20%20%20%20%20%20viewBox%3D%220%200%208%209%22%20%20%20%20%20%20%20fill%3D%22none%22%20%20%20%20%20%20%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20%20%20%20%3E%3Cpath%20%20%20%20%20%20%20%20%20d%3D%22M2.5%200.5V0.5C1.39543%200.5%200.5%201.39543%200.5%202.5V2.5M2.5%207.5V7.5C1.39543%207.5%200.5%206.60457%200.5%205.5V5.5M5.5%200.5V0.5C6.60457%200.5%207.5%201.39543%207.5%202.5V2.5M5.5%207.5V7.5C6.60457%207.5%207.5%206.60457%207.5%205.5V5.5%22%20%20%20%20%20%20%20%20%20stroke%3D%22%233E3E66%22%20%20%20%20%20%20%20%20%20strokeLinecap%3D%22round%22%20%20%20%20%20%20%20%20strokeLinejoin%3D%22round%22%20%20%20%20%20%20%2F%3E%3C%2Fsvg%3E')",
			position: 'absolute',
			right: -10,
			top: -10,
			display: 'flex',
			width: 20,
			height: 20,
			borderRadius: '50%',
			background: 'white', //theme.palette.background.default,
			alignItems: 'center',
			justifyContent: 'center',
			border: '1px solid ' + theme.palette.text.primary_10,
		},
	},
}));

export const PageCardSkelton = () => {
	return (
		<StyledCard>
			<Box className="flex p-8 gap-6 space-x-4">
				<Skeleton variant="rounded" className="h-48 w-full" />
			</Box>
			<Skeleton variant="rectangular" className="h-1" />
			<Box>
				<Box className="flex px-8 mt-4 space-x-4">
					<Skeleton variant="rounded" className="h-44 w-full md:w-1/2" />
					<Skeleton variant="rounded" className="h-44 w-full md:w-1/2" />
				</Box>
				<Box className="flex px-8 mt-4 space-x-4">
					<Skeleton variant="rounded" className="h-44 w-full md:w-1/2" />
					<Skeleton variant="rounded" className="h-44 w-full md:w-1/2" />
				</Box>
			</Box>
			<Skeleton variant="rectangular" className="h-1 my-2" />
			<Box>
				<Box className="flex px-8 mt-4 space-x-4">
					<Skeleton variant="rounded" className="h-160 w-full md:w-1/2" />
					<Skeleton variant="rounded" className="h-160 w-full md:w-1/2" />
				</Box>
				<Box className="flex px-8 mt-4 space-x-4">
					<Skeleton variant="rounded" className="h-160 w-full md:w-1/2" />
					<Skeleton variant="rounded" className="h-160 w-full md:w-1/2" />
				</Box>
			</Box>
			<Skeleton variant="rectangular" className="h-1 my-4" />
			<Box className="flex px-8 space-x-4">
				<Skeleton variant="rounded" className="h-48 w-full" />
			</Box>
			<Skeleton variant="rectangular" className="h-1 my-4" />
			<Box className="flex px-8 mt-4 mb-4 space-x-4">
				<Skeleton variant="rounded" className="h-32 min-w-32" />
				<Skeleton variant="rounded" className="h-32 w-full" />
				<Skeleton variant="rounded" className="h-32 min-w-32" />
			</Box>
		</StyledCard>
	);
};
