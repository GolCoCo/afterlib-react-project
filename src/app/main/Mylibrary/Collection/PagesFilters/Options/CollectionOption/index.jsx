import React, {useState, useRef} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {Box, Divider, styled, Menu} from '@mui/material';
import {CollectionsOptionEtcIcon, CollectionsOptionEtcIconWhite} from 'app/shared-components/svgs';
import ChangeNameFilter from './ChangeNameFilter';
import DeleteFilter from './DeleteFilter';
import PublishForTeamFilter from './PublishForTeamFilter';
import ShareCollectionFilter from './ShareCollectionFilter';
import ReceiveUpdatesFilter from './ReceiveUpdatesFilter';
import CollectionEditName from '../../../CollectionEditName';
import {
	collectionState,
	changeIsOpenDeleteDialog,
	saveDeleteText,
	saveDeleteType,
	saveDeleteId,
	changeIsOpenTeamToast,
	saveShareType,
	changeIsPublished,
} from '../../../../store/collectionSlice';
import {selectUserProps} from 'app/store/userSlice';
import packageData from 'app/shared-components/static/packageData';
import LeaveCommentFilter from './LeaveCommentFilter';

const StyledFilterMenu = styled(({minWidth, overFlow, ...otherProps}) => <Menu {...otherProps} />)(({minWidth, overFlow}) => ({
	left: '-18px',
	'& .MuiPaper-root': {
		boxShadow: '0px 0px 1px rgba(0, 0, 0, 0.5), 0px 4px 5px rgba(10, 19, 53, 0.08)',
		borderRadius: '8px',
		minWidth: minWidth,
		padding: '4px',
		marginTop: '4px',
		left: '482px',
		overflow: overFlow,
	},
	'& .MuiList-root': {
		padding: '0px',
	},
}));

function CollectionOption({item, type}) {
	const dispatch = useDispatch();
	const {subModel} = useSelector(selectUserProps);

	const anchorElRef = useRef(null);

	const [anchorEl, setAnchorEl] = useState(null);
	const [anchorElChangeName, setAnchorElChangeName] = useState(null);
	const open = Boolean(anchorEl);
	const open_changeName = Boolean(anchorElChangeName);

	const handleClick = () => {
		setAnchorEl(anchorElRef.current);
	};

	const handleClose = () => {
		setAnchorEl(null);
	};

	const handleClickChangeName = () => {
		setAnchorElChangeName(anchorElRef.current);
		setAnchorEl(null);
	};

	const OpenDeleteToast = () => {
		dispatch(changeIsOpenDeleteDialog(true));
		dispatch(saveDeleteText(item.title));
		dispatch(saveDeleteType('collection'));
		dispatch(saveDeleteId(item.id));
		setAnchorEl(null);
	};

	const OpenTeamToastPublish = () => {
		setAnchorEl(null);
		dispatch(saveDeleteId(item.id));
		dispatch(changeIsOpenTeamToast(true));
		dispatch(saveShareType('publish'));
	};

	const OpenTeamToastShare = () => {
		setAnchorEl(null);
		dispatch(saveDeleteId(item.id));
		dispatch(changeIsOpenTeamToast(true));
		dispatch(saveShareType('share'));
		const links = item.links.join(',');
		navigator.clipboard.writeText(links);
	};

	return (
		<Box className="flex cursor-pointer">
			<div ref={anchorElRef} onClick={handleClick}>
				{type == 'collection' ? <CollectionsOptionEtcIcon /> : <CollectionsOptionEtcIconWhite />}
			</div>
			<StyledFilterMenu id="menu" anchorEl={anchorEl} open={open} onClose={handleClose} className="border-1 border-solid border-[#000]">
				<Box className="flex flex-col items-start">
					<ChangeNameFilter aria-describedby="popover" onClick={handleClickChangeName} />
					<Divider
						orientation="horizontal"
						flexItem
						style={{
							marginTop: 4,
							marginBottom: 4,
							marginLeft: -8,
							marginRight: -8,
						}}
					/>
					<ReceiveUpdatesFilter />
					<LeaveCommentFilter />
					{subModel > packageData[0].packages[3].id && <PublishForTeamFilter onClick={OpenTeamToastPublish} item={item} />}
					<ShareCollectionFilter onClick={OpenTeamToastShare} />
					<Divider
						orientation="horizontal"
						flexItem
						style={{
							marginTop: 4,
							marginBottom: 4,
							marginLeft: -8,
							marginRight: -8,
						}}
					/>
					<DeleteFilter onClick={OpenDeleteToast} />
				</Box>
			</StyledFilterMenu>
			<CollectionEditName
				open_changeName={open_changeName}
				anchorElChangeName={anchorElChangeName}
				handleCloseChangeName={() => setAnchorElChangeName(null)}
				changeNameId={item?.id}
				title={item?.title}
			/>
		</Box>
	);
}

export default CollectionOption;
