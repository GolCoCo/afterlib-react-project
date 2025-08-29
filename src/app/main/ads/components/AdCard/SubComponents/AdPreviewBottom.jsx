import React, { useRef, useState } from 'react';
import { Box, Grid, Typography, Popover, useTheme } from '@mui/material';
import {SaveToCollectionPopover} from 'app/shared-components/SaveToCollectionPopover';
import {
	CollectionCardEmptyMessageIcon,
    SquareBoxIcon
} from 'app/shared-components/svgs';

export default function AdPreviewBottom({cardData}) {
	const theme = useTheme();
    const anchorElRefSaveCollection = useRef(null);
	const [anchorElSaveCollection, setAnchorElSaveCollection] = useState(null);
	const openSaveCollection = Boolean(anchorElSaveCollection);

	const handleClickSaveCollection = () => {
		setAnchorElSaveCollection(anchorElRefSaveCollection.current);
	};

	const handleCloseSaveCollection = () => {
		setAnchorElSaveCollection(null);
	};

	return (
		<>
            <Box
                className='p-6 fixed bottom-[8px] mr-8 border border-l-0'
                sx={{
                    backgroundColor: theme.palette.background.paper,
                    width: '-webkit-fill-available',
                    borderBottomRightRadius: '16px',
                    borderBottomLeftRadius: '16px',
                }}
            >
                <Box className='p-8' sx={{ flexGrow: 1 }}>
                    <Grid container spacing={1}>
                        <Grid item xs={12} sm={6}>
                            <Box
                                className="flex items-center justify-center p-16 border cursor-pointer rounded-12 space-x-6"
                                sx={{
                                    background: theme.palette.background.bg_color
                                }}
                                ref={anchorElRefSaveCollection}
                                onClick={handleClickSaveCollection}
                            >
                                <SquareBoxIcon stroke="#FFFFFF" />
                                <Typography className='font-bold text-14' color="#FFFFFF">
                                    Save
                                </Typography>
                            </Box>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <Box
                                className="flex items-center justify-center p-16 border cursor-pointer rounded-12 space-x-6"
                                sx={{
                                    background: theme.palette.background.bg_color
                                }}
                            >
                                <CollectionCardEmptyMessageIcon width={18} height={18} stroke="#FFFFFF" />
                                <Typography className='font-bold text-14' color="#FFFFFF">
                                    Thread 0
                                </Typography>
                            </Box>
                        </Grid>
                    </Grid>
                </Box>
            </Box>
            <Popover
                id="menu"
                anchorEl={anchorElSaveCollection}
                open={openSaveCollection}
                onClose={handleCloseSaveCollection}
                anchorOrigin={{
                    vertical: 'top',
                    horizontal: 'right',
                }}
                sx={{
                    top: -130
                }}
            >
                <SaveToCollectionPopover type="ads" activeId={cardData.id} handleClose={handleCloseSaveCollection} />
            </Popover>
        </>
	);
}