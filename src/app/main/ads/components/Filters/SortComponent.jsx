import React, {useEffect, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {useTheme} from '@mui/material/styles';
import {Box, Button, Divider, Typography, MenuItem, Popover, styled, Switch} from '@mui/material';
import {StyledMenuItem} from 'app/shared-components/StyleMenuComponents';
import {
    AudienceReachIcon,
	BoldTickIcon,
    CurrentProgressionIcon,
    DuplicationIcon,
	GrowDownIcon,
	EuropeIconReach,
    PerformanceIcon,
    RocketIcon,
    TimePeriodIcon
} from 'app/shared-components/svgs';
import {
	selectAdsFilters,
	setSortBy,
	setSortDirection,
} from '../../store/filterSlice';
import {selectAdsState} from '../../store/adsSlice';
import {isDarkMode} from 'app/utils/index';

const sortByList = [
	{
		label: 'Active ads',
		value: 'ad_duplicates',
	},
	{
		label: 'Active ads percentage change',
		value: 'moved_percentage',
	},
	{
		label: 'Reach',
		value: 'audience_reach',
	},
	{
		label: 'Reach percentage change',
		value: 'reach_change_all',
	},
	{
		label: 'Trending',
		value: 'ad_trendFactor',
	},
	{
		label: 'Performance',
		value: 'ad_performance',
	},
	{
		label: 'Creation date',
		value: 'ad_date',
	},
];

const StyledPopover = styled(Popover)(({theme}) => ({
	zIndex: 1500,
	'& .MuiPopover-root': {
		width: 'fit-content',
	},
	'& .MuiPaper-root': {
		padding: '4px',
		minWidth: '290px',
		maxWidth: '290px',
	},
	'& .caption': {
		color: '#AAA',
	},
	'& .menu-item-hover': {
		marginLeft: -8,
		marginRight: -8,
		paddingLeft: 8,
		paddingRight: 8,
	},
	'& .menu-item-hover.hide-item': {
		marginLeft: 0,
		marginRight: 0,
		paddingLeft: 10,
		paddingRight: 10,
	},
	'& .menu-item-hover:hover': {
		background: theme.palette.text.primary_10,
	},
}));

export default function SortComponent() {
	const dispatch = useDispatch();
	const theme = useTheme();
	const { showEuropeFilter } = useSelector(selectAdsState);
	const {sortDirection, sortBy, favoritesOnly, hiddenAdsOnly, rowsPerPage, pageVariety} = useSelector(selectAdsFilters);
    const [IconComponent, setIconComponent] = useState(() => DuplicationIcon);

	// favorite only (recently added sort field)
	const recentlyAddedSortField = 'recent_favorite';

	// sort by states
	const [sortByanchorEl, setSortByAnchorEl] = useState(null);

	const handleSortByClick = (event) => {
		setSortByAnchorEl(event.currentTarget);
	};
	const handleSortByClose = () => {
		setSortByAnchorEl(null);
	};

	// page size open flag
	const sortByOpen = Boolean(sortByanchorEl);

	const StyledOrderButton = styled(Button)(({theme}) => ({
		fontSize: 12,
		fontWeight: 500,
		height: 28,
		color: theme.palette.text.primary,
		background: theme.palette.background.bg_5,
		'&.selected': {
			color: theme.palette.text.primary_0,
			background: theme.palette.text.primary,
		},
	}));

	const onClickOrder = (direction) => {
		dispatch(setSortDirection(direction));
		handleSortByClose();
	};

	let showSortByList = sortByList;
	if (favoritesOnly) {
		showSortByList = [
			{
				label: 'Recently Added',
				value: recentlyAddedSortField,
			},
		].concat(sortByList);
	}

    useEffect(() => {
        if(sortBy === "ad_duplicates") {
            setIconComponent(() => DuplicationIcon);
        } else if(sortBy === "moved_percentage" || sortBy === "reach_change_all") {
            setIconComponent(() => CurrentProgressionIcon);
        } else if(sortBy === "audience_reach") {
            setIconComponent(() => AudienceReachIcon);
        } else if(sortBy === "ad_trendFactor") {
            setIconComponent(() => RocketIcon);
        } else if(sortBy === "ad_performance") {
            setIconComponent(() => PerformanceIcon);
        } else if(sortBy === "ad_date") {
            setIconComponent(() => TimePeriodIcon);
        }
    }, [sortBy]);

	return (
        <>
			{!hiddenAdsOnly && (
		        <Box 
                    className="border rounded-8 py-2 pl-8 pr-4 mt-7"
                    sx={{ 
                        background: theme.palette.background.paper,
                        ...(isDarkMode() && { borderColor: "#FFFFFF" }),
                    }}
                >
                    <Box className="flex items-center space-x-8 cursor-pointer" onClick={handleSortByClick}>
                        <GrowDownIcon stroke={ isDarkMode() ? "#FFFFFF" : '#3D3D3D'}/>
                        <Typography
                            color="text.primary"
                            variant="body2"
                            className="text-12 flex items-center font-medium space-x-4 !mt-0 hover:underline underline-offset-2"
                        >
                            Sorting
                        </Typography>
                        <Box 
                            className="flex items-center space-x-4 border rounded-4 p-4" 
                            sx={{ 
                                ...(!isDarkMode() && { background: "#F5F5F5" }),
                                ...(isDarkMode() && { borderColor: "#FFFFFF" }),
                            }}
                        >
                            <IconComponent size={12} stroke={ isDarkMode() ? "#FFFFFF" : '#3D3D3D'} />
                            <Typography
                                color="text.primary"
                                variant="body2"
                                className="text-12 flex items-center font-medium space-x-4 !mt-0 hover:underline underline-offset-2"
                            >
                                {showSortByList.find((val) => val.value === sortBy)?.label}
                            </Typography>
                        </Box>
                    </Box>
                    <StyledPopover
                        id="mouse-over-popover"
                        open={sortByOpen}
                        anchorEl={sortByanchorEl}
                        onClose={handleSortByClose}
                        // classes={{ paper: "!min-w-160" }}
                        style={{width: 100}}
                        anchorOrigin={{
                            vertical: 'bottom',
                            horizontal: 'center',
                        }}
                        transformOrigin={{
                            vertical: 'top',
                            horizontal: 'center',
                        }}
                    >
                        <Box className="p-8">
                            <Typography className="mb-4 text-10" color="text.primary">
                                Sort results from
                            </Typography>
                            <Box className="flex gap-4">
                                <StyledOrderButton className={`flex-1 ${sortDirection === 'desc' ? 'selected' : ''}`} onClick={() => onClickOrder('desc')}>
                                    High to low
                                </StyledOrderButton>
                                <StyledOrderButton className={`flex-1 ${sortDirection === 'asc' ? 'selected' : ''}`} onClick={() => onClickOrder('asc')}>
                                    Low to high
                                </StyledOrderButton>
                            </Box>
                        </Box>
                        <Divider className="mb-4 -mx-4" />
                        {showSortByList.map((sortProps, key) => {
                            if (!showEuropeFilter && sortProps.value.toLowerCase().indexOf('reach') >= 0)
                                return <MenuItem key={key} sx={{padding: 0}}></MenuItem>;
                            return (
                                <StyledMenuItem
                                    key={key}
                                    className="flex items-center px-8 py-6"
                                    onClick={() => {
                                        dispatch(setSortBy(sortProps.value));
                                        handleSortByClose();
                                    }}
                                >
                                    <Box className="flex items-center justify-between w-full">
                                        <Box className="flex items-center">
                                            {sortProps.value.toLowerCase().indexOf('reach') >= 0 && (
                                                <Box className="mr-6">
                                                    <EuropeIconReach />
                                                </Box>
                                            )}
                                            <Typography className="flex font-medium text-14">{sortProps.label}</Typography>
                                        </Box>
                                        <Box>{sortBy === sortProps.value && <BoldTickIcon />}</Box>
                                    </Box>
                                </StyledMenuItem>
                            );
                        })}
                    </StyledPopover>
                </Box>
            )}
        </>
	);
}