import React, {useState, useEffect} from 'react';
import {useSelector} from 'react-redux';
import {Box, styled, Menu} from '@mui/material';
import PersonalUseFilter from './PersonalUseFilter';
import CreatedByFilter from './CreatedByFilter';
import {CollectionsOptionInfoIcon, CollectionsOptionInfoIconWhite} from 'app/shared-components/svgs';
import TempTooltip from '../../../../../../shared-components/collectionPageComponents/TempComponent/TempTooltip';
import LastUpdatesFilter from './LastUpdatesFilter';
import StoresAddedFilter from './StoresAddedFilter';
import CreationDateFilter from './CreationDateFilter';
import {selectUserProps} from 'app/store/userSlice';
import packageData from 'app/shared-components/static/packageData';
import {collectionState, changeIsPublished} from 'app/main/Mylibrary/store/collectionSlice';
import {useDispatch} from 'react-redux';

function CollectionInfo({item, type}) {
	const {subModel} = useSelector(selectUserProps);
	const {cardIn, isPublished} = useSelector(collectionState);
	const dispatch = useDispatch();

	useEffect(() => {
		if (!cardIn) {
			dispatch(changeIsPublished(item?.isPublished));
		}
	}, [item, cardIn]);

	const StyledFilterMenu = styled(({minWidth, overFlow, ...otherProps}) => <Menu {...otherProps} />)(({theme, minWidth, overFlow}) => ({
		left: '-18px',
		'& .MuiPaper-root': {
			boxShadow: '0px 0px 1px rgba(0, 0, 0, 0.5), 0px 4px 5px rgba(10, 19, 53, 0.08)',
			borderRadius: '8px',
			minWidth: minWidth,
			padding: '4px',
			marginTop: '4px',
			marginLeft: '-30px',
			left: '482px',
			overflow: overFlow,
		},
		'& .MuiList-root': {
			padding: '4px',
		},
	}));

	const [anchorEl, setAnchorEl] = useState(null);
	const open = Boolean(anchorEl);

	const handleClick = (event) => {
		setAnchorEl(event.currentTarget);
	};

	const handleClose = () => {
		setAnchorEl(null);
	};

	return (
		<Box className="flex">
			<TempTooltip title="Here you can edit and get info on collection" placement="bottom">
				<div onClick={handleClick}>{type == 'collection' ? <CollectionsOptionInfoIcon /> : <CollectionsOptionInfoIconWhite />}</div>
			</TempTooltip>
			<StyledFilterMenu
				id="basic-menu"
				anchorEl={anchorEl}
				open={open}
				minWidth="282px"
				overFlow="visible"
				onClose={handleClose}
				disableAutoFocus
				MenuListProps={{
					'aria-labelledby': 'basic-button',
				}}
			>
				<Box className="flex flex-row items-start pl-8 pt-8 gap-8 text-10 leading-14 font-normal ">
					{isPublished ? <p>Team Collection</p> : <p>Collection details</p>}
				</Box>
				<Box className="flex flex-col items-start p-8 gap-8">
					<PersonalUseFilter isPublished={isPublished} />
					<LastUpdatesFilter lastUpdates={item && item.lastUpdatedAt} />
					<StoresAddedFilter storeCount={item && item.links && item.links.length} />
					{subModel > packageData[0].packages[3].id && isPublished && (
						<>
							<CreatedByFilter createUser={item && item.userName} />
							<CreationDateFilter createdDate={item && item.createdAt} />
						</>
					)}
				</Box>
			</StyledFilterMenu>
		</Box>
	);
}

export default CollectionInfo;
