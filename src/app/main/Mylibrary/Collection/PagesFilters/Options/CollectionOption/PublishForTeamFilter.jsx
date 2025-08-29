import React, {useEffect} from 'react';
import {useSelector} from 'react-redux';
import {CollectionSecondPersonIcon} from 'app/shared-components/svgs';
import {Box, useTheme} from '@mui/material';
import StyledIcon from 'app/shared-components/StyledIcon';
import {collectionState} from 'app/main/Mylibrary/store/collectionSlice';
import {useDispatch} from 'react-redux';
import {changeIsPublished} from 'app/main/Mylibrary/store/collectionSlice';

export default function PublishForTeamFilter({item, ...rest}) {
	const dispatch = useDispatch();
	const {cardIn, isPublished} = useSelector(collectionState);
	const theme = useTheme();

	if (!cardIn) {
		useEffect(() => {
			dispatch(changeIsPublished(item?.isPublished));
		}, [item]);
	}

	return (
		<Box className="flex cursor-pointer px-8 w-full h-[3.2rem] hover:bg-[#F5F5FA]" {...rest}>
			<Box className="flex items-center justify-between w-full">
				<Box className="flex items-center space-x-10">
					<span className="flex items-center justify-center w-20 h-20">
						<StyledIcon>
							<CollectionSecondPersonIcon stroke="#242424" />
						</StyledIcon>
					</span>
					<span className={`font-medium text-14 text-${theme.palette.background.bg_color}`}>
						{isPublished ? 'Remove from team' : 'Publish for team'}
					</span>
				</Box>
			</Box>
		</Box>
	);
}
