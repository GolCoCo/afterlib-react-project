import React, {useRef, useEffect, useState} from 'react';
import {Box, Popover, useMediaQuery, useTheme} from '@mui/material';
import Typography from '@mui/material/Typography';
import {
	InstagramIcon,
	FacebookIconPages,
	DownloadIcon,
	RedirectIcon,
	ArrowForwardIcon,
	CopyClipboardIcon,
	BellIcon,
	SquareBoxIcon,
	ThreadsBigIcon,
	FacebookIcon,
	HiddenIcon,
} from 'app/shared-components/svgs';
import {userTabState} from 'app/theme-layouts/store/internalTabSlice';
import {useHidePageApiMutation} from '../../pages-page/api';
import {changeIsOpenSuccessToast} from '../store/metaPageSlice';
import {useSelector, useDispatch} from 'react-redux';
import {SaveToCollectionPopover} from 'app/shared-components/SaveToCollectionPopover';

export const MetaPageOption = ({state, scrollToAllAdsDiv}) => {
	const theme = useTheme();
	const matchesXS = useMediaQuery(theme.breakpoints.down('sm'));
	const matchesSM = useMediaQuery(theme.breakpoints.between('sm', 'lg'));
	const dispatch = useDispatch();

	const [hideMetaFlag, setHideMetaFlag] = useState({facebook: false, metaPage: false});

	const img = state && state.data && state.data.media?.find((item) => item.type === 'PA_PP');

	// save to Collection

	const anchorElRefSaveCollection = useRef(null);
	const [anchorElSaveCollection, setAnchorElSaveCollection] = useState(null);
	const openSaveCollection = Boolean(anchorElSaveCollection);

	const handleClickSaveCollection = () => {
		setAnchorElSaveCollection(anchorElRefSaveCollection.current);
	};

	const handleCloseSaveCollection = () => {
		setAnchorElSaveCollection(null);
	};

	// go facebook
	const showFacebookPage = () => {
		setHideMetaFlag({facebook: true, metaPage: false});
		window.open(
			`https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=ALL&view_all_page_id=${state.data.pageId}&search_type=page&media_type=all`,
			'_blank',
		);
	};

	const CopyAffLink = () => {
		navigator.clipboard.writeText(`https://app.afterlib.com/page-afi-${state.data.pageId}`);
	};

	// hide metaPage

	const [hidePageApi, {isSuccess: isSuccessHidePage}] = useHidePageApiMutation();

	const hideOrShowMetaPage = () => {
		if (!hideMetaFlag.metaPage) {
			setHideMetaFlag({facebook: false, metaPage: true});
		} else {
			hidePageApi({
				pageId: state.data.pageId,
				hidePage: false,
			});
		}
	};

	useEffect(() => {
		if (isSuccessHidePage) {
			dispatch(changeIsOpenSuccessToast(true));
		}
	}, [isSuccessHidePage]);

	return (
		<>
			<Box className={`flex flex-col gap-12 h-[44.8rem] sticky top-6 ${matchesSM || matchesXS ? 'w-full' : 'w-full md:w-1/3'}`}>
				<Box
					className="flex flex-col items-start justify-center rounded-12 bg-[#FFFFFF]"
					sx={{
						border: '0.5px solid #D0D0D0',
					}}
				>
					<Box className="flex items-center p-12 gap-8 w-full h-[5.6rem] border-b border-[#D0D0D0]">
						<img
							src={`${import.meta.env.REACT_APP_CDN_URL}/${img?.url}`}
							alt={img?.reference_ID}
							onError={(e) => (e.target.src = '/assets/afterlib/images/meta-images/page-default.png')}
							className="w-[3.2rem] h-[3.2rem]"
						/>
						<Box>
							<p className="font-bold text-[#242424] text-14">{state.data.pageName}</p>
							<Typography className="text-12" sx={{color: '#999999'}}>
								Created {new Date(state.data.createdAt).toISOString().slice(2, 10).replace(/-/g, '.')}
							</Typography>
						</Box>
					</Box>
					<Box
						className="flex flex-col p-12 gap-2 w-full"
						sx={{
							borderBottom: '0.5px solid #D0D0D0',
						}}
					>
						<Box className="flex justify-center items-center p-16 gap-8 rounded-12 bg-[#50CD89] cursor-pointer" onClick={scrollToAllAdsDiv}>
							<DownloadIcon stroke={'#052C17'} size={20} />
							<p className="text-[#052C17] text-14 font-bold">Go down to see all ads</p>
						</Box>
					</Box>
					<Box className="flex flex-col w-full p-4 gap-2">
						<Box className="flex items-center justify-between px-8 py-6 gap-8 rounded-4 cursor-pointer" onClick={showFacebookPage}>
							<Box className="flex gap-8">
								<FacebookIconPages size="20" />
								<p className="text-14 pt-1 font-medium text-[#242424]">{state.data.pageLikes} likes</p>
							</Box>
							<RedirectIcon size="16" stroke="#999999" />
						</Box>
						<Box
							className="flex items-center justify-between px-8 py-6 gap-8 rounded-4 cursor-pointer"
							sx={{
								borderBottom: '0.5px solid #D0D0D0',
							}}
						>
							<Box className="flex gap-8">
								<InstagramIcon size="20" />
								<p className="text-14 pt-1 font-medium text-[#242424]">{state.data.pageIgFollowers} followers</p>
							</Box>
							<RedirectIcon size="16" stroke="#999999" />
						</Box>
					</Box>
					<Box className="flex flex-col items-center p-12 gap-12 w-full">
						<Box className="flex items-center justify-start w-full gap-2 text-10 font-medium text-[#999999]">
							Share this page and participate in
							<a style={{color: '#999999', cursor: 'pointer'}}>affiliate program</a>
							<ArrowForwardIcon width={12} />
						</Box>
						<Box className="flex justify-between gap-8 p-16 border-[0.5px] border-[#D0D0D0] rounded-12 w-full">
							<pre className="overflow-hidden">
								<p className={`font-bold h-[2rem] ${matchesSM || matchesXS ? 'min-w-[22rem] max-w-[22rem]' : ''}`}>
									https://app.afterlib.com/page-afi-{state.data.pageId}
								</p>
							</pre>
							<Box onClick={CopyAffLink} className="cursor-pointer">
								<CopyClipboardIcon size={20} />
							</Box>
						</Box>
					</Box>
					<Box className="flex w-full gap-4 p-8">
						<Box
							className="flex min-w-[4.8rem] h-[4.8rem] items-center justify-center py-8 border cursor-pointer rounded-12"
							sx={{background: '#242424'}}
						>
							<BellIcon stroke={theme.palette.secondary.light} />
						</Box>

						<Box
							className="flex w-full h-[4.8rem] items-center justify-center py-8 border cursor-pointer rounded-12"
							sx={{background: '#242424', color: theme.palette.secondary.light}}
							ref={anchorElRefSaveCollection}
							onClick={handleClickSaveCollection}
						>
							<Box className="flex items-center h-full">
								<SquareBoxIcon stroke={theme.palette.secondary.light} />
							</Box>
							<Typography className="font-bold text-14 pl-4">Save to collection</Typography>
						</Box>

						<Box
							className="flex min-w-[4.8rem] h-[4.8rem] items-center justify-center py-8 border cursor-pointer rounded-12"
							sx={{background: '#242424'}}
						>
							<ThreadsBigIcon stroke={theme.palette.secondary.light} />
						</Box>
					</Box>
				</Box>
				<Box
					className="flex justify-center items-center p-8 gap-4 rounded-8 h-[3.2rem] w-full cursor-pointer"
					sx={
						hideMetaFlag.facebook
							? {
									border: '1.5px solid #BFBFBF',
									color: '#242424',
							  }
							: {
									color: '#BFBFBF',
							  }
					}
					onClick={showFacebookPage}
				>
					<FacebookIcon fill={hideMetaFlag.facebook ? '#242424' : '#BFBFBF'} />
					<p className="font-medium text-12 pt-1">Check Facebook Ads Library</p>
					<RedirectIcon size="16" stroke="#BFBFBF" />
				</Box>
				<Box
					className="flex justify-center items-center p-8 gap-4 h-[3.2rem] w-full rounded-8 cursor-pointer"
					sx={
						hideMetaFlag.metaPage
							? {
									border: '1.5px solid #BFBFBF',
									color: '#242424',
							  }
							: {
									color: '#BFBFBF',
							  }
					}
					onClick={hideOrShowMetaPage}
				>
					<HiddenIcon stroke={hideMetaFlag.metaPage ? '#242424' : '#BFBFBF'} size={16} />
					<p className="font-medium text-12 pt-1">{hideMetaFlag.metaPage ? 'Are you sure?' : 'Hide this meta page'}</p>
					{hideMetaFlag.metaPage && <p className="font-medium text-12 text-[#D12626] pt-1">Yes, hide</p>}
				</Box>
			</Box>

			<Popover
				id="menu"
				anchorEl={anchorElSaveCollection}
				open={openSaveCollection}
				onClose={handleCloseSaveCollection}
				anchorOrigin={{
					vertical: 'center',
					horizontal: 'left',
				}}
				sx={{
					left: 0,
					top: 40,
				}}
			>
				<SaveToCollectionPopover type="page" activeId={state.data.pageId} handleClose={handleCloseSaveCollection} />
			</Popover>
		</>
	);
};
