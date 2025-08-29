import React, {useState, useRef} from 'react';
import {Link} from 'react-router-dom';
import { Box, Typography, IconButton, Popover } from '@mui/material';
import {
	ArrowForwardIcon,
	SquareBoxIcon,
	BellIcon,
	CopyClipboardIcon,
	CollectionCardEmptyMessageIcon,
} from 'app/shared-components/svgs';
import StyledTooltip from 'app/shared-components/StyledMuiTooltip';
import {SaveToCollectionPopover} from 'app/shared-components/SaveToCollectionPopover';

export const FullViewOption = ({cardData, affiliateLink, sharableLink, theme}) => {
    const anchorElRefSaveCollection = useRef(null);
	const [anchorElSaveCollection, setAnchorElSaveCollection] = useState(null);
	const openSaveCollection = Boolean(anchorElSaveCollection);

	const handleClickSaveCollection = () => {
		setAnchorElSaveCollection(anchorElRefSaveCollection.current);
	};

	const handleCloseSaveCollection = () => {
		setAnchorElSaveCollection(null);
	};

    const MyToolTip = ({sharableLink, theme}) => {
		const [linkTooltip, setLinkTooltip] = useState(null);
	
		return (
			<StyledTooltip
				title={linkTooltip}
				placement="top"
				arrow
				onClose={() => setLinkTooltip(null)}
				PopperProps={{
					modifiers: [
						{
							name: 'offset',
							options: {
								offset: [0, -10],
							},
						},
					],
				}}
			>
				<IconButton
					onClick={() => {
						navigator.clipboard.writeText(sharableLink);
						setLinkTooltip('Link is copied');
					}}
					style={{marginRight: -8}}
				>
					<CopyClipboardIcon size={20} stroke={theme.palette.background.bg_color} />
				</IconButton>
			</StyledTooltip>
		);
	};

    return (
        <>
            <Box className="p-12 border rounded-12 mt-10" sx={{ background: theme.palette.background.paper}}>
                <Typography className="text-10 font-medium flex" color="#999999">
                    Share this ad and participate in{' '}
                    <Link to={affiliateLink} className="pl-3 text-10 font-medium flex items-center space-x-6" style={{ color: "#999999" }}>
                        <span>affiliate program</span>
                        <ArrowForwardIcon width={5} height={8} />
                    </Link>
                </Typography>
                <Box className="flex items-center px-16 py-8 mt-12 border rounded-12"
                    sx={{
                        '& p': {
                            fontSize: 14,
                            overflow: 'hidden',
                            textWrap: 'nowrap',
                            textOverflow: 'ellipsis',
                            color: theme.palette.text.secondary,
                        },
                    }}
                >
                    <Typography className="text-14 font-400" color="background.bg_color">{sharableLink}</Typography>
                    <MyToolTip sharableLink={sharableLink} theme={theme} />
                </Box>
                <Box className="mt-10 flex justify-between space-x-6">
                    <Box className="p-8 border cursor-pointer rounded-12" sx={{ background: '#242424' }}>
                        <BellIcon stroke={theme.palette.secondary.light} />
                    </Box>
                    <Box 
                        className="flex justify-center p-8 border cursor-pointer rounded-12 w-full"
                        sx={{ background: '#242424', color: theme.palette.secondary.light }}
                        ref={anchorElRefSaveCollection}
                        onClick={handleClickSaveCollection}
                    >
                        <SquareBoxIcon stroke={theme.palette.secondary.light} />
                        <Typography className='font-500 text-12 pl-4'>
                            Save to collection
                        </Typography>
                    </Box>
                    <Box className="p-8 border cursor-pointer rounded-12" sx={{ background: '#242424' }}>
                        <CollectionCardEmptyMessageIcon width={18} height={18} stroke={theme.palette.secondary.light} />
                    </Box>
                </Box>
            </Box>
            <Popover
                id="menu"
                anchorEl={anchorElSaveCollection}
                open={openSaveCollection}
                onClose={handleCloseSaveCollection}
                anchorOrigin={{
					vertical: 'top',
					horizontal: 'center',
				}}
            >
                <SaveToCollectionPopover type="ads" activeId={cardData.id} handleClose={handleCloseSaveCollection} />
            </Popover>
        </>
    );
};