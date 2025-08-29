import React, {useState, useEffect, useRef} from 'react';
import {Box, useMediaQuery, useTheme, styled, Button, Typography, Divider} from '@mui/material';
import {ArrowForwardIcon, DisplayFormatIcon, TeamIcon, GoBackIcon, InfoIcon, CloseIcon} from 'app/shared-components/svgs';
import {HoverMenu, StyledMenuItem, StyledScrollBox} from 'app/shared-components/StyleMenuComponents';
import StyledCheckBox from 'app/shared-components/StyledCheckbox';
import {useDispatch, useSelector} from 'react-redux';
import {selectAdsFilters, setDisplayFormatFilter, setAdvancedFilter, setAdvancedScopeFilter} from '../../../store/filterSlice';
import {ThemeColor} from '../util';
import StyledHoverMenu from 'app/shared-components/StyledHoverMenu';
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

const FormatMenuItem = ({format, disabled, isAdvanced, displayFormat, advancedDisplayFormats, dispatchScope}) => {
	const dispatch = useDispatch();
	return (
		<StyledMenuItem
			className={`flex items-center justify-between h-32 ${disabled ? 'opacity-80' : ''}`}
			onClick={() => !isAdvanced && !disabled && dispatch(setDisplayFormatFilter(format.value))}
		>
			<Box className="flex items-center space-x-12">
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

const MenuCard = ({is_advanced = false}) => {
	const {displayFormat, advancedDisplayFormats} = useSelector(selectAdsFilters);

	const [isAdvanced, setIsAdvanced] = useState(is_advanced);
	const [isShowHint, setIsShowHint] = useState(true);
	const [isAnySel, setIsAnySel] = useState(advancedDisplayFormats?.filterScope === 'any_added');
	const [isAllSel, setIsAllSel] = useState(advancedDisplayFormats?.filterScope === 'all_added');
	const [isOnlySel, setIsOnlySel] = useState(advancedDisplayFormats?.filterScope === 'only_added');
	const dispatch = useDispatch();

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

	const theme = useTheme();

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

	const {subModel} = useSelector(selectUserProps);

	return isAdvanced ? (
		<Box style={{maxWidth: 336}}>
			<StyledBox className="flex p-4 cursor-pointer">
				<StyledButton
					className="flex items-center justify-start w-full sm:h-72 border-b-1 px-8 py-6"
					startIcon={
						<StyledBackIcon>
							<GoBackIcon />
						</StyledBackIcon>
					}
					endIcon={
						isV1User() ? (
							<ComingSoonTooltip disabled={isV1User()} text="Exclusive to the pro plan, but as a veteran user, it's available to you.">
								<StyledBackIcon>
									<InfoIcon />
								</StyledBackIcon>
							</ComingSoonTooltip>
						) : null
					}
					onClick={() => setIsAdvanced((prev) => !prev)}
					sx={{padding: 0}}
				>
					<Typography className="font-medium text-14" color="text.primary_30">
						Back to simple filters
					</Typography>
				</StyledButton>
			</StyledBox>
			<Divider />
			<Box className="p-12">
				<Box className={`flex items-center justify-between`}>
					<Typography className="text-10" color="text.secondary">
						<span>Matching criteria of</span>
					</Typography>
				</Box>
				<Box className="flex items-center justify-between gap-4 mt-4">
					<Button
						variant="contained"
						className=""
						sx={btnStyle(isAnySel)}
						onClick={() => {
							if (isLimitedAdvancedFilter(subModel)) {
								handleShowAlert();
								return;
							}
							setIsAllSel(false);
							setIsOnlySel(false);
							setIsAnySel(true);
							if (advancedDisplayFormats.displayFormats?.length > 0) {
								dispatch(
									setAdvancedScopeFilter({
										name: 'advancedDisplayFormats',
										value: 'any_added',
									}),
								);
							}
						}}
					>
						Any selection
					</Button>
					<Button
						variant="contained"
						className=""
						sx={btnStyle(isAllSel)}
						onClick={() => {
							if (isLimitedAdvancedFilter(subModel)) {
								handleShowAlert();
								return;
							}
							setIsAnySel(false);
							setIsOnlySel(false);
							setIsAllSel(true);
							if (advancedDisplayFormats.displayFormats?.length > 0) {
								dispatch(
									setAdvancedScopeFilter({
										name: 'advancedDisplayFormats',
										value: 'all_added',
									}),
								);
							}
						}}
					>
						All selection
					</Button>
					<Button
						variant="contained"
						className=""
						sx={btnStyle(isOnlySel)}
						onClick={() => {
							if (isLimitedAdvancedFilter(subModel)) {
								handleShowAlert();
								return;
							}
							setIsAnySel(false);
							setIsAllSel(false);
							setIsOnlySel(true);
							if (advancedDisplayFormats.displayFormats?.length > 0) {
								dispatch(
									setAdvancedScopeFilter({
										name: 'advancedDisplayFormats',
										value: 'only_added',
									}),
								);
							}
						}}
					>
						Only selection
					</Button>
				</Box>
			</Box>
			{isShowHint && (
				<Box
					className="flex items-start justify-between px-12 py-8 whitespace-normal"
					sx={{
						backgroundColor: theme.palette.primary.main,
						marginLeft: '-4px',
						marginRight: '-4px',
					}}
				>
					<Box className="flex items-start mr-8">
						<Box>
							<InfoIcon size="15" stroke={theme.palette.text.primary_30} />
						</Box>
						<Box className="pl-4">
							<Typography className="text-12" color="text.secondary">
								Choose Include to display selected values in results, or Exclude to hide them from results
							</Typography>
						</Box>
					</Box>
					<Box onClick={() => setIsShowHint(false)} className="cursor-pointer">
						<CloseIcon stroke={theme.palette.text.primary_30} />
					</Box>
				</Box>
			)}
			<Box className="p-4">
				<Box className={`flex items-center justify-between h-20 px-8 pt-8 pb-4`}>
					<Box>
						<Typography className="text-10" color="text.secondary">
							<span>Advanced filters</span>
						</Typography>
					</Box>
					<Box className="flex justify-between">
						<Typography className="px-4 text-10" color="text.secondary">
							<span>Include</span>
						</Typography>
						<Typography className="px-4 text-10" color="text.secondary">
							<span>Exclude</span>
						</Typography>
					</Box>
				</Box>

				<Box onClick={() => isAdvanced && isLimitedAdvancedFilter(subModel) && dispatch(setShowUpgradePlanModal(true))}>
					{formatList.map((format, key) => (
						<FormatMenuItem
							format={format}
							key={key}
							displayFormat={displayFormat}
							isAdvanced={isAdvanced}
							advancedDisplayFormats={advancedDisplayFormats.displayFormats}
							disabled={isLimitedAdvancedFilter(subModel)}
							dispatchScope={dispatchScope}
						/>
					))}
				</Box>
			</Box>
		</Box>
	) : (
		<Box>
			<StyledBox className="flex p-4 cursor-pointer">
				<StyledButton
					className="flex items-center justify-start w-full sm:h-72 border-b-1 py-6 px-8"
					startIcon={
						<StyledBackIcon>
							<TeamIcon />
						</StyledBackIcon>
					}
					onClick={() => setIsAdvanced((prev) => !prev)}
					sx={{padding: 0}}
				>
					<Typography className="font-medium text-14" color="#50CD89">
						Go to Advanced filters
					</Typography>
				</StyledButton>
			</StyledBox>
			<Divider />

			<Box className="p-4">
				{formatList.map((format, key) => (
					<FormatMenuItem format={format} key={key} displayFormat={displayFormat} />
				))}
			</Box>
		</Box>
	);
};

export const DisplayFormatMenu = ({open, handleClose, anchorEl, parentMenuItemRef, ...props}) => {
	return <HoverMenu {...{open, handleClose, anchorEl, parentMenuItemRef, ...props}} MenuCard={() => <MenuCard />} />;
};

const DisplayFormatFilter = React.memo(({active = false}) => {
	const {displayFormat} = useSelector(selectAdsFilters);
	const theme = useTheme();
	const [open, setOpen] = useState(false);
	const [displayFormatStyle, setDisplayFormatStyle] = useState('left-[-16px] sm:left-[266px]');

	const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
	const displayFormatFilterRef = useRef(null);

	const handleTooltipOpen = () => {
		setOpen(true);
	};

	const handleTooltipClose = () => {
		setOpen(false);
	};

	const handleHover = () => {
		const displayFormatFilterRect = displayFormatFilterRef.current.getBoundingClientRect();
		const windowWidth = window.innerWidth;

		if (windowWidth - displayFormatFilterRect.right < 300) {
			setDisplayFormatStyle('right-[-16px] sm:right-[266px]');
		} else {
			setDisplayFormatStyle('left-[-16px] sm:left-[266px]');
		}
	};

	return (
		<Box className="group" ref={displayFormatFilterRef}>
			<StyledMenuItem
				className="flex items-center justify-between"
				id="format-list-menu"
				aria-haspopup="true"
				onClick={handleTooltipOpen}
				onMouseEnter={handleHover}
			>
				<Box className="flex items-center justify-between w-full">
					<Box className="flex items-center space-x-10 font-medium">
						<span className="flex items-center justify-center w-20 h-20 relative">
							<StyledIcon active={active}>
								<DisplayFormatIcon stroke={ThemeColor('primary')} />
							</StyledIcon>
						</span>
						<span>Display Format</span>
					</Box>
					<Box className="mx-8">
						<ArrowForwardIcon />
					</Box>
				</Box>
				<StyledScrollBox
					className={`${displayFormatStyle} top-[32px] sm:top-[-12px] pt-[4px] w-0 group-hover:w-max scale-95 group-hover:scale-100 opacity-0 group-hover:opacity-100 transition-all overflow-hidden`}
				>
					<Box className="menu-card group-hover:p-[4px_8px] group-hover:m-[4px_4px_2px] border dark:border-transparent min-w-[298px]">
						<Box className="menu-body">
							<MenuCard />
						</Box>
					</Box>
				</StyledScrollBox>
			</StyledMenuItem>
		</Box>
	);
});

export default DisplayFormatFilter;
