import React, {useEffect, useState, useRef} from 'react';
import {Box, Button, Divider, Typography, styled, Menu, MenuItem, Tooltip} from '@mui/material';
import {ArrowDownIcon} from 'app/shared-components/svgs';
import websiteList from 'app/shared-components/static/websiteList';
import {useTheme} from '@mui/material/styles';
import StyledButton from 'app/shared-components/StyledStartIconButton';

export const TechSlugCell = ({value: technologySlugs, style}) => {
	const theme = useTheme();
	const technologySlugsData = websiteList.filter((website) => technologySlugs && technologySlugs.includes(website.slug));
	const [initialButtonCount, setInitialButtonCount] = useState(5);

	const [anchorEl, setAnchorEl] = useState(null);
	const open = Boolean(anchorEl);

	const handleClick = (event) => {
		setAnchorEl(event.currentTarget);
	};

	const handleClose = () => {
		setAnchorEl(null);
	};

	const visibleTechs = technologySlugsData.slice(0, initialButtonCount);

	const remainingTechs = technologySlugsData.slice(initialButtonCount);

	return (
		<Box className="flex flex-wrap justify-start" sx={style}>
			{visibleTechs.map((tech, key) => (
				<Box
					key={key}
					className="flex items-center justify-between"
					sx={{
						marginBottom: '6px',
						marginRight: '6px',
						height: '24px',
						width: '76px',
						padding: '5px 4px',
						background: theme.palette.background.bg_5,
						borderRadius: '3px',
					}}
				>
					<img
						src={`/assets/afterlib/images/tech-icons/${tech.slug}.png`}
						alt={tech.slug}
						style={{
							width: '10px',
							height: '10px',
						}}
					/>
					<Typography
						sx={{
							overflow: 'hidden',
							textOverflow: 'ellipsis',
							whiteSpace: 'nowrap',
							width: '54px',
							textAlign: 'center',
						}}
						className="text-10 font-500"
						color="text.primary"
						title={tech.label}
					>
						{tech.label}
					</Typography>
				</Box>
			))}
			{remainingTechs.length > 0 && (
				<StyledButton onClick={handleClick} color="primary" variant="contained" className="flex items-center justify-between mb-6 text-10">
					{remainingTechs.length} More <ArrowDownIcon />
				</StyledButton>
			)}
			{remainingTechs.length > 0 && (
				<Menu
					anchorEl={anchorEl}
					open={open}
					onClose={handleClose}
					anchorOrigin={{
						vertical: 'bottom',
						horizontal: 'left',
					}}
				>
					{remainingTechs.map((tech, key) => (
						<MenuItem key={key} onClick={handleClose}>
							<img className="w-16 h-16 mr-2" src={`/assets/afterlib/images/tech-icons/${tech.slug}.png`} alt={tech.slug} title={tech.label} />
							{tech.label}
						</MenuItem>
					))}
				</Menu>
			)}
		</Box>
	);
};
