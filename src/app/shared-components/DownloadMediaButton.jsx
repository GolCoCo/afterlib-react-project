import React from 'react';
import {DownloadIcon, ImageIcon} from './svgs';
import {Box, styled} from '@mui/material';

const StyledBox = styled(Box)(({theme}) => ({
	marginLeft: -8,
	marginRight: -8,
	paddingLeft: 8,
	paddingRight: 8,
	'& span': {
		color: theme.palette.text.primary,
	},
	'&:hover': {
		background: theme.palette.text.primary_10,
	},
	'& a': {
		textDecoration: 'none !important',
	},
	'& a:hover': {
		textDecoration: 'none',
	},
	'& svg path': {
		stroke: theme.palette.text.primary,
	},
}));

export default function DownlodButton({media, index, downloadLabel}) {
	const onClickDownloadAll = () => {
		media.forEach((file) => {
			const link = document.createElement('a');
			link.href = import.meta.env.REACT_APP_CDN_URL + '/' + file.url;
			link.download = file.url;
			link.target = '_blank';
			link.click();
		});
	};

	if (index < 0) {
		return (
			<StyledBox key={`download-all`} className="flex items-center justify-between h-32 cursor-pointer">
				<Box className="flex items-center space-x-8 w-full" onClick={onClickDownloadAll}>
					<DownloadIcon className="mx-2" />
					<span className="font-medium">Download all</span>
				</Box>
			</StyledBox>
		);
	}

	if (!Boolean(media.type)) {
		return <></>;
	}

	const mediaType = media.type.toLowerCase();
	const hasImg =
		mediaType.toLowerCase() === 'img' ||
		mediaType.toLowerCase() === 'card_img' ||
		mediaType.toLowerCase() === 'card_thumb' ||
		mediaType.toLowerCase() === 'thumb';
	const isThumb = mediaType === 'card_thumb' || mediaType === 'thumb';
	const hasVideo = mediaType === 'vid' || mediaType === 'card_vid';

	const downloadStr = (downloadLabel ? 'Download ' : '') + (hasImg ? 'Image ' : 'Video ') + (downloadLabel ? '' : index + 1);

	if (hasImg) {
		return (
			<StyledBox key={`download-${index}`} className="flex items-center justify-between h-32">
				<Box className="flex items-center space-x-8 w-full" component="a" download href={`${import.meta.env.REACT_APP_CDN_URL}/${media.url}`}>
					<ImageIcon />
					<span className="font-medium pt-2">{downloadStr}</span>
				</Box>
			</StyledBox>
		);
	}
	if (hasVideo) {
		return (
			<StyledBox key={`download-${index}`} className="flex items-center justify-between h-32">
				<Box className="flex items-center space-x-8 w-full" component="a" download href={`${import.meta.env.REACT_APP_CDN_URL}/${media.url}`}>
					<ImageIcon />
					<span className="font-medium pt-2">{downloadStr}</span>
				</Box>
			</StyledBox>
		);
	}
	return <></>;
}
