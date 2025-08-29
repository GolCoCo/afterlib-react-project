import React, {useEffect, useState} from 'react';
import {Box, styled, Typography} from '@mui/material';
import {useTheme} from '@mui/material/styles';
import {makeKiroText} from 'app/utils/index';

const StyledBox = styled(Box)(({theme}) => ({
	border: 'solid 1px ' + theme.palette.text.primary_10,
}));

export default function SelectedRangeGroupFlat({range, Icon, noLimit}) {
	const [show, setShow] = useState(false);
	const theme = useTheme();

	useEffect(() => {
		if (Array.isArray(range)) {
			setShow(range.length >= 2);
		}
	}, [range]);
	if (!show || !Boolean(range)) {
		return <></>;
	}

	let title = range[0] + ' to ' + (range[1] === noLimit ? makeKiroText(range[1]) + '+' : range[1]);

	return (
		<StyledBox className="flex rounded py-2 pl-2 pr-4 mr-6">
			<Box className="h-16 w-16 flex items-center justify-center px-2">
				<Icon stroke={theme.palette.text.primary} />
			</Box>
			<Box className="websites-groups flex items-center space-x-4 h-16 rounded-4 pl-6">
				<Typography color="text.primary" className="text-12 font-medium capitalize">
					{title}
				</Typography>
			</Box>
		</StyledBox>
	);
}
