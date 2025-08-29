import React, {useState, useEffect, useRef, useLayoutEffect} from 'react';
import axios from 'axios';
import {styled} from '@mui/material/styles';
import FusePageSimple from '@fuse/core/FusePageSimple';
import AdCard from '../ads/components/AdCard';
import {Box, Grid, Card, Typography} from '@mui/material';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import {AdSkelton} from '../ads/components/AdCard';

const StyledPrevButton = styled('button')(() => ({
	borderRadius: '50%',
	background: 'white',
	color: 'black',
	border: 'none',
	boxShadow: '1px 1px 1px 1px rgba(0,0,0,0.3)',
	height: '55px',
	width: '55px',
}));

const StyledForwardButton = styled('button')(() => ({
	borderRadius: '50%',
	background: 'white',
	color: 'black',
	border: 'none',
	boxShadow: '1px 1px 1px 1px rgba(0,0,0,0.3)',
	height: '55px',
	width: '55px',
}));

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
		<Grid container spacing={2} alignItems="center" justifyContent="center">
			<Grid item xs={1} className="flex justify-center items-center">
				{isCarousel && !showControlButton && (
					<StyledPrevButton onClick={handlePrevClick}>
						<ArrowBackIosNewIcon />
					</StyledPrevButton>
				)}
			</Grid>
			<Grid item xs={10}>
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
			<Grid item xs={1}>
				{isCarousel && !showControlButton && (
					<StyledForwardButton onClick={handleNextClick}>
						<ArrowForwardIosIcon />
					</StyledForwardButton>
				)}
			</Grid>
		</Grid>
	);
};

export default function SharableAd() {
	const [allCardData, setAllCardData] = useState([]);
	const [cardData, setCardData] = useState(null);
	const searchParams = new URLSearchParams(location.search);
	const adId = searchParams.get('adId') ?? undefined;
	const collationId = searchParams.get('collation_id') ?? undefined;
	const affiliate_link = searchParams.get('affiliate_link');
	const [isOpenCard, setIsOpenCard] = useState(true);
	const [carouselItemCount, setCarouselItemCount] = useState(1);
	const [showControlButton, setShowControlButton] = useState(false);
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

	const Root = styled(FusePageSimple)(({theme}) => ({
		'& .FusePageSimple-header': {
			backgroundColor: theme.palette.background.paper,
			borderBottomWidth: 1,
			borderStyle: 'solid',
			borderColor: theme.palette.divider,
		},
		'& .FusePageSimple-toolbar': {},
		'& .FusePageSimple-content': {
			maxWidth: 'none !important',
		},
		'& .FusePageSimple-sidebarHeader': {},
		'& .FusePageSimple-sidebarContent': {},
	}));

	const MoreTitle = styled('p')(() => ({
		fontFamily: 'Roboto',
		lineHeight: '40px',
		color: '#12121F',
	}));

	const JoinCard = styled(Card)(({theme}) => ({
		borderRadius: '8px',
		border: `1px solid ${theme.palette.divider}`,
		boxShadow: 'none',
		width: '100%',
		margin: 'auto',
		display: 'flex',
		justifyContent: 'center',
		alignItems: 'center',
		backgroundColor: 'green',
		color: '#EBEBF7',
	}));

	const OpenCard = styled(Card)(({theme}) => ({
		borderRadius: '8px',
		border: `1px solid ${theme.palette.divider}`,
		boxShadow: 'none',
		width: '100%',
		margin: 'auto',
		padding: '24px',
		display: 'flex',
		flexDirection: 'column',
		justifyContent: 'space-between',
	}));

	const StyledButton = styled('button')(() => ({
		padding: '16px 24px',
		background: 'black',
		borderRadius: '8px',
		marginTop: '30px',
		fontWeight: '700',
	}));

	const StyledButton2 = styled('button')(() => ({
		width: '100%',
		padding: '16px 24px',
		color: 'black',
		fontWeight: '700',
		background: '#50CD89',
		borderRadius: '8px',
		martinTop: 'auto',
	}));

	const StyledImg = styled('img')(() => ({
		width: '32px',
		height: '32px',
	}));

	const handleJoinBtnClick = () => {
		window.location = '/ref/' + affiliate_link;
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
		async function fetchData() {
			try {
				let data = JSON.stringify({
					adId: adId,
					collationId,
				});

				let config = {
					method: 'post',
					maxBodyLength: Infinity,
					url: `${import.meta.env.REACT_APP_API_URL}/shared_ad`,
					headers: {
						'Content-Type': 'application/json',
					},
					data: data,
				};

				const response = await axios.request(config);
				const cardItems = response.data.data.items;

				let filteredCardData = [];
				cardItems.forEach((item) => {
					if (item.id === adId || item.collationId === collationId) {
						setCardData(item);
					} else {
						filteredCardData.push(item);
					}
				});
				setAllCardData(filteredCardData);
			} catch (error) {
				console.log(error);
			}
		}

		fetchData();
	}, []);

	useEffect(() => {
		function setJoinCardHeight() {
			if (cardSizeRef.current) {
				const adCardHeight = cardSizeRef.current.clientHeight;
				document.querySelector('#joinCard').style.height = `${adCardHeight}px`;
			}
		}
		setTimeout(setJoinCardHeight, 500);
	}, [cardData]);

	cardCount = 1;
	return (
		<Root
			id="scrollableDiv"
			content={
				<Box className="w-full mb-36">
					<Box className="w-5/6 mx-auto">
						<Box className="flex w-full justify-center py-36">
							<Typography className="font-bold text-3xl text-black">Shared ad</Typography>
						</Box>

						{cardData ? (
							<Grid container spacing={2} alignItems="center" justifyContent="center">
								<Grid item sm={6} lg={3} className="w-full pl-0" key={`${Math.random()}`}>
									<div ref={cardSizeRef}>
										<AdCard cardData={cardData} index={0} fullView={false} isSharableAd={true} showAd={true} />
									</div>
								</Grid>
								<Grid item sm={6} lg={3} className="w-full pl-0" key={`${Math.random()}`}>
									{
										<OpenCard id="joinCard">
											<Box>
												<Box className="mb-14">
													<img src="./assets/images/logo/afterlib-logo-black.png" />
												</Box>
												<Box className="mb-14 leading-5">
													<Typography className="font-bold text-sm">Your go-to advertising library</Typography>
													<Typography className="font-normal tracking-normal text-sm leading-5">
														Learn from the best practices of your competitors and discover powerful content across various platforms without compromising
														excellence. Here what we offer
													</Typography>
												</Box>
												<List className="leading-4">
													<ListItem className="px-0 pb-6">
														<ListItemAvatar className="min-w-min">
															<StyledImg src="/assets/images/etc/shareBullet1.png" className="rounded-md" />
														</ListItemAvatar>
														<Typography className="font-bold text-sm px-5">Millions ads to get inspired</Typography>
													</ListItem>

													<ListItem className="px-0 pb-6">
														<ListItemAvatar className="min-w-min">
															<StyledImg src="/assets/images/etc/shareBullet2.png" className="rounded-md" />
														</ListItemAvatar>
														<Typography className="font-bold text-sm px-5">Custom & unique filters</Typography>
													</ListItem>

													<ListItem className="px-0 pb-6">
														<ListItemAvatar className="min-w-min">
															<StyledImg src="/assets/images/etc/shareBullet3.png" className="rounded-md" />
														</ListItemAvatar>
														<Typography className="font-bold text-sm px-5">All-in-One Tool</Typography>
													</ListItem>

													<ListItem className="px-0 pb-6">
														<ListItemAvatar className="min-w-min">
															<StyledImg src="/assets/images/etc/shareBullet4.png" className="rounded-md" />
														</ListItemAvatar>
														<Typography className="font-bold text-sm px-5">Adaptive working enviroment</Typography>
													</ListItem>

													<ListItem className="px-0 pb-6">
														<ListItemAvatar className="min-w-min">
															<StyledImg src="/assets/images/etc/shareBullet5.png" className="rounded-md" />
														</ListItemAvatar>
														<Typography className="font-bold text-sm px-5">Great customer support</Typography>
													</ListItem>

													<ListItem className="px-0 pb-6">
														<ListItemAvatar className="min-w-min">
															<StyledImg src="/assets/images/etc/shareBullet6.png" className="rounded-md" />
														</ListItemAvatar>
														<Typography className="font-bold text-sm px-5">In depth competitor research</Typography>
													</ListItem>
												</List>
											</Box>
											<Box className="text-center">
												<StyledButton2 onClick={handleJoinBtnClick}>Join AfterLib</StyledButton2>
												<Typography className="text-10 inline-block mt-10 " color="text.primary_30">
													{window.location.origin + '/ref/' + affiliate_link}
												</Typography>
											</Box>
										</OpenCard>
									}
								</Grid>
							</Grid>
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
					<hr className="my-36" />
					<Box className="">
						<Box className="flex justify-center pb-36">
							<MoreTitle className="text-3xl font-bold">More shared ads</MoreTitle>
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
							<Box className="w-5/6 mx-auto">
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
				</Box>
			}
			scroll="content"
		/>
	);
}
