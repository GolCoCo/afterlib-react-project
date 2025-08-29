import React, { useState, useRef } from 'react';
import { ArrowForwardIcon, LinkIcon } from 'app/shared-components/svgs';
import {HoverMenu, StyledMenuItem, StyledScrollBox} from 'app/shared-components/StyleMenuComponents';
import { useSelector } from 'react-redux';
import {selectPagesFilter, setMultiSelectFilter, setAdvancedFilter, setAdvancedScopeFilter} from '../../../store/filterSlice';
import { Box, useMediaQuery } from '@mui/material';
import StyledIcon from 'app/shared-components/StyledIcon';
import {useTheme} from '@mui/material/styles';
import WebsiteMenuCard from 'app/shared-components/Filters/WebsiteMenuCard';

const MenuCard = ({is_advanced = false, is_shortcut = false}) => {
	const {technologySlugs, advancedTechnologies} = useSelector(selectPagesFilter);
	return (
		<WebsiteMenuCard
			is_advanced={is_advanced}
			is_shortcut={is_shortcut}
			technologySlugs={technologySlugs}
			advancedTechnologies={advancedTechnologies}
			setAdvancedScopeFilter={setAdvancedScopeFilter}
			setFilter={setMultiSelectFilter}
			setAdvancedFilter={setAdvancedFilter}
			isNameFilter={true}
		></WebsiteMenuCard>
	);
};

export const WebsitesMenu = ({open, handleClose, anchorEl, parentMenuItemRef, is_advanced = false, is_shortcut = false, ...props}) => {
	return (
		<HoverMenu
			{...{open, handleClose, anchorEl, parentMenuItemRef, ...props}}
			MenuCard={() => <MenuCard is_advanced={is_advanced} is_shortcut={is_shortcut} />}
		/>
	);
};

export default function WebsiteFilter({active = false}) {
	const {technologySlugs} = useSelector(selectPagesFilter);
	const theme = useTheme();
	const [open, setOpen] = useState(false);
	const [top, setTop] = useState(null);
	const [websiteStyle, setWebsiteStyle] = useState('left-[-16px] sm:left-[286px]');

	const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
	const websiteFilterRef = useRef(null);

	const handleTooltipOpen = () => {
		setOpen(true);
	};

	const handleTooltipClose = () => {
		setOpen(false);
	};

	const handleHover = () => {
		const websiteFilterRect = websiteFilterRef.current.getBoundingClientRect();
		const windowWidth = window.innerWidth;

		setTop(isMobile ? 32 : 0 - websiteFilterRect.top);

		if (windowWidth - websiteFilterRect.right < 300 && websiteFilterRect.left > 300) {
			setWebsiteStyle('right-[-16px] sm:right-[266px]');
		} else {
			setWebsiteStyle('left-[-16px] sm:left-[286px]');
		}
	};

	return (
		<Box className="group" ref={websiteFilterRef}>
			<StyledMenuItem
				className="flex items-center justify-between"
				id="countries-list-menu"
				aria-haspopup="true"
				onClick={handleTooltipOpen}
				onMouseEnter={handleHover}
			>
				<Box className="flex items-center justify-between w-full">
					<Box className="flex items-center space-x-10">
						<span className="flex items-center justify-center w-20 h-20">
							<StyledIcon active={active}>
								<LinkIcon stroke={theme.palette.text.primary} />
							</StyledIcon>
						</span>
						<span>Technology {technologySlugs && technologySlugs.length > 0 && `(${technologySlugs.length})`}</span>
					</Box>
					<Box>
						<ArrowForwardIcon />
					</Box>
				</Box>
				<StyledScrollBox
					className={`${websiteStyle} pt-[4px] w-0 group-hover:w-max scale-95 group-hover:scale-100 opacity-0 group-hover:opacity-100 transition-all overflow-hidden`}
					style={{top: `${top}px`}}
				>
					<Box className="menu-card group-hover:p-[4px_8px] group-hover:m-[4px_4px_2px] border dark:border-transparent min-w-[298px] min-h-[300px]">
						<Box className="menu-body">
							<MenuCard />
						</Box>
					</Box>
				</StyledScrollBox>
			</StyledMenuItem>
		</Box>
	);
}
