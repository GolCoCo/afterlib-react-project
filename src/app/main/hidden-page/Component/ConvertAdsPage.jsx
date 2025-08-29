import React, {useEffect, useState} from 'react';
import {Box, useTheme, styled} from '@mui/material';
import TempTooltip from 'app/shared-components/collectionPageComponents/TempComponent/TempTooltip';
import {useSelector, useDispatch} from 'react-redux';
import {hiddenPageState, changeIsShowAdsOrPage} from '../store/hiddenPageSlice';
import {useGetHiddenInfoMutation} from '../api';

const StyledDiv = styled(Box)(({theme}) => ({
	display: 'flex',
	flexDirection: 'row',
	justifyContent: 'center',
	alignItems: 'center',
	gap: 4,
	padding: 8,
	height: 32,
	width: 170,
	backgroundColor: theme.palette.secondary.main,
	borderRadius: 8,
	border: '1.5px solid #BFBFBF',
	fontFamily: 'Roboto',
	fontWeight: 500,
	fontSize: 12,
	cursor: 'pointer',
}));

export default function ConvertAdsPage() {
	const theme = useTheme();
	const dispatch = useDispatch();
	const {isShowAdsOrPage} = useSelector(hiddenPageState);
	const [isSelected, setIsSelected] = useState(!isShowAdsOrPage);
	const [getHiddeninfo, {data, isSuccess}] = useGetHiddenInfoMutation();
	const [hiddenCountData, setHiddenCountData] = useState([]);

	useEffect(() => {
		getHiddeninfo();
	}, []);

	useEffect(() => {
		if (isSuccess) {
			setHiddenCountData(data);
		}
	}, [isSuccess]);

	const showPages = () => {
		dispatch(changeIsShowAdsOrPage(false));
		setIsSelected(true);
	};

	const showAds = () => {
		dispatch(changeIsShowAdsOrPage(true));
		setIsSelected(false);
	};

	return (
		<StyledDiv>
			<TempTooltip title="You can switch between ads and pages" placement="bottom">
				<Box className="flex">
					<Box
						sx={
							isSelected
								? {
										backgroundColor: theme.palette.secondary.main,
										color: theme.palette.background.bg_color,
								  }
								: {
										backgroundColor: theme.palette.background.bg_color,
										color: theme.palette.secondary.main,
								  }
						}
						className="flex items-center justify-center p-8 h-[2.4rem] w-[8rem] rounded-4 cursor-pointer gap-4"
						onClick={showAds}
					>
						Ads
						<span>{hiddenCountData.adCount}</span>
					</Box>
					<Box
						sx={
							!isSelected
								? {
										backgroundColor: theme.palette.secondary.main,
										color: theme.palette.background.bg_color,
								  }
								: {
										backgroundColor: theme.palette.background.bg_color,
										color: theme.palette.secondary.main,
								  }
						}
						className="flex items-center justify-center p-8 h-[2.4rem] w-[8rem] rounded-4 cursor-pointer gap-4"
						onClick={showPages}
					>
						Pages
						<span>{hiddenCountData.pageCount}</span>
					</Box>
				</Box>
			</TempTooltip>
		</StyledDiv>
	);
}
