import React, {useMemo, useState} from 'react';
import {Button, styled, Box, Skeleton} from '@mui/material';
import {LazyLoadImage} from 'react-lazy-load-image-component';
import {padding} from '@mui/system';

export const SearchResultActionButton = styled(Button)(() => ({
	display: 'flex',
	flexDirection: 'row',
	justifyContent: 'center',
	alignItems: 'center',
	padding: '4px 6px',
	gap: '4px',
	height: '24px',
	backgroundColor: '#FFF',
	border: '0.5px solid #D0D0D0',
	borderRadius: '8px',
	fontWeight: '500',
	lineHeight: '16px',
	fontSize: '12px',
	':hover': {
		border: '1.5px solid #BFBFBF',
		padding: '3px 5px',
		boxShadow: 'none',
	},
}));

export const StyledSearchFilterCardBox = styled(Box)(({isDisabled, fitContent = true}) => ({
	borderRadius: '8px',
	display: 'flex',
	flexDirection: 'row',
	justifyContent: 'center',
	alignItems: 'center',
	padding: '4px 4px',
	order: 0,
	flexGrow: 0,
	flex: 'none',
	fontSize: '10px',
	fontWeight: '500',
	border: '0.5px solid #DADADA',
	color: '#242424',
	lineHeight: '14px',
	gap: '2px',
	...(fitContent ? {width: 'fit-content'} : {}),
	...(isDisabled && {
		border: '0.5px solid #e3e3e3',
		color: '#9696B2',
	}),
}));

export const SearchFilterCard = ({icon, text, extra, fitContent, fullView, isDisabled = false, ...rest}) => {
	return (
		<StyledSearchFilterCardBox isDisabled={isDisabled} fitContent={fitContent} {...rest}>
			{icon}
			{fullView ? (
				<span className="flex flex-row items-center justify-center">
					<span className={`${extra > 0 ? 'text-[#999]' : 'text-[#242424]'}`}>{text}</span>
					{extra > 0 && (
						<>
							<svg width="17" height="10" viewBox="0 0 17 10" fill="none" xmlns="http://www.w3.org/2000/svg">
								<path
									d="M4.5 5.00004L12.5 5.00004M12.5 5.00004L9.83333 2.33337M12.5 5.00004L9.83333 7.66671"
									stroke="#242424"
									strokeWidth="1.5"
									strokeLinecap="round"
									strokeLinejoin="round"
								/>
							</svg>
							<span>45</span>
						</>
					)}
				</span>
			) : (
				<span>
					<span>{text}</span>
				</span>
			)}

			{extra > 0 && <span className="text-[#15B725] leading-[14px] text-[10px]  rounded-[4px] bg-[#E6FDF1] px-[4px] py-0">+{extra}%</span>}
		</StyledSearchFilterCardBox>
	);
};

const images = [
	'https://cdn.afterlib.com/1855181444831325_img_0_i51.jpg',
	'https://cdn.afterlib.com/1484562118952512_img_0_C7H.jpg',
	'https://cdn.afterlib.com/1403498983503684_img_0_jvP.jpg',
	'https://cdn.afterlib.com/730078298380224_img_0_ES8.jpg',
	'https://cdn.afterlib.com/686719670011094_img_0_x13.jpg',
	'https://cdn.afterlib.com/670365151670997_img_0_beQ.jpg',
	'https://cdn.afterlib.com/363394198969492_img_0_PnL.jpg',
	'https://cdn.afterlib.com/1238558623507731_img_0_Jd0.jpg',
	'https://cdn.afterlib.com/493314358341961_img_0_n8T.jpg',
	'https://cdn.afterlib.com/325208406135218_img_0_j2b.jpg',
	'https://cdn.afterlib.com/452092482797747_img_0_m7A.jpg',
	'https://cdn.afterlib.com/901249101313820_img_0_Dbq.jpg',
	'https://cdn.afterlib.com/518858106555177_img_0_n5d.jpg',
	'https://cdn.afterlib.com/2040451212962871_img_0_9tI.jpg',
	'https://cdn.afterlib.com/987073525535743_img_0_I0p.jpg',
	'https://cdn.afterlib.com/255244503478282_img_0_wNd.jpg',
	'https://cdn.afterlib.com/311609107259551_img_0_p3W.jpg',
	'https://cdn.afterlib.com/1084615868778406_img_0_s8P.jpg',
	'https://cdn.afterlib.com/909657092773775_img_0_v9D.jpg',
	'https://cdn.afterlib.com/741980056880291_img_0_e6U.jpg',
	'https://cdn.afterlib.com/3536103680009823_img_0_qnR.jpg',
	'https://cdn.afterlib.com/4256657651050822_img_0_dyd.jpg',
	'https://cdn.afterlib.com/946241489382924_img_0_Cvk.jpg',
	'https://cdn.afterlib.com/946241489382924_img_0_Cvk.jpg',
	'https://cdn.afterlib.com/3554774411306946_img_0_TeJ.jpg',
	'https://cdn.afterlib.com/1697589374061279_img_0_sjX.jpg',
	'https://cdn.afterlib.com/336128057834427_img_0_VDM.jpg',
	'https://cdn.afterlib.com/1208795606752512_img_0_fOy.jpg',
	'https://cdn.afterlib.com/314038450323986_img_0_DrG.jpg',
	'https://cdn.afterlib.com/319528227633739_img_0_nKt.jpg',
	'https://cdn.afterlib.com/391958851865423_img_0_ENN.jpg',
	'https://cdn.afterlib.com/801340607683650_img_0_rMQ.jpg',
	'https://cdn.afterlib.com/266939581557760_img_0_xur.jpg',
	'https://cdn.afterlib.com/1283643885917029_img_0_PAQ.jpg',
	'https://cdn.afterlib.com/7361166427232313_img_0_iYr.jpg',
	'https://cdn.afterlib.com/536488668417252_img_0_F2m.jpg',
	'https://cdn.afterlib.com/870519160428713_img_0_Zms.jpg',
];

const ViewerWrapper = ({imageurl, children}) => {
	const WrapperBox = styled(Box)(({theme}) => ({
		position: 'relative',
		width: '100%', // Set the desired width
		height: '100%', // Set the desired height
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

export const ImageWithSkeleton = ({src, imageRandom = false, onlySkeleton = false, width, ...rest}) => {
	const [imgLoaded, setImgLoaded] = useState(false);
	return React.useMemo(
		() => (
			<div style={{position: 'relative', width, overflow: 'hidden'}} {...rest}>
				<div style={{paddingBottom: '100%'}}></div>
				<div style={{position: 'absolute', top: 0, bottom: 0, left: 0, right: 0}}>
					{(!imgLoaded || onlySkeleton) && <Skeleton variant="rectangular" style={{width: '100%', height: '100%'}} />}
					{!onlySkeleton && (
						<ViewerWrapper imageurl={src}>
							<img
								src={imageRandom ? images[Math.round(Math.random() * (images.length - 1))] : src}
								onLoad={() => {
									setImgLoaded(true);
								}}
								draggable={false}
								style={{display: imgLoaded ? 'block' : 'none', width: '100%', height: '100%'}}
								onError={(e) => (e.target.src = '/assets/afterlib/images/meta-images/ad-default.png')}
							/>
						</ViewerWrapper>
					)}
				</div>
			</div>
		),
		[imgLoaded, src],
	);
};

export default {ImageWithSkeleton};
