import React, {useRef, useState} from 'react';
import {Box, styled, Tooltip, Typography} from '@mui/material';
import {HoverMenu, StyledMenu} from 'app/shared-components/StyleMenuComponents';
import {UploadIcon, DuplicationIcon} from 'app/shared-components/svgs';
import {StyledIconButton} from './CardComponents';
import {useTheme} from '@mui/material/styles';
import {generateSharableAdLink} from 'app/utils/index';
import StyledUrlBox from 'app/shared-components/StyledUrlBox';
import StyledTooltip from 'app/shared-components/StyledMuiTooltip';

export default function AdShareMenu({index, cardData, partnerLink}) {
	const theme = useTheme();
	const [anchorEl, setAnchorEl] = useState(null);
	const [linkTooltip, setLinkTooltip] = useState(null);
	const [sharableLink, setSharableLink] = useState('');

	React.useEffect(() => {
		if (partnerLink) {
			setSharableLink(generateSharableAdLink(cardData, partnerLink));
		}
	}, [partnerLink, cardData]);

	const handleClick = (event) => {
		event.stopPropagation();

		setAnchorEl(event.currentTarget);
	};
	const handleClose = () => {
		setAnchorEl(null);
	};
	const open = Boolean(anchorEl);

	const onClickShare = (event) => {
		navigator.clipboard.writeText(sharableLink);
		setLinkTooltip('Link is copied');
	};

	const copyIconRef = useRef();

	const preventDefaultClick = (event) => {
		event.stopPropagation();
	};

	return (
		<Box onClick={preventDefaultClick}>
			<Box>
				<StyledIconButton onClick={handleClick} className="w-20 h-20 p-0 flex items-center justify-center rounded">
					<UploadIcon />
				</StyledIconButton>
			</Box>

			<StyledMenu
				id="ad-more-menu"
				anchorEl={anchorEl}
				open={open}
				onClose={handleClose}
				anchorOrigin={{
					vertical: 'bottom',
					horizontal: 'center',
				}}
				transformOrigin={{
					vertical: 'top',
					horizontal: 'center',
				}}
				MenuListProps={{
					'aria-labelledby': 'add-filter-button',
				}}
			>
				<Box className="p-8" style={{width: 274}}>
					<StyledUrlBox className="p-8 rounded flex mb-8" ref={copyIconRef}>
						<Typography
							className="flex-1 text-12"
							color="text.secondary"
							style={{
								whiteSpace: 'nowrap',
								overflow: 'hidden',
								textOverflow: 'ellipsis',
							}}
						>
							{sharableLink}
						</Typography>

						<StyledTooltip title={linkTooltip} placement="top" arrow onClose={() => setLinkTooltip(null)}>
							<Box className="ml-8 pt-3 cursor-pointer" onClick={onClickShare}>
								<DuplicationIcon stroke={theme.palette.text.primary} />
							</Box>
						</StyledTooltip>
					</StyledUrlBox>
					<Box className="text-center">
						<Typography className="text-10 inline-block mr-4" color="text.primary_30">
							Share this ad and participate in
						</Typography>
						<Typography className="text-10 inline-block underline font-medium" color="text.primary_30">
							affiliate program
						</Typography>
					</Box>
				</Box>
			</StyledMenu>
		</Box>
	);
}
