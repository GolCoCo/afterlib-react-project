import {Box, Popover} from '@mui/material';
import {useState, useRef} from 'react';
import {SaveToCollectionPopover} from 'app/shared-components/SaveToCollectionPopover';
import {CollectionsBigIcon, ThreadsBigIcon} from 'app/shared-components/svgs';

export const PageRightBarBottom = ({state}) => {
	// click save collection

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
				className="fixed bottom-8 grid grid-cols-2 p-16 gap-8 bg-[#FFFFFF] z-999"
				sx={{
					borderTop: '0.5px solid #D0D0D0',
					width: '-webkit-fill-available',
					borderBottomLeftRadius: 16,
					borderBottomRightRadius: 16,
					marginRight: 1,
					borderRight: '1px solid #D0D0D0',
					borderBottom: '1px solid #D0D0D0',
				}}
			>
				<Box
					className="flex justify-center items-center p-16 gap-8 bg-[#242424] rounded-12 text-[#FFFFFF] cursor-pointer"
					ref={anchorElRefSaveCollection}
					onClick={handleClickSaveCollection}
				>
					<CollectionsBigIcon />
					Save to Collection
				</Box>
				<Box className="flex justify-center items-center p-16 gap-8 bg-[#242424] rounded-12 text-[#FFFFFF]">
					<ThreadsBigIcon />
					Thread 0
				</Box>
			</Box>

			<Popover
				id="menu"
				anchorEl={anchorElSaveCollection}
				open={openSaveCollection}
				onClose={handleCloseSaveCollection}
				anchorOrigin={{
					vertical: 'top',
					horizontal: 'left',
				}}
				sx={{
					left: -300,
					top: -200,
				}}
			>
				<SaveToCollectionPopover type="page" activeId={state?.data?.pageId} handleClose={handleCloseSaveCollection} />
			</Popover>
		</>
	);
};
