import React from 'react';
import {Box, Typography, styled} from '@mui/material';
import {useTheme} from '@mui/material/styles';
import {ArrowForwardIcon} from 'app/shared-components/svgs';
import StyledLogoContainer from 'app/shared-components/StyledLogoContainer';

export const PageNameCell = ({row, style, handleClickOnSavedAds}) => {
	const {pageName, media} = row;
	const img = media?.find((item) => item.type === 'PA_PP');
	return (
		<Box className="flex items-center space-x-12 min-w-224" sx={style}>
			<StyledLogoContainer className="overflow-hidden border rounded-4">
				<img
					src={`${import.meta.env.REACT_APP_CDN_URL}/${img?.url}`}
					alt={img?.reference_ID}
					onError={(e) => (e.target.src = '/assets/afterlib/images/meta-images/page-default.png')}
					className="w-auto h-full"
				/>
			</StyledLogoContainer>
			<Box className="flex-1 w-144">
				<Typography
					variant="subtitle1"
					color="text.secondary"
					className="font-bold text-12"
					style={{
						whiteSpace: 'nowrap',
						overflow: 'hidden',
						textOverflow: 'ellipsis',
					}}
					title={pageName}
				>
					{pageName}
				</Typography>
				{row?.calcInSystemAds ? (
					<Box className="flex items-center space-x-8 cursor-pointer">
						<Typography
							variant="body1"
							color="text.primary"
							className="text-10 whitespace-pre md:text-12 font-medium !ml-0"
							onClick={(e) => {
								e.stopPropagation();
								handleClickOnSavedAds(row);
							}}
						>
							block/unblock ads
						</Typography>
						<ArrowForwardIcon />
					</Box>
				) : null}
			</Box>
		</Box>
	);
};
