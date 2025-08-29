import React from 'react';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import {TickSuccessIcon, UncheckTickIcon} from 'app/shared-components/svgs';
import ReactPlayer from 'react-player';

export default function TutorialVideo({video, index}) {
	return (
		<Paper className="rounded-8 shadow-0 border-1 p-16 mb-16">
			{/* Header */}
			<Box className="flex justify-between items-center mb-16">
				<Box className="flex items-center space-x-6">
					<Typography color="text.secondary" className="text-12 md:text-18 font-bold flex items-center space-x-6">
						<span>
							{index + 1}. {video.name}
						</span>
						{video.Icon && (
							<span>
								<video.Icon />
							</span>
						)}
					</Typography>
				</Box>

				{!video.isFinished && (
					<Typography className="flex items-center space-x-6">
						<span className="text-12 md:text-16">Finished</span>
						<span>
							<TickSuccessIcon />
						</span>
					</Typography>
				)}
				{video.isFinished && (
					<Typography className="flex items-center space-x-6">
						<span className="text-12 md:text-16">Not finished</span>
						<span>
							<UncheckTickIcon />
						</span>
					</Typography>
				)}
			</Box>
			{/* <ReactPlayer controls={true} width="100%" url={video.url} /> */}
			<div dangerouslySetInnerHTML={{__html: video.url}} />
		</Paper>
	);
}
