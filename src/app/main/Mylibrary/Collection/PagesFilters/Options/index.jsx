import React from 'react';
import {useSelector} from 'react-redux';
import {Box} from '@mui/material';
import CollectionInfo from './CollectionInfo';
import PagesStore from '../../StoreComponent/PagesStore';
import CollectionOption from './CollectionOption';
import {collectionState} from '../../../store/collectionSlice';

export default function Options({type}) {
	const {collectionDataTemp} = useSelector(collectionState);

	return (
		<Box className="flex w-[18rem] gap-10">
			<PagesStore item={collectionDataTemp} type={type} />
			<CollectionInfo type="card" item={collectionDataTemp} position="0px" />
			{collectionDataTemp?.title == 'Favorites' || collectionDataTemp?.title == 'Extension collection' ? (
				<></>
			) : (
				<CollectionOption type="card" item={collectionDataTemp} />
			)}
		</Box>
	);
}
