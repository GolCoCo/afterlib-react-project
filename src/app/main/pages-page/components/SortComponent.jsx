import React, {useEffect, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {useTheme} from '@mui/material/styles';
import {Box, Button, Divider, Typography, MenuItem, Popover, styled, Switch} from '@mui/material';
import {StyledMenu, StyledMenuItem} from 'app/shared-components/StyleMenuComponents';
import StyledTooltip, {ComingSoonTooltip} from 'app/shared-components/StyledTooltip';
import {
	AudienceReachIcon,
	BoldTickIcon,
	CurrentProgressionIcon,
	DuplicationIcon,
	GrowDownIcon,
	PerformanceIcon,
	RocketIcon,
	TimePeriodIcon,
	GrowUpIcon,
	UpArrowIcon,
	DownArrowIcon,
	EuropeIcon,
	HelpIcon,
	PercentageChangeIcon,
	PageEuropeanIcon,
} from 'app/shared-components/svgs';
import {setSortBy, setSortDirection} from '../store/filterSlice';
import {selectPagesData} from '../store/pagesSlice';
import {isDarkMode} from 'app/utils/index';
import {selectAdsFilters} from '../../ads/store/filterSlice';

const sortAllByList = [
	{
		label: 'Active Ads',
		value: 'adsTotalDuplicates',
		direction: 'asc',
	},
	{
		label: 'Active Ads',
		value: 'adsTotalDuplicates',
		direction: 'desc',
		hasDivider: true,
	},
	{
		label: 'Trending',
		value: 'trendFactor',
		direction: 'asc',
	},
	{
		label: 'Trending',
		value: 'trendFactor',
		direction: 'desc',
		hasDivider: true,
	},
	{
		label: 'Performance',
		value: 'performance',
		direction: 'asc',
	},
	{
		label: 'Performance',
		value: 'performance',
		direction: 'desc',
		hasDivider: true,
	},
	{
		label: 'Percentage Change',
		value: 'audienceReachChange7',
		direction: 'asc',
	},
	{
		label: 'Percentage Change',
		value: 'audienceReachChange7',
		direction: 'desc',
		hasDivider: true,
	},
	{
		label: 'EU reach',
		value: 'audience_reach',
		direction: 'asc',
	},
	{
		label: 'EU reach',
		value: 'audience_reach',
		direction: 'desc',
		hasDivider: true,
	},
	{
		label: 'Creation Date',
		value: 'pageCreatedAt',
		direction: 'asc',
	},
	{
		label: 'Creation Date',
		value: 'pageCreatedAt',
		direction: 'desc',
	},
];

export default function SortComponent() {
	const dispatch = useDispatch();
	const theme = useTheme();
	const {showEuropeFilter} = useSelector(selectPagesData);
	const [IconComponent, setIconComponent] = useState(() => DuplicationIcon);

	const adsFilters = useSelector(selectAdsFilters);
	const {sortBy, sortDirection} = adsFilters;

	const [tempSortBy, setTempSortBy] = useState('');
	const [tempSortDirection, setTempSortDirection] = useState('asc');

	// sort by states
	const [sortByanchorEl, setSortByAnchorEl] = useState(null);

	const handleSortByClick = (event) => {
		setSortByAnchorEl(event.currentTarget);
	};
	const handleSortByClose = () => {
		setSortByAnchorEl(null);
	};

	const sortByOpen = Boolean(sortByanchorEl);

	useEffect(() => {
		if (tempSortBy === 'adsTotalDuplicates') {
			setIconComponent(() => DuplicationIcon);
		} else if (tempSortBy === 'trendFactor') {
			setIconComponent(() => RocketIcon);
		} else if (tempSortBy === 'audienceReachChange7') {
			setIconComponent(() => PercentageChangeIcon);
		} else if (tempSortBy === 'audience_reach') {
			setIconComponent(() => PageEuropeanIcon);
		} else if (tempSortBy === 'performance') {
			setIconComponent(() => PerformanceIcon);
		} else if (tempSortBy === 'pageCreatedAt') {
			setIconComponent(() => TimePeriodIcon);
		}
	}, [tempSortBy]);

	return (
		<>
			<Box
				className="flex items-center rounded-8 gap-8 mt-1 py-4 p-8 max-h-[3.2rem]"
				sx={{
					border: '1.5px solid #BFBFBF',
					background: theme.palette.background.paper,
					...(isDarkMode() && {borderColor: '#FFFFFF'}),
				}}
				onClick={handleSortByClick}
			>
				<Box className="flex items-center space-x-8 cursor-pointer pl-4" onClick={handleSortByClick}>
					{tempSortDirection !== 'asc' ? (
						<GrowDownIcon stroke={isDarkMode() ? '#FFFFFF' : '#3D3D3D'} />
					) : (
						<GrowUpIcon stroke={isDarkMode() ? '#FFFFFF' : '#3D3D3D'} />
					)}

					<Typography
						color="text.primary"
						variant="body2"
						className="text-12 flex items-center font-medium space-x-4 !mt-0 hover:underline underline-offset-2"
					>
						Sorting
					</Typography>
					{tempSortBy !== '' && (
						<Box
							className="flex items-center border rounded-4 p-4 relative left-6 gap-2"
							sx={{
								...(!isDarkMode() && {background: '#F5F5F5'}),
								...(isDarkMode() && {borderColor: '#FFFFFF'}),
							}}
						>
							<IconComponent size={12} stroke={isDarkMode() ? '#FFFFFF' : '#3D3D3D'} />
							<Typography
								color="text.primary"
								variant="body2"
								className="text-12 flex items-center font-medium space-x-4 !mt-0 hover:underline underline-offset-2"
							>
								{sortAllByList.find((val) => val.value === tempSortBy)?.label}
							</Typography>
						</Box>
					)}
				</Box>
			</Box>
			<StyledMenu
				id={'simple-popover'}
				open={sortByOpen}
				anchorEl={sortByanchorEl}
				onClose={handleSortByClose}
				// classes={{ paper: "!min-w-160" }}
				style={{width: 100}}
				anchorOrigin={{
					vertical: 'bottom',
					horizontal: 'left',
				}}
			>
				{sortAllByList.map((sortProps, key) => {
					if (!showEuropeFilter && sortProps.label.toLowerCase().indexOf('audience') >= 0) return <span key={key}></span>;

					const isComingSoon = false;
					const evtProps = isComingSoon
						? {}
						: {
								onClick: () => {
									dispatch(setSortBy(sortProps.value));
									setTempSortBy(sortProps.value);
									dispatch(setSortDirection(sortProps.direction));
									setTempSortDirection(sortProps.direction);
									handleSortByClose();
								},
						  };

					return (
						<span key={key}>
							<StyledMenuItem key={key} className={'flex items-center px-8 ' + (isComingSoon ? 'disabled' : '')} {...evtProps}>
								<ComingSoonTooltip disabled={isComingSoon}>
									<Box className="flex items-center justify-between w-full">
										<Box className="flex items-center">
											<Box className="w-20 h-20">{sortProps.direction === 'desc' ? <DownArrowIcon /> : <UpArrowIcon />}</Box>
											<Typography className="mt-4 ml-8 font-medium text-14">{sortProps.label}</Typography>
											{sortProps.value.toLowerCase().indexOf('audience') >= 0 && (
												<StyledTooltip
													title={
														<Box
															className="flex flex-col"
															sx={{
																width: 282,
																padding: '12px 8px 8px 12px',
																borderRadius: '6px',
															}}
														>
															<span className="flex justify-center w-20 h-20">
																<EuropeIcon />
															</span>
															<span
																className="pr-12 font-normal text-12"
																style={{
																	wordWrap: 'break-word',
																	whiteSpace: 'normal',
																}}
															>
																This filter shows ads that have any kind of activity in European Union countries.
															</span>
														</Box>
													}
													placement="bottom-start"
												>
													<Box className="mt-2 ml-4">
														<HelpIcon />
													</Box>
												</StyledTooltip>
											)}
										</Box>
										<Box>{tempSortBy === sortProps.value && tempSortDirection === sortProps.direction && <BoldTickIcon />}</Box>
									</Box>
								</ComingSoonTooltip>
							</StyledMenuItem>
							{sortProps.hasDivider && <Divider className="!m-0" />}
						</span>
					);
				})}
			</StyledMenu>
		</>
	);
}
