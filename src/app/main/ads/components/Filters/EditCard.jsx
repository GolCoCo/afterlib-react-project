import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Box, styled, Typography, Divider, useTheme, Button } from '@mui/material';
import { EditIcon } from 'app/shared-components/svgs';
import {
    AudienceReachIcon,
    AudienceReachSpendIcon,
    ItemCheckedIcon,
    ItemUncheckedIcon,
	DuplicationIcon,
	FlagIcon,
	LanguageIcon,
	PerformanceIcon,
	RocketIcon,
	TimePeriodIcon,
    ImageIcon,
    PageIcon,
    CheckIcon
} from 'app/shared-components/svgs';
import { selectAdsState, setCardComponentStatus } from '../../store/adsSlice';
import {StyledMenu} from 'app/shared-components/StyleMenuComponents';
import {isDarkMode} from 'app/utils/index';

const EditCardComponent = () => {
    const dispatch = useDispatch();
    const { cardComponentStatus } = useSelector(selectAdsState);
    const [checkedFilters, setCheckedFilters] = useState([]);
    const [anchorEl, setAnchorEl] = useState(null);
	const open = Boolean(anchorEl);

    const itemList = [
        {
            key: 'active ads',
            icon: DuplicationIcon,
            title: 'Active ads',
            statusField: 'showActiveAds',
        },
        {
            key: 'creation date',
            icon: TimePeriodIcon,
            title: 'Creation date',
            statusField: 'showCreationDate',
        },
        {
            key: 'audience reach',
            icon: AudienceReachIcon,
            title: 'Audience reach',
            statusField: 'showAudienceReach',
        },
        {
            key: 'estimated ad spent',
            icon: AudienceReachSpendIcon,
            title: 'Estimated ad spent',
            statusField: 'showEstimatedAdSpent',
        },
        {
            key: 'country',
            icon: FlagIcon,
            title: 'Countries',
            statusField: 'showCountries',
        },
        {
            key: 'media',
            icon: ImageIcon,
            title: 'Media',
            statusField: 'showMedia',
        },
        {
            key: 'efficiency',
            icon: PerformanceIcon,
            title: 'Efficiency',
            statusField: 'showEfficiency',
        },
        {
            key: 'trend',
            icon: RocketIcon,
            title: 'Trend',
            statusField: 'showTrend',
        },
        {
            key: 'page details',
            icon: PageIcon,
            title: 'Page details',
            statusField: 'showPageDetails',
        },
        {
            key: 'copywrite',
            icon: LanguageIcon,
            title: 'Copywrite',
            statusField: 'showCopywrite',
        },
    ];

    const onClickCheck = (filter) => {
		let newFilter = [...checkedFilters];
		if (checkedFilters.indexOf(filter.key) >= 0) {
			newFilter.splice(newFilter.indexOf(filter.key), 1);
		} else {
			newFilter.push(filter.key);
		}
		setCheckedFilters(newFilter);
	};
    const handleSave = () => {
        let temp = {...cardComponentStatus};
        itemList.forEach(filter => {
            let item = checkedFilters.find(i => i === filter.key);
            if(item) {
                temp[filter.statusField] = false;
            } else {
                temp[filter.statusField] = true;
            }
        });
        dispatch(setCardComponentStatus(temp));
        setAnchorEl(null);
    }

    const handleClick = (event) => {
		setAnchorEl(event.currentTarget);
	};
    const handleClose = () => {
		setAnchorEl(null);
	};
    
    const theme = useTheme();
    const StyledBox = styled(Box)(({theme}) => ({
        cursor: 'pointer',
        padding: '2px 4px',
        borderRadius: '4px',
        '&:hover': {
            background: isDarkMode() ? "#232335" : theme.palette.secondary.main,
            color: isDarkMode() ? "white" : "#242424",
            border: '1.5px solid #BFBFBF'
        },
        ...(isDarkMode() && { 
			color: "#242424"
		}),
        '&:hover svg path': {
            ...(isDarkMode() && { 
                stroke: "white"
            }),
        },
    }));
    const StyledTooltipBox = styled(Box)(({theme}) => ({
        color: isDarkMode() ? "white" : theme.palette.background.bg_color,
        '& .icon svg path': {
            stroke: isDarkMode() ? "white" : theme.palette.background.bg_color,
        },
        '& .checkbox svg rect': {
            fill: isDarkMode() ? "white" : "#242424",
        },
        '& .checkbox svg path': {
            stroke: isDarkMode() ? theme.palette.background.bg_color : "white",
        },
        '& .tooltip': {
            padding: '8px 8px 4px 8px',
        },
        '& .filter-item': {
            '& .moveable': {
                paddingTop: 6,
                marginTop: 4,
                marginLeft: 7,
            },
            '& .info': {
                padding: '6px 12px 6px 12px',
                '& .icon': {
                    marginRight: 8,
                },
                '& .icon.technology': {
                    paddingTop: 5,
                },
                '& .title': {
                    width: 200,
                    fontWeight: 500,
                    fontSize: 14,
                },
                '& .checkbox': {
                    paddingTop: 3,
                },
            },
            '&.eu-only': {
                borderTop: '1px solid #DCDCE5',
                borderBottom: '1px solid #DCDCE5',
                '& .sub-eu-only .title': {
                    fontSize: 12,
                },
            },
        },
    }));

    return (
        <Box>
            <Button 
                className='p-6 flex items-center border cursor-pointer rounded-8 mt-7' 
                onMouseOver={handleClick}
                aria-controls={open ? 'card-filter-menu' : undefined}
				aria-haspopup="true"
				aria-expanded={open ? 'true' : undefined}
                sx={{
                    '&:hover': {
                        border: '1.5px solid #BFBFBF'
                    },
                    ...(isDarkMode() && { borderColor: "#FFFFFF" }),
                }}
                variant="outlined"
            >
                <EditIcon stroke={isDarkMode() ? "#FFFFFF": "#242424"} />
                <Typography className='pl-4 text-12 font-medium'>
                    Edit Card
                </Typography>
            </Button>
            <StyledMenu
                id="card-filter-menu"
                anchorEl={anchorEl}
                open={open}
                onClose={handleClose}
                MenuListProps={{
                    'aria-labelledby': 'add-filter-button',
                }}
                className='mt-4'
            >
                <Box>
                    <Box className="flex items-center justify-between p-8 space-x-8" 
                        sx={{ 
                            background: "#F5F5F5",
                            borderTopRightRadius: '8px',
                            borderTopLeftRadius: '8px'
                        }}
                    >
                        <StyledBox className="text-10 font-medium" onClick={handleClose}>Cancel</StyledBox>
                        <StyledBox className="flex items-center" onClick={handleSave}>
                            <CheckIcon stroke="#242424" size={12} />
                            <Typography className="text-10 font-medium pl-2">Save</Typography>
                        </StyledBox>
                    </Box>
                    <Divider className='mb-4' />
                    <StyledTooltipBox>
                        {
                            itemList.map((filter, key) => {
                                const IconComponent = filter.icon;
                                return (
                                    <div
                                        className={'cursor-pointer filter-item ' + filter.key?.split(' ').join('-')}
                                        onClick={() => onClickCheck(filter)}
                                    >
                                        <Box key={key} className={'flex sub-' + filter.key?.split(' ').join('-')}>
                                            <Box className="flex items-center flex-1 info">
                                                <Box className={'icon ' + filter.key}>
                                                    <IconComponent size="14" />
                                                </Box>
                                                <div className="flex-1 title">{filter.title}</div>
                                                <Box className="checkbox">
                                                    {checkedFilters.indexOf(filter.key) < 0 && <ItemCheckedIcon />}
                                                    {checkedFilters.indexOf(filter.key) >= 0 && <ItemUncheckedIcon />}
                                                </Box>
                                            </Box>
                                        </Box>
                                    </div>
                                );
                            })}
                    </StyledTooltipBox>
                </Box>
            </StyledMenu>
        </Box>
    );
}

export default EditCardComponent;