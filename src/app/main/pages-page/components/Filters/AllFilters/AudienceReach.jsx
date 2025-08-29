import React, {useEffect, useState, useRef} from 'react';
import {ArrowForwardIcon, ReachIcon} from 'app/shared-components/svgs';
import {HoverMenu, StyledMenuItem, StyledScrollBox} from 'app/shared-components/StyleMenuComponents';
import StyledSlider from 'app/shared-components/StyledSlider';
import {pageInitialState, selectPagesFilter, setRangeFilter} from '../../../store/filterSlice';
import {useDispatch, useSelector} from 'react-redux';
import {Box, Typography, useMediaQuery} from '@mui/material';
import StyledIcon from 'app/shared-components/StyledIcon';
import {makeKiroText} from 'app/utils';
import {useTheme} from '@mui/material/styles';
import StyledTooltip, {ComingSoonTooltip} from 'app/shared-components/StyledTooltip';
import StyledHoverMenu from 'app/shared-components/StyledHoverMenu';

const MenuCard = () => {
	const {audienceReach} = useSelector(selectPagesFilter);
	const dispatch = useDispatch();
	const [states, setStates] = useState(audienceReach);
	useEffect(() => {
		setStates(audienceReach);
	}, [audienceReach]);
	return (
		<>
			<Typography color="text.primary" className="px-8 pt-10 font-medium text-14">
				Audience Reach
			</Typography>
			<Box className="px-16 pb-20">
				<StyledSlider
					min={pageInitialState.audienceReach[0]}
					max={pageInitialState.audienceReach[1]}
					inputVal={states}
					onChangeInputVal={(val) => dispatch(setRangeFilter({name: 'audienceReach', value: val}))}
					value={states}
					onChange={(e, values) => setStates(values)}
					onChangeCommitted={(e, value) =>
						dispatch(
							setRangeFilter({
								name: 'audienceReach',
								value: value,
							}),
						)
					}
				/>
			</Box>
		</>
	);
};

export const AudienceReachMenu = ({open, handleClose, anchorEl, parentMenuItemRef, ...props}) => {
	return <HoverMenu {...{open, handleClose, anchorEl, parentMenuItemRef, ...props}} MenuCard={() => <MenuCard />} />;
};

export default function AudienceReach({active = false, disabled}) {
	const {audienceReach} = useSelector(selectPagesFilter);
	const menuItemRef = useRef(null);
	const theme = useTheme();
	const [audienceReachStyle, setAudienceReachStyle] = useState('left-[-16px] sm:left-[286px]');
	const [open, setOpen] = useState(false);

	const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
	const audienceReachFilterRef = useRef(null);

	const handleTooltipOpen = () => {
		setOpen(true);
	};

	const handleTooltipClose = () => {
		setOpen(false);
	};

	const handleHover = () => {
		const audienceReachFilterRect = audienceReachFilterRef.current.getBoundingClientRect();
		const windowWidth = window.innerWidth;

		if (windowWidth - audienceReachFilterRect.right < 300 && audienceReachFilterRect.left > 300) {
			setAudienceReachStyle('right-[-16px] sm:right-[266px]');
		} else {
			setAudienceReachStyle('left-[-16px] sm:left-[286px]');
		}
	};

	return (
		<Box className="group" ref={audienceReachFilterRef}>
			<StyledMenuItem
				className={'flex items-center justify-between ' + (disabled ? 'disabled' : '')}
				id="average-duplication-menu-item"
				aria-haspopup="true"
				onClick={handleTooltipOpen}
				onMouseEnter={handleHover}
			>
				<ComingSoonTooltip disabled={disabled}>
					<Box ref={menuItemRef} className="flex items-center justify-between w-full">
						<Box className="flex items-center space-x-10">
							<span className="flex items-center justify-center w-20 h-20">
								<StyledIcon active={active}>
									<ReachIcon stroke={theme.palette.text.primary} />
								</StyledIcon>
							</span>
							<span>
								Audience Reach{' '}
								{active &&
									`(${audienceReach.map((item) => makeKiroText(item)).join(' - ')}${
										pageInitialState.audienceReach[1] == audienceReach[1] ? '+' : ''
									})`}
							</span>
						</Box>
						<Box>
							<ArrowForwardIcon />
						</Box>
					</Box>
				</ComingSoonTooltip>
				{disabled ? (
					''
				) : (
					<StyledScrollBox
						className={`${audienceReachStyle} top-[32px] sm:top-[-12px] pt-[4px] w-0 group-hover:w-max scale-95 group-hover:scale-100 opacity-0 group-hover:opacity-100 transition-all overflow-hidden`}
					>
						<Box className="menu-card group-hover:p-[4px_8px] group-hover:m-[4px_4px_2px] w-[298px] border dark:border-transparent">
							<Box className="menu-body">
								<MenuCard />
							</Box>
						</Box>
					</StyledScrollBox>
				)}
			</StyledMenuItem>
		</Box>
	);
}
