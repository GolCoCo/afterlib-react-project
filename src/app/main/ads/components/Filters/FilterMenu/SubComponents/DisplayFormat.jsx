import React, { useEffect, useState } from 'react';
import {useDispatch, useSelector} from 'react-redux';
import { Box, Typography, Popover, styled, Divider } from '@mui/material';
import {
    DisplayFormatIcon,
    ResetIcon,
    ConfirmIcon,
} from 'app/shared-components/svgs';
import { StyledMenuItem } from 'app/shared-components/StyleMenuComponents';
import StyledCheckBox from 'app/shared-components/StyledCheckbox';
import {selectAdsFilters, setNewDisplayFormatFilter, setAdvancedFilter, setAdvancedScopeFilter} from '../../../../store/filterSlice';
import FilterSubMenuItem from 'app/shared-components/Filters/FilterSubMenuItem';
import {selectUserProps} from 'app/store/userSlice';
import {isLimitedAdvancedFilter, isV1User} from 'app/utils/index';
import StyledIcon from 'app/shared-components/StyledIcon';
import StyledBackIcon from 'app/shared-components/StyledBackIcon';
import StyledButton from 'app/shared-components/StyledAdvancedFilterButton';
import StyledBox from 'app/shared-components/StyledPaletteBox';

const formatList = [
	{
		id: 1,
		value: 'video',
		label: 'Video',
	},
	{
		id: 2,
		value: 'image',
		label: 'Image',
	},
	{
		id: 3,
		value: 'carousel',
		label: 'Carousel',
	},
	{
		id: 4,
		value: 'dco',
		label: 'Dynamic Creative',
	},
	// {
	//   id: 5,
	//   value: "multi_images",
	//   label: "Multi Images",
	// },
	{
		id: 6,
		value: 'multi_videos',
		label: 'Multi Videos',
	},
	{
		id: 7,
		value: 'multi_medias',
		label: 'Multi Medias',
	},
];

const FormatMenuItem = ({format, disabled, isAdvanced, displayFormat, advancedDisplayFormats, dispatchScope, updateList={updateList}}) => {
	const dispatch = useDispatch();
	return (
		<StyledMenuItem
			className={`flex items-center justify-between h-32 ${disabled ? 'opacity-80' : ''} w-[260px] py-6 pl-8`}
			onClick={() => !isAdvanced && !disabled && updateList(format.value)}
		>
			<Box className="flex items-center space-x-12" color="background.bg_color">
				<span>{format.label}</span>
			</Box>
			{isAdvanced ? (
				<Box className={`flex justify-between`}>
					<StyledCheckBox
						checked={advancedDisplayFormats.some((val) => val[0] === format.value && val[1] === 'include')}
						onChange={() => {
							if (!disabled) {
								dispatch(
									setAdvancedFilter({
										name: 'advancedDisplayFormats',
										subname: 'displayFormats',
										value: [format.value, 'include'],
									}),
								);
								dispatchScope();
							}
						}}
						className="px-9 min-w-40"
					/>

					<StyledCheckBox
						checked={advancedDisplayFormats.some((val) => val[0] === format.value && val[1] === 'exclude')}
						onChange={() => {
							if (!disabled) {
								dispatch(
									setAdvancedFilter({
										name: 'advancedDisplayFormats',
										subname: 'displayFormats',
										value: [format.value, 'exclude'],
									}),
								);
								dispatchScope();
							}
						}}
						className="px-9 min-w-40"
					/>
				</Box>
			) : (
				<Box>
					<StyledCheckBox checked={displayFormat.some((val) => val === format.value)} />
				</Box>
			)}
		</StyledMenuItem>
	);
};

export default function DisplayFormat({is_advanced = false}) {
    const dispatch = useDispatch();
    const {displayFormat, advancedDisplayFormats} = useSelector(selectAdsFilters);
    const [states, setStates] = useState(displayFormat);
    const [anchorEl, setAnchorEl] = useState(null);
    const open = Boolean(anchorEl);
    const [menuText, setMenuText] = useState("Display format");

    const [isAdvanced, setIsAdvanced] = useState(is_advanced);
	const [isShowHint, setIsShowHint] = useState(true);
	const [isAnySel, setIsAnySel] = useState(advancedDisplayFormats?.filterScope === 'any_added');
	const [isAllSel, setIsAllSel] = useState(advancedDisplayFormats?.filterScope === 'all_added');
	const [isOnlySel, setIsOnlySel] = useState(advancedDisplayFormats?.filterScope === 'only_added');
    const {subModel} = useSelector(selectUserProps);

    const handlePopoverOpen = (event) => {
        setStates(displayFormat);
        setAnchorEl(event.currentTarget);
    };

    const handlePopoverClose = () => {
        setAnchorEl(null);
    };

    const handleReset = () => {
        dispatch(setNewDisplayFormatFilter([]));
        handlePopoverClose();
    };

    const handleConfirm = () => {
        dispatch(setNewDisplayFormatFilter(states));
        handlePopoverClose();
    };

    const updateList = (item) => {
        let temp = [...states];
        const index = temp.indexOf(item);
        if (index === -1) {
            temp.push(item);
        } else {
            temp.splice(index, 1);
        }
        setStates(temp);
    };

    const dispatchScope = () => {
		let value = 'any_added';
		if (isAllSel) value = 'all_added';
		if (isOnlySel) value = 'only_added';
		dispatch(
			setAdvancedScopeFilter({
				name: 'advancedDisplayFormats',
				value: value,
			}),
		);
	};

    const btnStyle = (option) => {
		return {
			padding: '6px 8px',
			flex: '1 0 0',
			'&:hover, &:focus, &:active': {
				backgroundColor: option ? theme.palette.primary.contrastText : theme.palette.primary.main,
				color: option ? theme.palette.primary.main : theme.palette.primary.contrastText,
			},
			backgroundColor: option ? theme.palette.primary.contrastText : theme.palette.primary.main,
			color: option ? theme.palette.primary.main : theme.palette.primary.contrastText,
		};
	};

    const handleShowAlert = () => {
		dispatch(setShowUpgradePlanModal(true));
	};

    useEffect(() => {
        if(displayFormat.length > 0) {
            setMenuText(`Display format (${displayFormat.length})`);
        } else {
            setMenuText(`Display format`);
        }
    }, [displayFormat]);

	return (
        <>
            <Box
                aria-owns={open ? 'mouse-over-popover' : undefined}
                aria-haspopup="true"
                onMouseEnter={handlePopoverOpen}
                onMouseLeave={handlePopoverClose}
            >
                <FilterSubMenuItem IconComponent={DisplayFormatIcon} text={menuText} isPopover={open} />
            </Box>
            <Popover
                id="mouse-over-popover"
                open={open}
                anchorEl={anchorEl}
                anchorOrigin={{
                    vertical: 'top',
                    horizontal: 'right',
                }}
                className='cursor-pointer'
                onClose={handlePopoverClose}
                sx={{
                    '& .MuiPaper-elevation': {
                        position: "relative !important",
                        maxWidth: "unset",
                        marginLeft: "15px"
                    }
                }}
            >
                <Box className="p-4">
                    {formatList.map((format, key) => (
                        <FormatMenuItem format={format} key={key} displayFormat={states} updateList={updateList} />
                    ))}
                </Box>
                <Divider />
                <Box className="flex items-center justify-between p-6" sx={{ background: "#F5F5F5" }}>
                    <Box 
                        className="flex items-center space-x-4 p-4" 
                        sx={{
                            '&:hover': {
                                background: "white",
                                borderRadius: "4px",
                                border: "1px solid #BFBFBF"
                            }
                        }}
                        onClick={handleReset}
                    >
                        <ResetIcon stroke='#242424' width='10' height='12' />
                        <Typography className='text-10 font-medium' color="#3D3D3D">
                            Reset
                        </Typography>
                    </Box>
                    <Box 
                        className="flex items-center space-x-4 p-4" 
                        sx={{
                            '&:hover': {
                                background: "white",
                                borderRadius: "4px",
                                border: "1px solid #BFBFBF"
                            }
                        }}
                        onClick={handleConfirm}
                    >
                        <ConfirmIcon stroke='#242424' width='9' height='10' />
                        <Typography className='text-10 font-medium' color="#3D3D3D">
                            Confirm
                        </Typography>
                    </Box>
                </Box>
            </Popover>
        </>
	);
}