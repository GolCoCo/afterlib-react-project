import React, {useEffect, useState, useRef} from 'react';
import Box from '@mui/material/Box';
import {ArrowForwardIcon, RocketIcon} from 'app/shared-components/svgs';
import {HoverMenu, StyledMenuItem, StyledScrollBox} from 'app/shared-components/StyleMenuComponents';
import StyledSlider from 'app/shared-components/StyledSlider';
import {useDispatch, useSelector} from 'react-redux';
import {pageInitialState, selectPagesFilter, setRangeFilter} from '../../../store/filterSlice';
import {Typography, useMediaQuery} from '@mui/material';
import {formatLikes} from 'app/utils/index';
import StyledIcon from 'app/shared-components/StyledIcon';
import {makeKiroText} from 'app/utils';
import {useTheme} from '@mui/material/styles';
import StyledHoverMenu from 'app/shared-components/StyledHoverMenu';

const MenuCard = () => {
	const {trendFactor} = useSelector(selectPagesFilter);
	const dispatch = useDispatch();
	const [states, setStates] = useState(trendFactor);
	useEffect(() => {
		setStates(trendFactor);
	}, [trendFactor]);
	return (
		<>
			<Typography color="text.primary" className="px-8 pt-10 font-medium text-14">
				Trend Factor
			</Typography>
			<Box className="px-16 pb-20">
				<StyledSlider
					min={0}
					max={100}
					showPlus={false}
					inputVal={states}
					onChangeInputVal={(val) => dispatch(setRangeFilter({name: 'trendFactor', value: val}))}
					value={states}
					onChange={(e, values) => setStates(values)}
					onChangeCommitted={(e, value) => dispatch(setRangeFilter({name: 'trendFactor', value: value}))}
				/>
			</Box>
		</>
	);
};
export const TrendFactorMenu = ({open, handleClose, anchorEl, parentMenuItemRef, ...props}) => {
	return <HoverMenu {...{open, handleClose, anchorEl, parentMenuItemRef, ...props}} MenuCard={() => <MenuCard />} />;
};

export default function TrendFactorFilter({active = false}) {
	const {trendFactor} = useSelector(selectPagesFilter);
	const theme = useTheme();
	const [open, setOpen] = useState(false);
	const [trendFactorStyle, setTrendFactorStyle] = useState('left-[-16px] sm:left-[286px]');

	const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
	const trendFactorFilterRef = useRef(null);

	const handleTooltipOpen = () => {
		setOpen(true);
	};

	const handleTooltipClose = () => {
		setOpen(false);
	};

	const handleHover = () => {
		const trendFactorFilterRect = trendFactorFilterRef.current.getBoundingClientRect();
		const windowWidth = window.innerWidth;

		if (windowWidth - trendFactorFilterRect.right < 300 && trendFactorFilterRect.left > 300) {
			setTrendFactorStyle('right-[-16px] sm:right-[266px]');
		} else {
			setTrendFactorStyle('left-[-16px] sm:left-[286px]');
		}
	};

	return (
		<Box className="group" ref={trendFactorFilterRef}>
			<StyledMenuItem
				className="flex items-center justify-between"
				id="format-list-menu"
				aria-haspopup="true"
				onClick={handleTooltipOpen}
				onMouseEnter={handleHover}
			>
				<Box className="flex items-center justify-between w-full">
					<Box className="flex items-center space-x-10">
						<span className="flex items-center justify-center w-20 h-20">
							<StyledIcon active={active}>
								<RocketIcon stroke={theme.palette.text.primary} />
							</StyledIcon>
						</span>
						<span>Trend {active && `(${trendFactor.map((item) => makeKiroText(item)).join(' - ')})`}</span>
					</Box>
					<Box>
						<ArrowForwardIcon />
					</Box>
				</Box>
				<StyledScrollBox
					className={`${trendFactorStyle} top-[32px] sm:top-[-12px] pt-[4px] w-0 group-hover:w-max scale-95 group-hover:scale-100 opacity-0 group-hover:opacity-100 transition-all overflow-hidden`}
				>
					<Box className="menu-card group-hover:p-[4px_8px] group-hover:m-[4px_4px_2px] w-[298px] border dark:border-transparent">
						<Box className="menu-body">
							<MenuCard />
						</Box>
					</Box>
				</StyledScrollBox>
			</StyledMenuItem>
		</Box>
	);
}
