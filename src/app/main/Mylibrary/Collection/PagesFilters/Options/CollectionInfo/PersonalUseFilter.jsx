import React from 'react';
import {useSelector} from 'react-redux';
import {CollectionsOptionInfoPersonalIcon, CollectionsOptionInfoPrivateIcon} from 'app/shared-components/svgs';
import {Box, useTheme} from '@mui/material';
import StyledIcon from 'app/shared-components/StyledIcon';
import {selectUserProps} from 'app/store/userSlice';
import packageData from 'app/shared-components/static/packageData';

export default function PersonalUseFilter({isPublished}) {
	const {subModel} = useSelector(selectUserProps);

	return (
		<Box className="group">
			<Box className="flex items-center justify-between w-full">
				<Box className="flex items-center space-x-10">
					{subModel > packageData[0].packages[3].id ? (
						<>
							<span className="flex items-center justify-center w-20 h-20">
								<StyledIcon>
									<CollectionsOptionInfoPersonalIcon />
								</StyledIcon>
							</span>
							<span className="text-12 font-medium">{isPublished ? 'Team collection' : 'Private collection'}</span>
						</>
					) : (
						<>
							<span className="flex items-center justify-center w-20 h-20">
								<StyledIcon>
									<CollectionsOptionInfoPrivateIcon />
								</StyledIcon>
							</span>
							<span className="text-12 font-medium">Private collection</span>
						</>
					)}
				</Box>
			</Box>
		</Box>
	);
}
