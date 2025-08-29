import React from 'react';
import {Box, styled, Button, Typography} from '@mui/material';

const CollectionStoreIcon = () => {
	return (
		<div className="store-icon">
			<svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
				<path
					d="M12.3333 6.74725V10.3332C12.3333 11.4377 11.4379 12.3332 10.3333 12.3332H3.66667C2.5621 12.3332 1.66667 11.4377 1.66667 10.3332V6.74725M4 5.49984C4 6.32826 3.32843 6.99984 2.5 6.99984C1.75865 6.99984 1.14292 6.46203 1.02166 5.75528C0.992857 5.58738 1.02176 5.41641 1.06477 5.25157L1.60996 3.16166C1.8397 2.281 2.63506 1.6665 3.54519 1.6665H10.4548C11.3649 1.6665 12.1603 2.281 12.39 3.16166L12.9352 5.25157C12.9782 5.41641 13.0071 5.58738 12.9783 5.75528C12.8571 6.46203 12.2413 6.99984 11.5 6.99984C10.6716 6.99984 10 6.32826 10 5.49984M4 5.49984C4 6.32826 4.67157 6.99984 5.5 6.99984C6.32843 6.99984 7 6.32826 7 5.49984M4 5.49984L4.33333 1.6665M7 5.49984C7 6.32826 7.67157 6.99984 8.5 6.99984C9.32843 6.99984 10 6.32826 10 5.49984M7 5.49984V1.6665M10 5.49984L9.66667 1.6665"
					stroke="#9696B2"
					strokeWidth="1.5"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
			</svg>
		</div>
	);
};

const StyleBox = styled(Box)(() => ({
	display: 'flex',
	flexDirection: 'row',
	alignItems: 'center',
	padding: '12px 0',
	gap: 8,
	width: 374,
	height: 40,
	cursor: 'pointer',
}));

const TempAddLink = ({onClick}) => {
	return (
		<div>
			<StyleBox onClick={onClick}>
				<span>
					<CollectionStoreIcon />
				</span>
				<p className="text-[#999999] text-[12px] font-normal pt-1">Add one or multiple stores link</p>
			</StyleBox>
		</div>
	);
};

export default TempAddLink;
