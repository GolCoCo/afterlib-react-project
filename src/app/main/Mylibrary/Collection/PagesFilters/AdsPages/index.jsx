import React, {useEffect, useState} from 'react';
import {Box, Button, styled} from '@mui/material';
import {useTheme} from '@mui/material/styles';
import TempTooltip from 'app/shared-components/collectionPageComponents/TempComponent/TempTooltip';
import {useDispatch} from 'react-redux';
import {collectionState, changeIsShowAdsOrPage, changeIsShowAdsStore} from '../../../store/collectionSlice';
import {useSelector} from 'react-redux';

const StyledDiv = styled(Box)(({theme}) => ({
	display: 'flex',
	flexDirection: 'row',
	justifyContent: 'center',
	alignItems: 'center',
	gap: 4,
	padding: 8,
	height: 32,
	backgroundColor: theme.palette.secondary.main,
	borderRadius: 8,
	border: '1.5px solid #BFBFBF',
	fontFamily: 'Roboto',
	fontWeight: 500,
	fontSize: 12,
	color: theme.palette.background.bg_color,
	cursor: 'pointer',
}));

export default function AdsPages() {
	const theme = useTheme();
	const [bgcolor, setBgcolor] = useState(theme.palette.background.bg_color);
	const [textcolor, setTextcolor] = useState(theme.palette.secondary.main);
	const {isShowAdsOrPage, adsPageCount} = useSelector(collectionState);

	const dispatch = useDispatch();

	const showPages = () => {
		dispatch(changeIsShowAdsOrPage(false));
		dispatch(changeIsShowAdsStore(false));
	};

	const showAds = () => {
		dispatch(changeIsShowAdsOrPage(true));
	};

	useEffect(() => {
		if (isShowAdsOrPage) {
			const tempColor = textcolor;
			setBgcolor(bgcolor);
			setTextcolor(tempColor);
		} else {
			const tempColor = bgcolor;
			setBgcolor(textcolor);
			setTextcolor(tempColor);
		}
	}, [isShowAdsOrPage]);

	return (
		<StyledDiv className="flex gap-4">
			<TempTooltip title="You can switch between ads and pages" placement="bottom">
				<Box className="flex">
					<Box
						sx={{
							backgroundColor: bgcolor,
							color: textcolor,
						}}
						className="flex items-center justify-center p-8 h-[2.4rem] rounded-4 cursor-pointer gap-4"
						onClick={showAds}
					>
						Ads
						<span>{adsPageCount[0]}</span>
					</Box>

					<Box
						sx={{
							backgroundColor: textcolor,
							color: bgcolor,
						}}
						className="flex items-center justify-center p-8 h-[2.4rem] rounded-4 cursor-pointer gap-4"
						onClick={showPages}
					>
						Pages
						<span>{adsPageCount[1]}</span>
					</Box>
				</Box>
			</TempTooltip>
		</StyledDiv>
	);
}
