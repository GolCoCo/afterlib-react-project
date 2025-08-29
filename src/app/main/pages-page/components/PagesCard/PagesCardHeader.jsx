import {Typography} from '@mui/material';
import {Box} from '@mui/system';
import React from 'react';

export default function PagesCardHeader({cardData}) {
	return (
		<Box className="flex items-center justify-between w-full px-12">
			<Box className="flex items-center space-x-12">
				<Box className="w-40 h-40 overflow-hidden rounded-4">
					<img
						src={
							cardData?.media.length > 0
								? `${import.meta.env.REACT_APP_CDN_URL}/${cardData?.media[0].url}`
								: '/assets/afterlib/images/meta-images/page-default.png'
						}
						alt="ad-card"
						onError={(e) => (e.target.src = '/assets/afterlib/images/meta-images/page-default.png')}
						className="w-auto h-full"
					/>
				</Box>
				<Typography variant="subtitle1" color="text.text_dark" className={`text-14 font-bold`}>
					{cardData?.pageName}
				</Typography>
			</Box>
		</Box>
	);
}
