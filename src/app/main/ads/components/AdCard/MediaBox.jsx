import React, { useEffect, useState } from 'react';
import { Box, styled, useTheme } from '@mui/material';
import { Carousel } from 'react-responsive-carousel';
import 'react-responsive-carousel/lib/styles/carousel.min.css';
import { ArrowBackIcon, ArrowForwardIcon, CarouselNextIcon, CarouselPrevIcon, DownloadIcon } from 'app/shared-components/svgs';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import { useInView } from 'react-intersection-observer';
import LazyLoad from 'react-lazyload';
import Typography from '@mui/material/Typography';
import StyledTooltip from 'app/shared-components/StyledTooltip';
import LocalOfferOutlinedIcon from '@mui/icons-material/LocalOfferOutlined';
import LanguageOutlinedIcon from '@mui/icons-material/LanguageOutlined';
import { BestSellerAdBadge } from './CardComponents';
import { isDarkMode } from 'app/utils/index';

export const ViewerWrapper = ({ imageurl, children }) => {
	const WrapperBox = styled(Box)(({ theme }) => ({
		position: 'relative',
		width: '100%', // Set the desired width
		height: '325px', // Set the desired height
		minHeight: '325px',
		overflow: 'hidden',
		'& .lazyload-wrapper': {
			display: 'flex',
			alignItems: 'center',
			justifyContent: 'center',
		},
		'&::before': {
			content: '""',
			position: 'absolute',
			top: 0,
			left: 0,
			right: 0,
			bottom: 0,
			// background: `url(${imageurl})`,
			backgroundSize: 'cover',
			backgroundPosition: 'center',
			// filter: "blur(8px)",
		},
		'& IMG:nth-of-type(2)': {
			height: 'auto',
			maxHeight: '100%',
			width: 'auto',
			maxWidth: '100%',
			position: 'absolute',
			left: '50%',
			top: '50%',
			transform: 'translate(-50%, -50%)',
			objectFit: 'contain',
			filter: 'none',
		},
		'& IMG': {
			height: '325px',
			minHeight: '325px',
			filter: 'blur(8px)',
			width: '100%',
		},
		'& video': {
			left: '50%',
			top: '50%',
			transform: 'translate(-50%, -50%)',
			height: 'auto',
			maxHeight: '100%',
			width: 'auto',
			maxWidth: '100%',
			position: 'absolute',
		},
	}));

	return (
		<WrapperBox>
			<LazyLoadImage src={imageurl} alt={'IMG'} onError={(e) => (e.target.src = '/assets/afterlib/images/meta-images/ad-default.png')} />
			{children}
		</WrapperBox>
	);
};

const StyledCarousel = styled(Carousel)(({ theme }) => ({
	width: '100%',
	'.thumbs-wrapper': {
		margin: '0 !important',
	},

	'.control-dots .dot': {
		background: `${theme.palette.cta.main} !important`,
	},
	'& .control-arrow, .carousel.carousel-slider .control-arrow': {
		opacity: 0.8,
		// width: 48,
	},

	'&.full-view-slider': {
		'.control-next.control-arrow:before': {
			display: 'none',
		},

		'.control-prev.control-arrow:before': {
			display: 'none',
		},
	},
	'& .control-arrow.control-prev:hover': {
		background: 'linear-gradient(to right, rgba(0,0,0,.4), rgba(0,0,0,0)) !important',
	},
	'& .control-arrow.control-next:hover': {
		background: 'linear-gradient(to left, rgba(0,0,0,.4), rgba(0,0,0,0)) !important',
	},

	'& .status': {
		color: theme.palette.text.primary_0,
		padding: '2px 4px',
		borderRadius: 4,
		background: 'rgba(18,18,31,0.2)',
		textShadow: 'none',
	},
}));

const ImageViewer = ({ imgData, openDialog }) => {
	const imgObj = imgData.find((prop) => prop.type === 'IMG' || prop.type === 'CARD_IMG');

	return (
		<ViewerWrapper imageurl={`${import.meta.env.REACT_APP_CDN_URL}/${imgObj?.url}`}>
			<LazyLoadImage
				src={`${import.meta.env.REACT_APP_CDN_URL}/${imgObj?.url}`}
				alt={imgObj?.reference_ID}
				onError={(e) => (e.target.src = '/assets/afterlib/images/meta-images/ad-default.png')}
			/>
		</ViewerWrapper>
	);
};

const VideoViewer = ({ vidData = [], openDialog }) => {
	const [isLoaded, setIsLoaded] = useState(false);
	const [ref, inView] = useInView({
		triggerOnce: true, // Only trigger the intersection event once
		threshold: 0.1, // Percentage of video element visible to trigger the event
	});

	const handleLoad = () => {
		setIsLoaded(true);
	};

	const videoData = vidData.find((prop) => prop.type === 'VID' || prop.type === 'CARD_VID');

	const thumbData = vidData.find((prop) => prop.type === 'THUMB' || prop.type === 'CARD_THUMB');

	return (
		<div ref={ref}>
			{!isLoaded && !inView && (
				<ViewerWrapper>
					<LazyLoadImage src={`${import.meta.env.REACT_APP_CDN_URL}/${thumbData?.url}`} />
				</ViewerWrapper>
			)}
			{(isLoaded || inView) && (
				<ViewerWrapper imageurl={`${import.meta.env.REACT_APP_CDN_URL}/${thumbData?.url}`}>
					<LazyLoad once style={{ width: '100%', height: '100%' }}>
						<video
							key={`${import.meta.env.REACT_APP_CDN_URL}/${thumbData?.url}`}
							style={{
								width: '100%',
								height: 'auto',
								minWidth: '240px',
							}}
							preload="none"
							poster={`${import.meta.env.REACT_APP_CDN_URL}/${thumbData?.url}`}
							// onError={(e) =>
							//   (e.target.currentSrc =
							//     "/assets/afterlib/images/meta-images/ad-default.png")
							// }
							controls
							onLoad={handleLoad}
						>
							<source
								key={`${import.meta.env.REACT_APP_CDN_URL}/${videoData?.url}`}
								src={`${import.meta.env.REACT_APP_CDN_URL}/${videoData?.url}`}
								type="video/mp4"
							/>
							Your browser does not support the video tag.
						</video>
					</LazyLoad>
				</ViewerWrapper>
			)}
		</div>
	);
};

const CarouselViewer = ({ media, currentCard, setCurrentCard, openDialog }) => {
	const [isLoaded, setIsLoaded] = useState(false);
	const [ref, inView] = useInView({
		triggerOnce: true, // Only trigger the intersection event once
		threshold: 0.1, // Percentage of video element visible to trigger the event
	});

	useEffect(() => {
		if (inView) setIsLoaded(true);
	}, [inView]);

	const imagesList = media.filter((val, i) => val.type === 'IMG' || val.type === 'CARD_IMG').map((val) => [val]);
	const videosList = [];
	media.forEach((mediaObj) => {
		if (mediaObj.type === 'VID' || mediaObj.type === 'CARD_VID') {
			const vidThumb = media.find((val) => val.nr === mediaObj.nr && (val.type === 'THUMB' || val.type === 'CARD_THUMB'));
			if (vidThumb) {
				videosList.push([mediaObj, vidThumb]);
			} else {
				videosList.push([mediaObj]);
			}
		}
	});
	let allMedia = [...videosList, ...imagesList];
	// sort by nr
	allMedia.sort((a, b) => a[0].nr - b[0].nr);

	if (allMedia.length === 0) {
		return (
			<ViewerWrapper>
				<LazyLoadImage src={`/assets/afterlib/images/meta-images/ad-default.png`} />
			</ViewerWrapper>
		);
	}

	let mainMedia;
	if (videosList.length > 0) {
		mainMedia = videosList.find((video) => video.length > 1)?.[1]?.url;
	} else {
		mainMedia = imagesList[0].url;
	}

	return (
		<div ref={ref}>
			{!isLoaded && !inView && (
				<ViewerWrapper>
					<LazyLoadImage src={`${import.meta.env.REACT_APP_CDN_URL}/${mainMedia}`} />
				</ViewerWrapper>
			)}
			{(isLoaded || inView) && (
				<StyledCarousel
					showThumbs={false}
					onChange={(a) => {
						const currentNum = allMedia[a][0].nr;
						setCurrentCard(currentNum);
					}}
					className={`full-view-slider`}
					selectedItem={currentCard}
					statusFormatter={(currentItem, total) => {
						return (
							<span className="font-medium font-10 status">
								{currentItem}/{total}
							</span>
						);
					}}
					showArrows={true}
					infiniteLoop={true}
					renderArrowPrev={(clickHandler, hasPrev, labelPrev) => {
						return (
							hasPrev && (
								<button
									className="control-arrow control-prev"
									onClick={(evt) => {
										evt.stopPropagation();
										clickHandler();
									}}
								>
									<CarouselPrevIcon className="m-auto" />
								</button>
							)
						);
					}}
					renderArrowNext={(clickHandler, hasNext, labelNext) => {
						return (
							hasNext && (
								<button
									className="control-arrow control-next"
									onClick={(evt) => {
										evt.stopPropagation();
										clickHandler();
									}}
								>
									<CarouselNextIcon className="m-auto" />
								</button>
							)
						);
					}}
				>
					{allMedia.map((media, i) => (
						<div key={i}>
							{media.some((prop) => prop.type === 'IMG' || prop.type === 'CARD_IMG') ? (
								<ImageViewer imgData={media} />
							) : (
								<VideoViewer vidData={media} />
							)}
						</div>
					))}
				</StyledCarousel>
			)}
		</div>
	);
};

export function MediaBoxSidebar({ media, cardData, currentCard, setCurrentCard, openDialog }) {
	const { displayFormat, productCreatedAt, storeCreatedAt, technologySlugs, isShopifyBestSeller } = cardData;
	const [showDateTooltip, setShowDateTooltip] = useState(false);
	const [selectedMedia, setSelectedMedia] = useState(0)
	const theme = useTheme()

	const imagesList = media.filter((val, i) => val.type === 'IMG' || val.type === 'CARD_IMG').map((val) => [val]);
	const videosList = [];
	media.forEach((mediaObj) => {
		if (mediaObj.type === 'VID' || mediaObj.type === 'CARD_VID') {
			const vidThumb = media.find((val) => val.nr === mediaObj.nr && (val.type === 'THUMB' || val.type === 'CARD_THUMB'));
			if (vidThumb) {
				videosList.push([mediaObj, vidThumb]);
			} else {
				videosList.push([mediaObj]);
			}
		}
	});
	let allMediaArr = [...videosList, ...imagesList];
	allMediaArr.sort((a, b) => a[0].nr - b[0].nr);
	const [allMedia, setAllMedia] = useState(allMediaArr)


	useEffect(() => {
		if (technologySlugs?.includes('shopify')) {
			setShowDateTooltip(true);
		}
	}, []);
	const strDisplayFormat = displayFormat.toLowerCase();
	const StyledTooltipText = styled(Typography)(({ theme }) => ({
		padding: '3px',
		background: 'rgba(255,255,255,0.8)',
		color: theme.palette.text.primary,
		marginLeft: '5px',
		border: '0.5px solid lightgrey',
		borderRadius: 5,
		fontSize: 12,
		fontWeight: 600,
	}));
	const StyledTooltipContainer = styled(Box)(() => ({
		display: 'flex',
		position: 'absolute',
		zIndex: 10,
		marginTop: 5,
	}));
	const StyledDarkBox = styled(Box)(({ theme }) => ({
		...(isDarkMode() && {
			borderColor: '#FFFFFF',
		}),
	}));

	const CreationDateTooltip = (productDate, storeDate, isShopifyBestSeller) => {
		return (
			<StyledTooltipContainer>
				{productDate && (
					<StyledTooltip title="Product creation date" arrow placement="top">
						<StyledTooltipText>
							<LocalOfferOutlinedIcon className="text-14 mb-2 mr-3"></LocalOfferOutlinedIcon>
							{new Date(productDate).toLocaleDateString('en-GB').replaceAll('/', '.')}
						</StyledTooltipText>
					</StyledTooltip>
				)}
				{storeDate && (
					<StyledTooltip title="Domain registration date" arrow placement="top">
						<StyledTooltipText>
							<LanguageOutlinedIcon className="text-14 mb-2 mr-3"></LanguageOutlinedIcon>
							{new Date(storeDate).toLocaleDateString('en-GB').replaceAll('/', '.')}
						</StyledTooltipText>
					</StyledTooltip>
				)}
				{isShopifyBestSeller && <BestSellerAdBadge></BestSellerAdBadge>}
			</StyledTooltipContainer>
		);
	};

	const handlePrevClick = () => {
		if (selectedMedia > 0) {
			setSelectedMedia(prev => (prev - 1))
		}
	}

	const handleNextClick = () => {
		if (selectedMedia + 1 < allMedia.length) {
			setSelectedMedia(prev => (prev + 1))
		}
	}

	const handleDownloadClick = () => {
		const file = allMedia[selectedMedia][0]
		const link = document.createElement('a');
		link.href = import.meta.env.REACT_APP_CDN_URL + '/' + file.url;
		link.download = file.url;
		link.target = '_blank';
		link.click();
	}

	return <>
		{showDateTooltip && CreationDateTooltip(productCreatedAt, storeCreatedAt, isShopifyBestSeller)}
		{(["image", "video", "carousel", "dco", "multi_images", "multi_videos", "multi_medias"].includes(strDisplayFormat)) ?
			allMedia[selectedMedia].some((prop) => prop.type === 'IMG' || prop.type === 'CARD_IMG') ? (

				<ImageViewer imgData={allMedia[selectedMedia]} openDialog={openDialog} />

			) : (
				<VideoViewer vidData={allMedia[selectedMedia]} openDialog={openDialog} />
			) : (
				<ViewerWrapper onClick={openDialog}>
					<LazyLoadImage src={`/assets/afterlib/images/meta-images/ad-default.png`} />
				</ViewerWrapper>
			)}
		<Box className="flex items-center space-x-4 mt-8 w-full justify-between">
			<StyledDarkBox className={`border rounded-8 p-16 ${selectedMedia > 0 ? "cursor-pointer" : ""}`} onClick={handlePrevClick}>
				<ArrowBackIcon stroke={isDarkMode() ? 'white' : theme.palette.background.bg_color} />
			</StyledDarkBox>
			<StyledDarkBox className="flex items-center justify-center space-x-4 border cursor-pointer p-10 rounded-8 w-full" onClick={handleDownloadClick}>
				<Typography className="text-14 font-bold">Download Media</Typography>
				<DownloadIcon stroke={isDarkMode() ? 'white' : theme.palette.background.bg_color} size={16} />
			</StyledDarkBox>
			<StyledDarkBox className={`border rounded-8 p-16 ${selectedMedia + 1 < allMedia.length ? "cursor-pointer" : ""}`} onClick={handleNextClick}>
				<ArrowForwardIcon stroke={isDarkMode() ? 'white' : theme.palette.background.bg_color} />
			</StyledDarkBox>
		</Box>
	</>

}


export default function MediaBox({ media, cardData, currentCard, setCurrentCard, openDialog }) {
	const { displayFormat, productCreatedAt, storeCreatedAt, technologySlugs, isShopifyBestSeller } = cardData;
	const [showDateTooltip, setShowDateTooltip] = useState(false);

	useEffect(() => {
		if (technologySlugs?.includes('shopify')) {
			setShowDateTooltip(true);
		}
	}, []);
	const strDisplayFormat = displayFormat.toLowerCase();
	const StyledTooltipText = styled(Typography)(({ theme }) => ({
		padding: '3px',
		background: 'rgba(255,255,255,0.8)',
		color: theme.palette.text.primary,
		marginLeft: '5px',
		border: '0.5px solid lightgrey',
		borderRadius: 5,
		fontSize: 12,
		fontWeight: 600,
	}));
	const StyledTooltipContainer = styled(Box)(() => ({
		display: 'flex',
		position: 'absolute',
		zIndex: 10,
		marginTop: 5,
	}));
	const CreationDateTooltip = (productDate, storeDate, isShopifyBestSeller) => {
		return (
			<StyledTooltipContainer>
				{productDate && (
					<StyledTooltip title="Product creation date" arrow placement="top">
						<StyledTooltipText>
							<LocalOfferOutlinedIcon className="text-14 mb-2 mr-3"></LocalOfferOutlinedIcon>
							{new Date(productDate).toLocaleDateString('en-GB').replaceAll('/', '.')}
						</StyledTooltipText>
					</StyledTooltip>
				)}
				{storeDate && (
					<StyledTooltip title="Domain registration date" arrow placement="top">
						<StyledTooltipText>
							<LanguageOutlinedIcon className="text-14 mb-2 mr-3"></LanguageOutlinedIcon>
							{new Date(storeDate).toLocaleDateString('en-GB').replaceAll('/', '.')}
						</StyledTooltipText>
					</StyledTooltip>
				)}
				{isShopifyBestSeller && <BestSellerAdBadge></BestSellerAdBadge>}
			</StyledTooltipContainer>
		);
	};
	if (strDisplayFormat === 'image') {
		return (
			<>
				{showDateTooltip && CreationDateTooltip(productCreatedAt, storeCreatedAt, isShopifyBestSeller)}
				<ImageViewer imgData={media} openDialog={openDialog} />
			</>
		);
	}
	if (strDisplayFormat === 'video') {
		return (
			<>
				{showDateTooltip && CreationDateTooltip(productCreatedAt, storeCreatedAt, isShopifyBestSeller)}
				<VideoViewer vidData={media} openDialog={openDialog} />
			</>
		);
	}
	if (
		strDisplayFormat === 'carousel' ||
		strDisplayFormat === 'dco' ||
		strDisplayFormat === 'multi_images' ||
		strDisplayFormat === 'multi_videos' ||
		strDisplayFormat === 'multi_medias'
	) {
		return (
			<>
				{showDateTooltip && CreationDateTooltip(productCreatedAt, storeCreatedAt)}
				<CarouselViewer media={media} setCurrentCard={setCurrentCard} currentCard={currentCard} cardData={cardData} openDialog={openDialog} />
			</>
		);
	}
	return (
		<ViewerWrapper onClick={openDialog}>
			<LazyLoadImage src={`/assets/afterlib/images/meta-images/ad-default.png`} />
		</ViewerWrapper>
	);
}
