import React, { useState, useRef } from 'react';
import { Box, useMediaQuery } from '@mui/material';
import {
	ArrowForwardIcon,
	LinkFilterIcon,
} from 'app/shared-components/svgs';
import {HoverMenu, StyledMenuItem, StyledScrollBox} from 'app/shared-components/StyleMenuComponents';
import { useSelector } from 'react-redux';
import {selectAdsFilters, setTechnologiesFilter, setAdvancedFilter, setAdvancedScopeFilter} from '../../../store/filterSlice';
import {ThemeColor} from '../util';
import {useTheme} from '@mui/material/styles';
import StyledIcon from 'app/shared-components/StyledIcon';
import WebsiteMenuCard from 'app/shared-components/Filters/WebsiteMenuCard';

const MenuCard = ({is_advanced = false, is_shortcut = false}) => {
	const {technology_slugs, advancedTechnologies} = useSelector(selectAdsFilters);
	
	return (
		<WebsiteMenuCard
			is_advanced={is_advanced}
			is_shortcut={is_shortcut}
			technologySlugs={technology_slugs}
			advancedTechnologies={advancedTechnologies}
			setAdvancedScopeFilter={setAdvancedScopeFilter}
			setFilter={setTechnologiesFilter}
			setAdvancedFilter={setAdvancedFilter}
			isNameFilter={false}
		></WebsiteMenuCard>
	);
};

export const WebsitesMenu = ({open, anchorEl, handleClose, parentMenuItemRef, is_advanced = false, is_shortcut = false, ...props}) => {
	return (
		<HoverMenu
			{...{
				open,
				handleClose,
				overFlow: 'none',
				anchorEl,
				parentMenuItemRef,
				...props,
			}}
			MenuCard={() => <MenuCard is_advanced={is_advanced} is_shortcut={is_shortcut} />}
		/>
	);
};

const WebsiteFilter = React.memo(({active = false}) => {
	const theme = useTheme();

	const [websiteStyle, setWebsiteStyle] = useState('left-[-16px] sm:left-[266px]');
	const [top, setTop] = useState(null);
	const websiteFilterRef = useRef(null);

	const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

	const handleHover = () => {
		const websiteFilterRect = websiteFilterRef.current.getBoundingClientRect();
		const windowWidth = window.innerWidth;

		setTop(isMobile ? 32 : 0 - websiteFilterRect.top);

		if (windowWidth - websiteFilterRect.right < 300) {
			setWebsiteStyle('right-[-16px] sm:right-[266px]');
		} else {
			setWebsiteStyle('left-[-16px] sm:left-[266px]');
		}
	};

	return (
		<Box className="group" ref={websiteFilterRef}>
			<StyledMenuItem
				className="flex items-center justify-between max-h-400"
				id="technology-list-menu"
				aria-haspopup="true"
				onMouseEnter={handleHover}
			>
				<Box className="flex items-center justify-between w-full">
					<Box className="flex items-center space-x-10 font-medium">
						<span className="flex items-center justify-center w-20 h-20 relative">
							<StyledIcon active={active}>
								<LinkFilterIcon size="20" stroke={ThemeColor('primary')} />
							</StyledIcon>
						</span>
						<span>Technology</span>
					</Box>
					<Box className="mx-8">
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
});

export default WebsiteFilter;
