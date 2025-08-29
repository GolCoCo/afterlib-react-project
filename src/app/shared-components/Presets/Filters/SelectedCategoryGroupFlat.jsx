import React, {useEffect, useState} from 'react';
import {Box, styled, Typography} from '@mui/material';
import {useTheme} from '@mui/material/styles';
import {categoryList} from '../../../main/ads/components/Filters/util';

const StyledBox = styled(Box)(({theme}) => ({
	border: 'solid 1px ' + theme.palette.text.primary_10,
}));

export default function SelectedCategoryGroupFlat({filter, show, Icon}) {
	if (!show || !Boolean(filter)) {
		return <></>;
	}
	const [showText, setShowText] = useState('');
	const theme = useTheme();

	useEffect(() => {
		let filterLength = filter.length;
		let filtersArray = categoryList.filter((category) => filter.includes(category.value));

		let text = filtersArray
			.filter((val, index) => index <= 2)
			.map((val, key) => val.label)
			.join(', ');
		if (filterLength > 3) text += '+' + (filterLength - 3);

		setShowText(text);
	}, [filter]);

	return (
		<StyledBox className="flex rounded py-2 pl-2 pr-4 mr-6">
			<Box className="h-16 w-16 flex items-center justify-center px-2">
				<Icon stroke={theme.palette.text.primary} />
			</Box>
			<Box className="websites-groups flex items-center space-x-4 pl-6 h-16">
				<Typography
					color="text.primary"
					className="text-12 font-medium capitalize"
					style={{
						overflow: 'hidden',
						textOverflow: 'ellipsis',
						display: '-webkit-box',
						WebkitBoxOrient: 'vertical',
						whiteSpace: 'normal',
						WebkitLineClamp: 1, // Number of lines to show before truncating
					}}
				>
					{showText}
				</Typography>
			</Box>
		</StyledBox>
	);
}
