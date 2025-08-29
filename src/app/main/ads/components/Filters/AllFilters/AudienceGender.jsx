import React, {useState, useEffect, useRef} from 'react';
import { Box } from '@mui/material';
import { ArrowForwardIcon, AudienceGenderIcon } from 'app/shared-components/svgs';
import {HoverMenu, StyledMenuItem, StyledScrollBox} from 'app/shared-components/StyleMenuComponents';
import StyledHoverMenu from 'app/shared-components/StyledHoverMenu';
import {selectAdsFilters, setAudienceGenderFilter} from '../../../store/filterSlice';
import { useSelector } from 'react-redux';
import {ThemeColor} from '../util';
import {getPageLastFilter, setPageLastFilter} from 'app/utils/index';
import StyledIcon from 'app/shared-components/StyledIcon';
import StyledCheckboxFilterMenuItem from 'app/shared-components/Filters/StyledCheckboxFilterMenuItem';

const genderList = [
	{
		id: 1,
		value: 'male',
		label: 'Male',
	},
	{
		id: 2,
		value: 'female',
		label: 'Female',
	},
];

const AudienceGenderMenuItem = ({gender, disabled, audienceGender}) => {
	return (
		<StyledCheckboxFilterMenuItem
			item={gender}
			disabled={disabled}
			list={audienceGender}
			setFilter={setAudienceGenderFilter}
		></StyledCheckboxFilterMenuItem>
	);
};

export const AudienceGenderMenu = ({open, handleClose, anchorEl, parentMenuItemRef, ...props}) => {
	const {audienceGender} = useSelector(selectAdsFilters);

	return (
		<HoverMenu
			{...{open, handleClose, anchorEl, parentMenuItemRef, ...props}}
			MenuCard={() =>
				genderList.map((gender, key) => <AudienceGenderMenuItem gender={gender} key={gender.id} audienceGender={audienceGender} />)
			}
		/>
	);
};

export const MenuCard = () => {
	const {audienceGender} = useSelector(selectAdsFilters);

	return genderList.map((gender, key) => <AudienceGenderMenuItem gender={gender} key={gender.id} audienceGender={audienceGender} />);
};

export default function AudienceGenderFilter({active = false}) {
	// const [anchorEl, setAnchorEl] = useState(null);
	const {audienceGender} = useSelector(selectAdsFilters);
	const menuItemRef = useRef(null);
	const audienceGenderFilterRef = useRef(null);
	const [audienceGenderStyle, setAudienceGenderStyle] = useState('left-[-16px] sm:left-[280px]');

	useEffect(() => {
		if (audienceGender.length) {
			const newFeatures = getPageLastFilter('new_features');

			if (Array.isArray(newFeatures)) {
				setPageLastFilter(
					'new_features',
					newFeatures.filter((feature) => feature !== 'audienceGender'),
				);
			}
		}
	}, [audienceGender]);

	const handleHover = () => {
		const audienceGenderFilterRect = audienceGenderFilterRef.current.getBoundingClientRect();
		const windowWidth = window.innerWidth;

		if (windowWidth - audienceGenderFilterRect.right < 300) {
			setAudienceGenderStyle('right-[-16px] sm:right-[280px]');
		} else {
			setAudienceGenderStyle('left-[-16px] sm:left-[280px]');
		}
	};

	return [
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
			ref={audienceGenderFilterRef}
		>
			<StyledHoverMenu>
				<StyledMenuItem className="flex items-center justify-between" id="gender-list-menu" key="gender-list-menu" onMouseEnter={handleHover}>
					<Box className="flex items-center justify-between w-full" ref={menuItemRef}>
						<Box className="flex items-center space-x-10 font-medium">
							<span className="flex items-center justify-center w-20 h-20">
								<StyledIcon active={active}>
									<AudienceGenderIcon stroke={ThemeColor('primary')} />
								</StyledIcon>
							</span>
							<span>Audience gender</span>
						</Box>
						<Box className="mr-8">
							<ArrowForwardIcon stroke={ThemeColor('primary')} />
						</Box>
					</Box>
					<StyledScrollBox
						className={`scroll_menu_container ${audienceGenderStyle} top-[32px] pt-[4px] sm:top-[-12px] w-0 scale-95 opacity-0 transition-all overflow-hidden`}
					>
						<Box className="menu-card border dark:border-transparent min-w-[298px]">
							<Box className="menu-body">
								<MenuCard />
							</Box>
						</Box>
					</StyledScrollBox>
				</StyledMenuItem>
			</StyledHoverMenu>
		</Box>,
	];
}
