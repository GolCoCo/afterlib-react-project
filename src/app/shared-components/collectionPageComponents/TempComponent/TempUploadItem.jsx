import {Box, Button, styled} from '@mui/material';
import {useEffect, useState} from 'react';

const CollectionUploadItemDeleteIcon = () => {
	return (
		<svg width="8" height="8" viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg">
			<path
				d="M1.33301 1.3335L6.66634 6.66683M6.66634 1.3335L1.33301 6.66683"
				stroke="#9696B2"
				strokeWidth="1.5"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</svg>
	);
};

const StyleDiv = styled(Button)(({theme}) => ({
	display: 'flex',
	flexDirection: 'row',
	justifyContent: 'center',
	alignItems: 'center',
	padding: '6px 8px',
	gap: 4,
	height: 28,
	border: '0.5px solid #ECEFF5',
	background: theme.palette.secondary.main,
	borderRadius: 4,
	cursor: 'pointer',
}));

const StyleBox = styled(Box)(() => ({
	display: 'flex',
	flexDirection: 'row',
	justifyContent: 'center',
	alignItems: 'center',
	gap: 4,
	height: 16,
}));

const StyleFileNameP = styled('p')(() => ({
	fontFamily: 'Roboto',
	fontStyle: 'normal',
	fontWeight: 400,
	fontSize: 12,
	color: '#3E3E66',
}));

const StyleFilePercentP = styled('p')(() => ({
	fontFamily: 'Roboto',
	fontStyle: 'normal',
	fontWeight: 400,
	fontSize: 12,
}));

const TempUploadItem = ({fileName, uploadError, percent, onDelete}) => {
	const [showPercent, setShowPercent] = useState(true);

	useEffect(() => {
		if (percent == 100) setShowPercent(false);
	}, [percent]);
	return (
		<StyleDiv onClick={onDelete}>
			<StyleBox>
				<StyleFileNameP>{fileName}</StyleFileNameP>
				{showPercent && <StyleFilePercentP className="text-[#50CD89]">upload...{percent}%</StyleFilePercentP>}
				{uploadError && <StyleFilePercentP className="text-[#D12626]">Failed to upload</StyleFilePercentP>}
			</StyleBox>
			<Box className="cursor-pointer">
				<CollectionUploadItemDeleteIcon />
			</Box>
		</StyleDiv>
	);
};

export default TempUploadItem;
