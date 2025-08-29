import React, {useState, useEffect, useRef, useLayoutEffect} from 'react';
import {useDispatch} from 'react-redux';
import {Link} from 'react-router-dom';
import {styled} from '@mui/material/styles';
import AdCard from '../ads/components/AdCard';
import { Box, Grid, Typography, useTheme, Divider } from '@mui/material';
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import {AdSkelton} from '../ads/components/AdCard';
import {
	makeKiroText,
	isDarkMode,
	generateSharableAdLink,
} from 'app/utils/index';
import {
	AudienceReachIconSmall,	
	UniqueAdsIconClear,
	DuplicationIcon,
	FacebookIconAds,
	InstagramIcon,
	AverageIcon,
	PlusIcon,
	EuropeIconReach,
	DownloadIcon,
	OuterSiteLinkIcon,
	HiddenIcon,
	RefreshIcon,
} from 'app/shared-components/svgs';
import {startOfDay, subDays, endOfDay} from 'date-fns';
import MediaBox from '../ads/components/AdCard/MediaBox';
import moment from 'moment';
import {
	ActiveAdsMovePercent,
	AudienceAge,
	AudienceGender,
	AudienceReachMovePercent,
	TrendFactorCount,
	PerformanceAdsCount,
	ChartDetail,
} from './CardComponents';
import { useHideAdsApiMutation } from '../ads/api';
import {
	toggleHideAds,
} from '../ads/store/adsSlice';
import { changeIsOpenSuccessToast } from '../meta-page/store/metaPageSlice';
import { TechnologySection} from './components/TechnologySection';
import { CountrySection } from './components/CountrySection';
import { FullViewOption } from './components/FullViewOption';

var cardCount = 1;

const OptimizedCarousel = ({allCardData, showControlButton, responsive, carouselItemCount}) => {
	const isCarousel = allCardData.length > carouselItemCount;
	const carouselRef = useRef();
	const [moreCardData, setMoreCardData] = useState(allCardData.filter((item, index) => index < carouselItemCount * 3));

	const handlePrevClick = () => {
		carouselRef.current.previous();
		if (cardCount > 0) cardCount--;
		//setCardCount((prev) => prev - 1);
	};

	const handleNextClick = () => {
		carouselRef.current.next();
		if (cardCount + carouselItemCount < allCardData.length) cardCount++;
		//   setCardCount((prev) => prev + 1);
		if (moreCardData.length < allCardData.length && moreCardData.length <= cardCount + 3 * carouselItemCount) {
			setMoreCardData((prevData) => {
				return [
					...prevData,
					...allCardData.filter((item, index) => index >= prevData.length && index < prevData.length + 3 * carouselItemCount),
				];
			});

			//   moreCardData.push(allCardData[moreCardData.length]);
		}
	};

	return (
		<Grid container alignItems="center" justifyContent="center">
			<Grid item xs={12}>
				{isCarousel == true ? (
					<Carousel responsive={responsive} draggable={false} autoPlay={false} arrows={showControlButton} ref={carouselRef}>
						{moreCardData.map((cardItem, index) => (
							<div key={`${Math.random()}`} className="mx-8">
								<AdCard cardData={cardItem} index={index} fullView={false} offset={[0, 0]} isSharableAd={true} showAd={true} />
							</div>
						))}
					</Carousel>
				) : (
					<Grid container spacing={2} alignItems="center" justifyContent="center">
						{moreCardData.map((cardItem, index) => (
							<Grid item sm={12} lg={3} className="w-full pl-0" key={`${Math.random()}`}>
								<AdCard cardData={cardItem} index={index} fullView={false} offset={[0, 0]} isSharableAd={true} showAd={true} />
							</Grid>
						))}
					</Grid>
				)}
			</Grid>
		</Grid>
	);
};

export default function FullViewContent({ cardData, allCardData, affiliateLink }) {
	const theme = useTheme();
	const dispatch = useDispatch();
	const [carouselItemCount, setCarouselItemCount] = useState(1);
	const [showControlButton, setShowControlButton] = useState(false);
	const [sharableLink, setSharableLink] = useState('');
	const [hideAdFlag, setHideAdFlag] = useState({facebook: false, fullviewPage: false});
	const cardSizeRef = useRef(null);
	const responsive = {
		superLargeDesktop: {
			// the naming can be any, depends on you.
			breakpoint: {max: 4000, min: 3000},
			items: carouselItemCount,
		},
		desktop: {
			breakpoint: {max: 3000, min: 1024},
			items: carouselItemCount,
		},
		tablet: {
			breakpoint: {max: 1024, min: 500},
			items: carouselItemCount,
		},
		mobile: {
			breakpoint: {max: 500, min: 0},
			items: carouselItemCount,
		},
	};
	const isValidAdSpend = cardData?.adSpendMin && cardData?.adSpendMax && cardData?.adSpendMin > 0 && cardData?.adSpendMax > 0;
	const isValidRevenue = false;
	const [hideAdsApi, {isLoading: isLoadingHideAds, isSuccess: isSuccessHideAds}] = useHideAdsApiMutation();

	let pageImage = cardData?.media?.find((img) => img.type === 'PA_PP');
	if (!pageImage || !Boolean(pageImage.url)) {
		pageImage = {
			url: '/assets/afterlib/images/ads_images/page-default.png',
		};
	} else {
		pageImage = {
			url: `${import.meta.env.REACT_APP_CDN_URL}/${pageImage.url}`,
		};
	}

	const MoreTitle = styled('p')(() => ({
		fontFamily: 'Roboto',
		lineHeight: '24px',
		color: '#242424',
	}));

	const StyledPageDetailBox = React.useMemo(
		() =>
			styled(Box)(({theme}) => ({
				border: `1px solid ${theme.palette.text.primary_0}`,
				borderRadius: 4,
				padding: '0 2px',
				width: 'fit-content',
				'&.highlight': {
					border: '1px solid ' + theme.palette.text.primary_10,
					borderRadius: 4,
					background: theme.palette.text.primary_5,
					boxShadow: '0px 4px 6px 0px rgba(10, 19, 53, 0.12)',
					'& p': {
						color: theme.palette.text.primary,
					},
					'& svg path': {
						stroke: theme.palette.text.primary,
					},
				},
			})),
		[],
	);

	const MediaBoxWrapper = ({cardData, currentCard}) => {
		const [currentCardModal, setCurrentCardModal] = useState(currentCard);
	
		useEffect(() => {
			setCurrentCardModal(currentCard);
		}, [currentCard]);
	
		return <MediaBox media={cardData.media} cardData={cardData} currentCard={currentCardModal} setCurrentCard={setCurrentCardModal} />;
	};

	const DetailData = ({cardData, currentCard}) => {
		const StyledDetailBox = styled(Box)(({theme}) => ({
			minWidth: 0,
		}));
	
		let body = cardData.body,
			caption = cardData.displayUrl.toUpperCase(),
			title = cardData.headline,
			link_description = cardData.linkDescription,
			ctaType = cardData.CTAType;
		if (cardData.displayFormat.toLowerCase() === 'dco' || cardData.displayFormat.toLowerCase() === 'carousel') {
			const currentCardData = cardData.cards.find((val) => val.cardNr === currentCard);
			if (currentCardData) {
				body = currentCardData.body;
				title = currentCardData.title;
				link_description = currentCardData.linkDescription;
				ctaType = currentCardData.CTAType;
			}
		}
		if (ctaType && ctaType !== '' && ctaType.length > 0) {
			ctaType = ctaType.split('_').join(' ');
			ctaType = ctaType.substr(0, 1).toUpperCase() + ctaType.substr(1).toLowerCase();
		} else {
			ctaType = '';
		}
	
		const StyledBox = styled(Box)(({theme}) => ({
			'& .detail-text a': {
				color: theme.palette.text.primary + '!important',
			},
		}));
		
		const StyledLink = styled(Link)(({theme}) => ({
			color: theme.palette.background.bg_color,
			height: '24px',
			'&:hover': {
				textDecoration: 'none',
			},
		}));
	
		return (
			<StyledBox className='mt-10'>
				<Typography variant="body2" className="text-12 font-500" color={isDarkMode() ? 'text.primary_30' : 'background.bg_color'}>
					Created {moment(cardData.date).format('MMM DD, YYYY')} • Seen {moment(cardData.lastUpdatedAt).format('MMM DD, YYYY')}
				</Typography>
				<Typography className="text-14 font-400 detail-text" color={isDarkMode() ? 'text.primary_30' : 'background.bg_color'} dangerouslySetInnerHTML={{__html: body}} />
				<Divider className='mt-8' />
				<StyledDetailBox className="flex mt-16">
					<Box className="flex-1">
						<Typography color="background.bg_color" className="text-8 font-400" style={{lineHeight: '10px'}}>
							{caption}
						</Typography>
						<Typography color="#3D3D3D" className="my-2 text-10 font-500" style={{lineHeight: '14px'}}>
							{title}
						</Typography>
						<Typography color="#999999" className="text-10 font-500" style={{lineHeight: '14px'}}>
							{link_description}
						</Typography>
					</Box>
					{ctaType && (
						<StyledLink className="p-4 ml-16 font-medium text-10 rounded-4 border" target="_blank" href={cardData.offerLink}>
							{ctaType.split('_').join(' ')}
						</StyledLink>
					)}
				</StyledDetailBox>
			</StyledBox>
		);
	};

	const StyledBox = styled(Box)(({theme}) => ({
		'&:hover': {
			backgroundColor: '#FFFFFF',
			border: '1.5px solid #BFBFBF',
			borderRadius: '8px',
			...(!hideAdFlag.fullviewPage && { 
				'& p': {
					color: `${theme.palette.background.bg_color} !important`,
				},
			}),
			'& svg': {
				color: `${theme.palette.background.bg_color} !important`,
			},
			'& path': {
			  stroke: `${theme.palette.background.bg_color} !important`,
			},
		},
	}));

	const showFacebookPage = () => {
		setHideAdFlag({facebook: true, fullviewPage: false});
		window.open('https://www.facebook.com', '_blank');
	};

	const hideOrShowFullviewPage = () => {
		if (!hideAdFlag.fullviewPage) {
			setHideAdFlag({facebook: false, fullviewPage: true});
		} else {
			hideAdsApi({
				adId: cardData.id,
				hideAd: true,
			});
		}
	};

	useLayoutEffect(() => {
		function updateSize() {
			const windowWidth = window.innerWidth;
			if (windowWidth < 4000 && windowWidth > 3000) {
				setShowControlButton(false);
				setCarouselItemCount(5);
			}
			if (windowWidth <= 3000 && windowWidth > 1024) {
				setShowControlButton(false);
				setCarouselItemCount(4);
			}
			if (windowWidth <= 1024 && windowWidth > 500) {
				setShowControlButton(true);
				setCarouselItemCount(2);
			}
			if (windowWidth <= 500 && windowWidth > 0) {
				setShowControlButton(true);
				setCarouselItemCount(1);
			}
		}
		window.addEventListener('resize', updateSize);
		updateSize();
		return () => window.removeEventListener('resize', updateSize);
	}, []);

    useEffect(() => {
		if (affiliateLink) {
			setSharableLink(generateSharableAdLink(cardData, affiliateLink));
		}
	}, [cardData]);

	useEffect(() => {
		if (isSuccessHideAds) {
			dispatch(toggleHideAds(cardData.id));
			dispatch(changeIsOpenSuccessToast(true));
		}
	}, [isSuccessHideAds]);

	cardCount = 1;
	return (
		<>
            <Box className="w-4/6 mx-auto">
                {cardData ? (
                    <>
                        <Grid container spacing={4} justifyContent="center">
                            <Grid item xs={12} sm={7} className="w-full pl-0" key={`${Math.random()}`}>
                                <div ref={cardSizeRef}>
                                    <Box className="flex items-center flex-1 space-x-12 border rounded-12 px-12 py-8" sx={{ background: theme.palette.background.paper}}>
                                        <Box className="w-40 h-40 overflow-hidden rounded-4">
                                            <img
                                                src={pageImage.url}
                                                alt="ad-card"
                                                onError={(e, val) => {
                                                    e.target.src = '/assets/afterlib/images/meta-images/page-default.png';
                                                }}
                                            />
                                        </Box>
                                        <Box className="flex-1 cursor-pointer" style={{width: 'calc(100% - 62px)'}}>
                                            <Typography
                                                variant="subtitle1"
                                                color="text.secondary"
                                                className={`text-14 font-bold text-left`}
                                                aria-haspopup="true"
                                                style={{
                                                    display: 'flex',
                                                    whiteSpace: 'nowrap',
                                                    overflow: 'hidden',
                                                    textOverflow: 'ellipsis',
                                                    visibility: cardData?.pageName ? 'visible' : 'hidden',
                                                    lineHeight: '20px',
                                                }}
                                            >
                                                {cardData.pageName ? cardData.pageName : 'Empty'}
                                            </Typography>
                                            <StyledPageDetailBox
                                                className={'flex gap-6 '}
                                                aria-haspopup="true"
                                                style={{marginLeft: -2}}
                                            >
                                                <Typography variant="caption" color="text.secondary" className={`text-10 font-medium text-left flex cursor-pointer items-center`}>
                                                    <Box className="mr-3">
                                                        <UniqueAdsIconClear stroke='#999999' />
                                                    </Box>
                                                    <Typography color="#999999" className="font-medium text-10">
                                                        {makeKiroText(cardData.adsAmount, 1)}{cardData.detailsEstimated && '+'}
                                                    </Typography>
                                                </Typography>
                                                <Typography variant="caption" color="text.secondary" className={`text-10 font-medium text-left flex cursor-pointer items-center`}>
                                                    <Box className="mr-3">
                                                        <DuplicationIcon size="10" stroke='#999999' />
                                                    </Box>
                                                    <Typography color="#999999" className="font-medium text-10">
                                                        {makeKiroText(cardData.adsTotalDuplicates, 1)}{cardData.detailsEstimated && '+'}
                                                    </Typography>
                                                </Typography>
                                                <Typography variant="caption" color="text.secondary" className={`text-10 font-medium text-left flex cursor-pointer items-center`}>
                                                    <Box className="mr-3">
                                                        <AverageIcon size="10" stroke='#999999' />
                                                    </Box>
                                                    <Typography color="#999999" className="font-medium text-10">
                                                        {makeKiroText(cardData.averageDuplicates, 1)}
                                                    </Typography>
                                                </Typography>
                                                {cardData.pageAudienceReach != null && (
                                                    <Typography variant="caption" color="text.secondary" className={`text-10 font-medium text-left flex cursor-pointer items-center`}>
                                                        <Box className="mr-3">
                                                            <AudienceReachIconSmall stroke='#999999' />
                                                        </Box>
                                                        <Typography color="#999999" className="font-medium text-10">
                                                            {makeKiroText(cardData.pageAudienceReach, 1)}
                                                        </Typography>
                                                    </Typography>
                                                )}
                                                <Typography variant="caption" color="text.secondary" className={`text-10 font-medium text-left flex cursor-pointer  items-center`}>
                                                    <Box className="mr-3">
                                                        <FacebookIconAds size="10" stroke='#999999' />
                                                    </Box>
                                                    <Typography color="#999999" className="font-medium text-10">
                                                        {makeKiroText(cardData.pageLikes, 1)}
                                                    </Typography>
                                                </Typography>
                                                <Typography variant="caption" color="text.secondary" className={`text-10 font-medium text-left flex cursor-pointer  items-center`}>
                                                    <Box className="mr-3">
                                                        <InstagramIcon size="10" stroke='#999999' />
                                                    </Box>
                                                    <Typography color="#999999" className="font-medium text-10">
                                                        {makeKiroText(cardData.pageIgFollowers, 1)}
                                                    </Typography>
                                                </Typography>
                                            </StyledPageDetailBox>
                                        </Box>
                                        <Box
                                            className="flex items-end space-x-2 border cursor-pointer p-4 mb-14 rounded-4"
                                        >
                                            <Typography className="font-500 text-10" color="background.bg_color">
                                                Open page
                                            </Typography>
                                            <PlusIcon stroke={theme.palette.background.bg_color} size={12} />
                                        </Box>
                                    </Box>

                                    {
                                        cardData.audienceReach &&
                                        <Box
                                            className="flex justify-center items-center font-12 border cursor-pointer py-12 my-6 rounded-12 font-medium"
                                            sx={{ background: theme.palette.background.paper}}
                                        >
                                            <EuropeIconReach size={16} />
                                            <Typography className='pl-6'>
                                                Some metrics displays only EU countries data
                                            </Typography>
                                        </Box>
                                    }
                                    <Box className="mt-6" sx={{ flexGrow: 1 }}>
                                        <Grid container spacing={1}>
                                            <Grid item xs={12} sm={4}>
                                                <ActiveAdsMovePercent 
                                                    index={0} 
                                                    cardData={cardData} 
                                                    fullView={false}
                                                />
                                            </Grid>
                                            {cardData.audienceReach != null && (
                                                <Grid item xs={12} sm={4}>
                                                    <AudienceReachMovePercent
                                                        index={0}
                                                        cardData={cardData}
                                                        fullView={false}
                                                        className={isValidAdSpend || isValidRevenue ? 'v-top rounded-12 p-12' : 'v-full rounded-12 p-12'}
                                                    />
                                                </Grid>
                                            )}
                                            {(isValidAdSpend || isValidRevenue) && (
                                                <Grid item xs={12} sm={4}>
                                                    <>
                                                        {isValidAdSpend && (
                                                            <AudienceReachMovePercent
                                                                index={0}
                                                                cardData={cardData}
                                                                fullView={false}
                                                                reachType="spend"
                                                                className={isValidRevenue ? 'h-left rounded-12 p-12' : 'h-full rounded-12 p-12'}
                                                            />
                                                        )}
                                                        {isValidRevenue && (
                                                            <AudienceReachMovePercent
                                                                index={0}
                                                                cardData={cardData}
                                                                fullView={false}
                                                                reachType="revenue"
                                                                className={isValidAdSpend ? 'h-right rounded-8' : 'h-full rounded-8'}
                                                            />
                                                        )}
                                                    </>
                                                </Grid>
                                            )}
                                            {
                                                (cardData.audienceAgeFrom != null && cardData.audienceAgeTo != null) &&
                                                <Grid item xs={12} sm={4}>
                                                    <AudienceAge 
                                                        cardData={cardData}
                                                    />
                                                </Grid>
                                            }
                                            <Grid item xs={12} sm={4}>
                                                <PerformanceAdsCount cardData={cardData} />
                                            </Grid>
                                            <Grid item xs={12} sm={4}>
                                                <TrendFactorCount cardData={cardData} />
                                            </Grid>
                                            <Grid item xs={12} sm={4}>
                                                <AudienceGender cardData={cardData} />
                                            </Grid>
                                        </Grid>
                                    </Box>
                                    {
                                        Boolean(cardData.technologySlugs) &&
                                        <TechnologySection cardData={cardData} />
                                    }
                                    {
                                        Boolean(cardData.country) && Array.isArray(cardData.country) &&
                                        <CountrySection cardData={cardData} theme={theme} />
                                    }
                                    <ChartDetail type="activeAds" cardData={cardData} showField="calcMovedPercentageAll" />
                                </div>
                            </Grid>
                            <Grid item xs={12} sm={5} className="w-full pl-0" key={`${Math.random()}`}>
                                <Box className="p-12 border rounded-12" sx={{ background: theme.palette.background.paper}}>
                                    <MediaBoxWrapper cardData={cardData} currentCard={0} />
                                    <Box
                                        className="flex items-center justify-center space-x-8 mt-10 border cursor-pointer p-16 rounded-12 w-full"
                                    >
                                        <Typography className='text-14 font-bold'>Download Media</Typography>
                                        <DownloadIcon stroke={theme.palette.background.bg_color} size={16} />
                                    </Box>
                                    <DetailData cardData={cardData} currentCard={0} />
                                </Box>
                                <FullViewOption
                                    cardData={cardData}
                                    affiliateLink={affiliateLink}
                                    sharableLink={sharableLink}
                                    theme={theme}
                                />
                                <StyledBox 
                                    className="flex justify-center space-x-6 mt-12 cursor-pointer py-8" 
                                    onClick={showFacebookPage}
                                >
                                    <FacebookIconAds stroke="#BFBFBF" size={16} />
                                    <Typography className='text-12 font-500' color="#BFBFBF">
                                        Check Facebook Ads Library
                                    </Typography>
                                    <OuterSiteLinkIcon stroke="#BFBFBF" />
                                </StyledBox>
                                <StyledBox 
                                    className="flex justify-center space-x-6 mt-12 cursor-pointer py-8" 
                                    onClick={hideOrShowFullviewPage}
                                    sx={
                                        hideAdFlag.fullviewPage
                                            ? {
                                                    color: '#242424',
                                            }
                                            : {
                                                    color: '#BFBFBF',
                                            }
                                    }
                                >
                                    <HiddenIcon stroke={hideAdFlag.fullviewPage ? '#242424' : '#BFBFBF'} size={16} />
                                    <p className="font-medium text-12 pt-1">{hideAdFlag.fullviewPage ? 'Are you sure?' : 'Hide this ad'}</p>
                                    {hideAdFlag.fullviewPage && <p className="font-medium text-12 text-[#D12626] pt-1">Yes, hide</p>}
                                </StyledBox>
                            </Grid>
                        </Grid>
                    </>
                ) : (
                    <Grid container spacing={2} alignItems="center" justifyContent="center">
                        {Array(2)
                            .fill('1')
                            .map((val, idx) => (
                                <Grid item sm={6} lg={3} className="w-full pl-0" key={`${Math.random()}`}>
                                    <AdSkelton />
                                </Grid>
                            ))}
                    </Grid>
                )}
            </Box>
            <Divider className="w-4/6 my-36 mx-auto" />
            <Box className="w-4/6 mx-auto">
                <Box className="flex items-center pb-24 space-x-6">
                    <MoreTitle className="text-18 font-bold">Similar ads</MoreTitle>
                    <Box className="flex items-center space-x-4 border rounded-4 p-4 cursor-pointer" sx={{background: '#FFFFFF'}}>
                        <Typography className='text-10 font-medium' color="background.bg_color">
                            Give me ads
                        </Typography>
                        <RefreshIcon />
                    </Box>
                </Box>
                {cardData ? (
                    allCardData.length > 0 ? (
                        <OptimizedCarousel
                            allCardData={allCardData}
                            showControlButton={showControlButton}
                            responsive={responsive}
                            carouselItemCount={carouselItemCount}
                        />
                    ) : (
                        <Box className="text-center">
                            <Typography className="text-3xl text-bold text-black">Oops, we couldn't find matching ads</Typography>
                        </Box>
                    )
                ) : (
                    <Box className="w-4/6 mx-auto">
                        <Grid container spacing={2} alignItems="center" justifyContent="center">
                            {Array(4)
                                .fill('1')
                                .map((val, idx) => (
                                    <Grid item sm={12} md={6} lg={3} className="w-full pl-0" key={`${Math.random()}`}>
                                        <AdSkelton />
                                    </Grid>
                                ))}
                        </Grid>
                    </Box>
                )}
            </Box>
        </>
	);
}