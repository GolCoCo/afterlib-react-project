import {Typography, styled, Box, Tooltip} from '@mui/material';
import {CreationdatePagesSmallIcon, FacebookIcon, InstagramIcon, CreationdatePagesIcon} from 'app/shared-components/svgs';
import React, {useEffect} from 'react';
import {useRef, useState} from 'react';
import {formatNumber, saveActiveItem} from 'app/utils/index';
import {useSelector} from 'react-redux';
import {changeIsSeeAllAds, saveCardData, savePagesHistory, selectPagesData} from '../../store/pagesSlice';
import {useDispatch} from 'react-redux';
import {userTabState} from 'app/theme-layouts/store/internalTabSlice';
import {useAddUserTabMutation} from 'app/theme-layouts/layout1/api';
import {
	setTempTab,
	setActiveMenu,
	setTempTabId,
	setTabNumber,
	setIsIncrement,
	setTempTabType,
} from 'app/theme-layouts/store/internalTabSlice';

const StyledItem = styled(Box)(() => ({
	display: 'flex',
	alignItems: 'center',
	gap: 2,
	height: 14,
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

const ConvertDate = (initialDate) => {
	const date = new Date(initialDate);
	const day = String(date.getUTCDate()).padStart(2, '0');
	const month = String(date.getUTCMonth() + 1).padStart(2, '0');
	const year = date.getUTCFullYear();
	const formattedDate = `${day}.${month}.${year}`;
	return formattedDate;
};

const PageStatusBox = ({label, value, Icon = () => {}}) => {
	return (
		<Box className="flex items-center h-[2rem] rounded-4 gap-8">
			<Icon stroke="#242424" size="20" />
			<p className="text-14 font-medium text-[#242424]">
				{label == 'Page creation date' ? `${label} ${ConvertDate(value)}` : `${label} ${formatNumber(value || 0)}`}
			</p>
			{label == 'Unique ads' && <PageDetailIcon size="12" stroke={'#999999'} />}
			{label == 'Audience reach' && <PageEuropeanIcon />}
		</Box>
	);
};

export default function PagesCardHorizontalHeader({cardData}) {
	const dispatch = useDispatch();
	const {cardFilter} = useSelector(selectPagesData);

	const monthDiff = (date1, date2) => {
		let months;
		months = (date2.getFullYear() - date1.getFullYear()) * 12;
		months -= date1.getMonth();
		months += date2.getMonth();
		return months <= 0 ? 0 : months;
	};

	const timestamp1 = cardData.lastCrawledAt;
	const timestamp2 = cardData.pageCreatedAt;

	const date1 = new Date(timestamp1);
	const date2 = new Date(timestamp2);

	const differenceInMilliseconds = date1 - date2;

	const differenceInSeconds = differenceInMilliseconds / 1000;
	const differenceInMinutes = differenceInSeconds / 60;
	const differenceInHours = Math.floor(differenceInMinutes / 60);
	const differenceInDays = Math.floor(differenceInHours / 24);
	const differenceMonths = Math.floor(monthDiff(date1, date2));
	const differenceInYears = Math.floor(differenceInDays / 365.25);

	// go meta page

	const {isExistingSingleTabArray} = useSelector(userTabState);
	const [addUserTab, {data: addTabData, isSuccess: addTabIsSuccsess, isError: addTabIsError}] = useAddUserTabMutation();

	const showSeeAllAds = () => {
		dispatch(changeIsSeeAllAds(true));

		const isExist =
			isExistingSingleTabArray.length !== 0 ? isExistingSingleTabArray?.some((obj) => obj.hasOwnProperty(cardData.pageName)) : false;
		dispatch(saveCardData({opne: true, data: cardData, type: 'view'}));
		if (!isExist) {
			const newTab = {
				tabType: 'metaPage',
				lastFilter: {
					name: cardData.pageName,
					cardData: {opne: true, data: cardData, type: 'view'},
				},
			};
			addUserTab(newTab);
			dispatch(setTempTab(newTab));
			saveActiveItem({tabData: newTab, etcData: {}});
		} else {
			const activeMetaPageTab = isExistingSingleTabArray.find((tab) => {
				for (let key in tab) {
					if (key.includes(cardData.pageName)) {
						return true;
					}
				}
				return false;
			});
			dispatch(setActiveMenu('metaPage' + cardData.pageName));
			saveActiveItem({
				tabData: {
					tabType: 'metaPage',
					lastFilter: {
						name: cardData.pageName,
						cardData: activeMetaPageTab.lastFilter.cardData,
					},
				},
				etcData: {},
			});
		}
	};

	useEffect(() => {
		if (addTabIsSuccsess) {
			alert();
			dispatch(setTempTabType(addTabData.data.result.tabType));
			dispatch(setTempTabId(addTabData.data.result.id));
			dispatch(setIsIncrement(true));
			navigate('/metaPage');
		}
	}, [addTabIsSuccsess, addTabData, addTabIsError]);

	return (
		<>
			<StyledTooltip
				title={
					<Box className="flex flex-col p-8 gap-4 rounded-8 ">
						{cardData.createdAt !== 0 && <PageStatusBox label="Page creation date" value={cardData.createdAt} Icon={CreationdatePagesIcon} />}
						{cardData.pageLikes !== 0 && <PageStatusBox label="Facebook followers" value={cardData.pageLikes} Icon={FacebookIcon} />}
						{cardData.pageIgFollowers !== 0 && (
							<PageStatusBox label="Instagram followers" value={cardData.pageIgFollowers} Icon={InstagramIcon} />
						)}
						<Box className="flex justify-center items-center p-4 gap-4 rounded-4 bg-[#50CD89] cursor-pointer" onClick={showSeeAllAds}>
							<p className="text-10 text-[#052C17] font-medium">Show all ads</p>
						</Box>
					</Box>
				}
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
				<Box
					className="flex items-start p-8 gap-6 w-full h-[4.8rem] cursor-pointer bg-[#FFFFFF]"
					sx={{
						borderBottom: '0.5px solid #D0D0D0',
					}}
				>
					<Box className="w-32 h-32 overflow-hidden rounded-8">
						<img
							src={
								cardData?.media.length > 0
									? `${import.meta.env.REACT_APP_CDN_URL}/${cardData?.media[0].url}`
									: '/assets/afterlib/images/meta-images/page-default.png'
							}
							alt="ad-card"
							onError={(e) => (e.target.src = '/assets/afterlib/images/meta-images/page-default.png')}
							className="w-auto h-full"
						/>
					</Box>
					<Box className="flex flex-col items-start gap-2">
						<p className="text-14 font-bold text-[#242424]">{cardData?.pageName}</p>
						<Box className="flex flex-wrap items-center gap-6 content-start">
							{cardFilter.Creation && (
								<StyledItem>
									<CreationdatePagesSmallIcon size={14} />
									{differenceInYears > 0 ? (
										<p className="text-12 font-medium text-[#999999]  pt-1">
											{differenceInYears} {differenceInYears > 1 ? 'years' : 'year'}
										</p>
									) : differenceMonths > 0 ? (
										<p className="text-12 font-medium text-[#999999]  pt-1">
											{differenceMonths} {differenceMonths > 1 ? 'month' : 'months'}
										</p>
									) : differenceInDays > 0 ? (
										<p className="text-12 font-medium text-[#999999]  pt-1">
											{differenceInDays} {differenceInDays > 1 ? 'days' : 'day'}
										</p>
									) : (
										<p></p>
									)}
								</StyledItem>
							)}
							{cardFilter.Facebook && cardData?.pageLikes !== 0 && (
								<StyledItem>
									<FacebookIcon />
									<p className="text-12 font-medium text-[#999999] pt-1">{formatNumber(cardData?.pageLikes || 0)}</p>
								</StyledItem>
							)}
							{cardFilter.Instagram && cardData?.pageIgFollowers !== 0 && (
								<StyledItem>
									<InstagramIcon size="14" />
									<p className="text-12 font-medium text-[#999999] pt-1">{formatNumber(cardData?.pageIgFollowers || 0)}</p>
								</StyledItem>
							)}
						</Box>
					</Box>
				</Box>
			</StyledTooltip>
		</>
	);
}
