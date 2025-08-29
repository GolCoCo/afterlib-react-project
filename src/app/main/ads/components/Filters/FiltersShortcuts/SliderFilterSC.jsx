import React, {useRef, useState} from 'react';
import {Box, Typography} from '@mui/material';
import {SliderMenu} from '../AllFilters/Slider';
import {PercentageFilterMenu} from '../AllFilters/PercentageChange';
import {ThemeColor} from '../util';
import StyledTooltip, {ComingSoonTooltip} from 'app/shared-components/StyledTooltip';

const SliderFilterSC = React.memo(({title, IconComponent, filterField, minVal, maxVal, noLimit, disabled}) => {
	const [anchorEl, setAnchorEl] = useState(null);
	const open = Boolean(anchorEl);
	const menuItemRef = useRef(null);
	const handleClick = (event) => {
		setAnchorEl(event.currentTarget);
	};
	const handleClose = () => {
		setAnchorEl(null);
	};
	const evtProps = disabled
		? {}
		: {
				onClick: handleClick,
		  };

	return (
		<ComingSoonTooltip disabled={disabled}>
			<Box>
				<Box
					className={
						'flex items-center justify-between border text-12 font-medium px-10 py-7 ' + (disabled ? 'cursor-default' : 'cursor-pointer')
					}
					aria-controls={open ? 'active-ads-menu-sc' : undefined}
					aria-haspopup="true"
					aria-expanded={open ? 'true' : undefined}
					itemstate={open ? 'active' : undefined}
					{...evtProps}
					style={{borderRadius: 4, marginRight: 6}}
					ref={menuItemRef}
				>
					<IconComponent className="mr-8" stroke={ThemeColor('primary')} />
					<nobr>{title}</nobr>
				</Box>
				{filterField !== 'percentage_change' && (
					<SliderMenu
						open={open}
						anchorEl={anchorEl}
						handleClose={handleClose}
						className="!max-h-512"
						title={title}
						filterField={filterField}
						minVal={minVal}
						maxVal={maxVal}
						noLimit={noLimit}
						anchorOrigin={{
							horizontal: 16,
							vertical: 30,
						}}
					/>
				)}
				{filterField === 'percentage_change' && (
					<PercentageFilterMenu
						open={open}
						anchorEl={anchorEl}
						handleClose={handleClose}
						className="!max-h-512"
						title={title}
						minVal={minVal}
						maxVal={maxVal}
						noLimit={noLimit}
						disableSub={true}
						anchorOrigin={{
							horizontal: 16,
							vertical: 30,
						}}
					/>
				)}
			</Box>
		</ComingSoonTooltip>
	);
});

export default SliderFilterSC;
