import React from 'react';
import {Box, styled, InputBase, Tooltip} from '@mui/material';
import TempTooltip from './TempTooltip';

const StyleInput = styled(({color, ...props}) => <InputBase {...props} />)(({color}) => ({
	input: {
		fontWeight: 400,
		fontSize: 12,
		height: 16,
		color: {color},
		width: 338,
	},
}));

const StoreIcon = styled('div')({
	cursor: 'pointer',
	'.info-icon': {
		display: 'none',
	},
	'&:hover .store-icon': {
		display: 'none',
	},
	'&:hover .info-icon': {
		display: 'inline-block',
	},
});

const CollectionStoreIcon = ({stroke}) => {
	return (
		<StoreIcon>
			<div className="store-icon">
				<svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
					<path
						d="M12.3333 6.74725V10.3332C12.3333 11.4377 11.4379 12.3332 10.3333 12.3332H3.66667C2.5621 12.3332 1.66667 11.4377 1.66667 10.3332V6.74725M4 5.49984C4 6.32826 3.32843 6.99984 2.5 6.99984C1.75865 6.99984 1.14292 6.46203 1.02166 5.75528C0.992857 5.58738 1.02176 5.41641 1.06477 5.25157L1.60996 3.16166C1.8397 2.281 2.63506 1.6665 3.54519 1.6665H10.4548C11.3649 1.6665 12.1603 2.281 12.39 3.16166L12.9352 5.25157C12.9782 5.41641 13.0071 5.58738 12.9783 5.75528C12.8571 6.46203 12.2413 6.99984 11.5 6.99984C10.6716 6.99984 10 6.32826 10 5.49984M4 5.49984C4 6.32826 4.67157 6.99984 5.5 6.99984C6.32843 6.99984 7 6.32826 7 5.49984M4 5.49984L4.33333 1.6665M7 5.49984C7 6.32826 7.67157 6.99984 8.5 6.99984C9.32843 6.99984 10 6.32826 10 5.49984M7 5.49984V1.6665M10 5.49984L9.66667 1.6665"
						stroke={stroke}
						strokeWidth="1.5"
						strokeLinecap="round"
						strokeLinejoin="round"
					/>
				</svg>
			</div>
			<div className="info-icon pt-6">
				<svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
					<path
						d="M7 4.33333H7.00667M7 9.66667V6H6.33333M7 9.66667H6.33333M7 9.66667H7.66667M7 13C10.3137 13 13 10.3137 13 7C13 3.68629 10.3137 1 7 1C3.68629 1 1 3.68629 1 7C1 10.3137 3.68629 13 7 13Z"
						stroke="#D12626"
						strokeWidth="1.5"
						strokeLinecap="round"
						strokeLinejoin="round"
					/>
				</svg>
			</div>
		</StoreIcon>
	);
};

const DeleteIcon = styled('div')({
	display: 'none',
	cursor: 'pointer',
	'&:hover svg path': {
		stroke: 'red',
	},
});

const CollectionDeleteIcon = () => {
	return (
		<DeleteIcon className="DeleteIcon">
			<svg width="10" height="14" viewBox="0 0 10 14" fill="none" xmlns="http://www.w3.org/2000/svg">
				<path
					d="M1 2.33333H9M3 2.33333V2.33333C4.05128 1.10684 5.94872 1.10684 7 2.33333V2.33333M3.66667 12.3333H6.33333C7.4379 12.3333 8.33333 11.4379 8.33333 10.3333V5.33333C8.33333 4.78105 7.88562 4.33333 7.33333 4.33333H2.66667C2.11438 4.33333 1.66667 4.78105 1.66667 5.33333V10.3333C1.66667 11.4379 2.5621 12.3333 3.66667 12.3333Z"
					stroke="#9696B2"
					strokeWidth="1.5"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
			</svg>
		</DeleteIcon>
	);
};

const StyleBox = styled(Box)(() => ({
	display: 'flex',
	flexDirection: 'row',
	alignItems: 'center',
	justifyContent: 'space-between',
	padding: '12px 0',
	gap: 8,
	height: 40,
	width: '100%',
	borderBottom: '0.5px solid #ECEFF5',
	'&:hover .DeleteIcon': {
		display: 'inline-flex',
	},
}));

const TempInput = ({placeholder, stroke, color, value, onFocus, onChange, onDelete}) => {
	return (
		<StyleBox>
			<TempTooltip title="We are looking for ads & pages on links you have provided" placement="left">
				<span>
					<CollectionStoreIcon stroke={stroke} />
				</span>
			</TempTooltip>
			<Box className="w-full pt-1">
				<StyleInput placeholder={placeholder} value={value} color={color} onChange={onChange} onFocus={onFocus} />
			</Box>
			<Box className="flex items-center" onClick={onDelete}>
				<CollectionDeleteIcon />
			</Box>
		</StyleBox>
	);
};

export default TempInput;
