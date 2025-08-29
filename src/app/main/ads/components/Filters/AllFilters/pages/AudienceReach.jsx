import React, {useEffect, useState, useRef} from 'react';
import {ArrowForwardIcon, ReachIcon} from 'app/shared-components/svgs';
import {HoverMenu, StyledMenuItem, StyledScrollBox} from 'app/shared-components/StyleMenuComponents';
import StyledSlider from 'app/shared-components/StyledSlider';
import {adsFilterInitialState, selectAdsFilters, setRangeFilter} from '../../../../store/filterSlice';
import {useDispatch, useSelector} from 'react-redux';
import {Box, Typography, useMediaQuery} from '@mui/material';
import StyledIcon from 'app/shared-components/StyledIcon';
import {makeKiroText} from 'app/utils';
import {useTheme} from '@mui/material/styles';
import StyledTooltip, {ComingSoonTooltip} from 'app/shared-components/StyledTooltip';
import StyledHoverMenu from 'app/shared-components/StyledHoverMenu';
import {getSliderPercentV, getSliderPercentValue, getSliderRealValue} from 'app/utils/index';

const MenuCard = () => {
	const {pageAudienceReach} = useSelector(selectAdsFilters);
	const dispatch = useDispatch();
	const [states, setStates] = useState(pageAudienceReach);
	const [values, setValues] = useState([]);
	useEffect(() => {
		setStates(pageAudienceReach);
	}, [pageAudienceReach]);
	useEffect(() => {
		setValues(
			getSliderRealValue(states, adsFilterInitialState.pageAudienceReach[0], adsFilterInitialState.pageAudienceReach[1], 5000, 1000000),
		);
	}, [states]);

	const handleSliderChange = (e, value, saveValue = false) => {
		let selectedValue = getSliderPercentValue(
			value,
			adsFilterInitialState.pageAudienceReach[0],
			adsFilterInitialState.pageAudienceReach[1],
			5000,
			1000000,
		);
		let updateValues = [states[0], states[1]];
		if (values[0] !== value[0]) {
			updateValues = [selectedValue[0], states[1]];
		} else if (values[1] !== value[1]) {
			updateValues = [states[0], selectedValue[1]];
		}
		setStates(updateValues);
		if (saveValue) {
			dispatch(setRangeFilter({name: 'pageAudienceReach', value: updateValues}));
		}
	};

	const showValuesLabel = (value) => {
		let ret = getSliderPercentV(value, adsFilterInitialState.pageAudienceReach[0], adsFilterInitialState.pageAudienceReach[1], 5000, 1000000);
		return <Box>{makeKiroText(ret, 0) + '' + (ret === adsFilterInitialState.pageAudienceReach[1] ? '+' : '')}</Box>;
	};

	return (
		<>
			<Typography color="text.primary" className="px-8 pt-10 font-medium text-14">
				Audience Reach
			</Typography>
			<Box className="px-16 pb-20">
				<StyledSlider
					min={adsFilterInitialState.pageAudienceReach[0]}
					max={adsFilterInitialState.pageAudienceReach[1]}
					inputVal={states}
					onChangeInputVal={(val) => {
						dispatch(setRangeFilter({name: 'pageAudienceReach', value: val}));
						setStates(val);
					}}
					value={values}
					onChange={(e, value) => handleSliderChange(e, value, false)}
					onChangeCommitted={(e, value) => handleSliderChange(e, value, true)}
					showValuesLabel={showValuesLabel}
				/>
			</Box>
		</>
	);
};

export const pageAudienceReachMenu = ({open, handleClose, anchorEl, parentMenuItemRef, ...props}) => {
	return <HoverMenu {...{open, handleClose, anchorEl, parentMenuItemRef, ...props}} MenuCard={() => <MenuCard />} />;
};

export default function pageAudienceReach({active = false, handleOpen}) {
	const {pageAudienceReach} = useSelector(selectAdsFilters);
	const [showSelection, setShowSelection] = useState(false);
	const theme = useTheme();
	const [audienceReachStyle, setAudienceReachStyle] = useState('left-[-16px] sm:left-[280px]');
	const [audienceReachInline, setAudienceReachInline] = useState({});

	const audienceReachFilterRef = useRef(null);

	const handleHover = () => {
		const audienceReachFilterRect = audienceReachFilterRef.current.getBoundingClientRect();
		const windowWidth = window.innerWidth,
			windowHeight = window.innerHeight;

		if (windowWidth - audienceReachFilterRect.right < 300) {
			setAudienceReachStyle('right-[-16px] sm:right-[280px]');
		} else {
			setAudienceReachStyle('left-[-16px] sm:left-[280px]');
		}

		if (audienceReachFilterRect.bottom + 150 < windowHeight) {
			setAudienceReachInline({top: -12});
		} else {
			const offset = windowHeight - audienceReachFilterRect.bottom - 150;
			setAudienceReachInline({top: offset});
		}
	};

	useEffect(() => {
		if (
			pageAudienceReach[0] > adsFilterInitialState.pageAudienceReach[0] ||
			pageAudienceReach[1] < adsFilterInitialState.pageAudienceReach[1]
		) {
			setShowSelection(true);
		} else {
			setShowSelection(false);
		}
	}, [pageAudienceReach]);

	return (
		<Box
			sx={{
				'&:hover .scroll_menu_container': {
					opacity: 1,
					width: 'max-content',
					transform: 'scale(1)',
					overflow: 'visible !important',
				},
				'&:hover .scroll_menu_container > div': {
					padding: '4px 8px',
					margin: '4px 4px 2px',
				},
			}}
			ref={audienceReachFilterRef}
		>
			<StyledHoverMenu>
				<StyledMenuItem
					className="flex items-center justify-between"
					id="average-duplication-menu-item"
					aria-haspopup="true"
					onMouseEnter={handleHover}
				>
					<Box className="flex items-center justify-between w-full">
						<Box className="flex items-center space-x-10">
							<span className="flex items-center justify-center w-20 h-20">
								<StyledIcon active={showSelection}>
									<ReachIcon stroke={theme.palette.text.primary} />
								</StyledIcon>
							</span>
							<span>
								Audience Reach{' '}
								{showSelection &&
									`(${pageAudienceReach.map((item) => makeKiroText(item)).join(' - ')}${
										adsFilterInitialState.pageAudienceReach[1] == pageAudienceReach[1] ? '+' : ''
									})`}
							</span>
						</Box>
						<Box className="mr-4">
							<ArrowForwardIcon />
						</Box>
					</Box>
					<StyledScrollBox
						className={`scroll_menu_container ${audienceReachStyle} top-[32px] sm:top-[-12px] pt-[4px] w-0 scale-95 opacity-0 transition-all overflow-hidden`}
						style={{...audienceReachInline}}
					>
						<Box className="menu-card border dark:border-transparent min-w-[298px]">
							<Box className="menu-body">
								<MenuCard />
							</Box>
						</Box>
					</StyledScrollBox>
				</StyledMenuItem>
			</StyledHoverMenu>
		</Box>
	);
}
