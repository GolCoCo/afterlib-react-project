import {useState, useEffect, useRef} from 'react';
import {useSelector} from 'react-redux';
import {Typography, Box, Grid, useTheme, Menu, styled, Divider, Popover} from '@mui/material';
import {BellIcon, SquareBoxIcon, MoreHorizentalIcon} from 'app/shared-components/svgs';
import {PagesOptions} from '../PagesOptions';
import {selectPagesData} from '../../store/pagesSlice';
import {SaveToCollectionPopover} from 'app/shared-components/SaveToCollectionPopover';

const StyledFilterMenu = styled(({overFlow, ...otherProps}) => <Menu {...otherProps} />)(({overFlow}) => ({
	position: 'fixed',
	top: -60,
	left: 50,
	'& .MuiPaper-root': {
		boxShadow: '0px 4px 6px 8px rgba(53, 35, 10, 0.08)',
		borderRadius: 8,
		minWidth: 282,
		left: 312,
		overflow: overFlow,
	},
	'& .MuiList-root': {
		padding: '0px',
	},
}));

export const PagesCardHorizontalFooter = ({cardData}) => {
	const {savedPages, hiddenPages} = useSelector(selectPagesData);

	const theme = useTheme();
	const anchorElRef = useRef(null);
	const [anchorEl, setAnchorEl] = useState(null);
	const open = Boolean(anchorEl);

	const anchorElRefSaveCollection = useRef(null);
	const [anchorElSaveCollection, setAnchorElSaveCollection] = useState(null);
	const openSaveCollection = Boolean(anchorElSaveCollection);

	const handleClick = () => {
		setAnchorEl(anchorElRef.current);
	};

	const handleClose = () => {
		setAnchorEl(null);
	};

	const handleClickSaveCollection = () => {
		setAnchorElSaveCollection(anchorElRefSaveCollection.current);
	};

	const handleCloseSaveCollection = () => {
		setAnchorElSaveCollection(null);
	};

	const handleClickOnSavedAds = (rowData) => {
		setDialogState({...dialogState, open: true, data: rowData});
	};

	return (
		<>
			<Box className="flex w-full gap-4 p-8">
				<Box
					className="flex min-w-[3.2rem] h-[3.2rem] items-center justify-center py-8 border cursor-pointer rounded-8"
					sx={{background: '#242424'}}
				>
					<BellIcon stroke={theme.palette.secondary.light} />
				</Box>

				<Box
					className="flex w-full h-[3.2rem] items-center justify-center py-8 border cursor-pointer rounded-8"
					sx={{background: '#242424', color: theme.palette.secondary.light}}
					ref={anchorElRefSaveCollection}
					onClick={handleClickSaveCollection}
				>
					<SquareBoxIcon stroke={theme.palette.secondary.light} />
					<Typography className="font-500 text-12 pl-4">Save to collection</Typography>
				</Box>

				<Box
					className="flex min-w-[3.2rem] h-[3.2rem] items-center justify-center py-8 border cursor-pointer rounded-8"
					sx={{background: '#242424'}}
					ref={anchorElRef}
					onClick={handleClick}
				>
					<MoreHorizentalIcon stroke={theme.palette.secondary.light} />
				</Box>
			</Box>

			<StyledFilterMenu id="menu" anchorEl={anchorEl} open={open} onClose={handleClose}>
				<PagesOptions pageData={cardData} savedPages={savedPages} hiddenPages={hiddenPages} />
			</StyledFilterMenu>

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
					left: 50,
					top: -150,
				}}
			>
				<SaveToCollectionPopover type="page" activeId={cardData.pageId} handleClose={handleCloseSaveCollection} />
			</Popover>
		</>
	);
};
