import {Box, InputBase, styled} from '@mui/material';

const CollectionUploadIcon = ({stroke}) => {
	return (
		<svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
			<path
				d="M9.16634 2H5.83301C4.72844 2 3.83301 2.89543 3.83301 4V12C3.83301 13.1046 4.72844 14 5.83301 14H11.1663C12.2709 14 13.1663 13.1046 13.1663 12V6M9.16634 2L13.1663 6M9.16634 2V5C9.16634 5.55228 9.61406 6 10.1663 6H13.1663M6.49967 8.66667H10.4997M6.49967 11.3333H10.4997"
				stroke={stroke}
				strokeWidth="1.5"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</svg>
	);
};

const StyleBox = styled(Box)(({theme}) => ({
	display: 'flex',
	flexDirection: 'row',
	justifyContent: 'center',
	alignItems: 'center',
	padding: '32px 8px',
	gap: 4,
	width: '100%',
	height: 80,
	maxHeight: 80,
	border: '1px dashed #D0D0D0',
	cursor: 'pointer',
	overflow: 'hidden',
	borderRadius: 12,
	color: '#9696B2',
	stroke: '#999999',
	'&:hover .uploadString': {
		color: theme.palette.background.bg_color,
	},
	'&:hover .uploadIcon': {
		stroke: '#242424',
	},
}));

const TempUpload = ({onUpload, fileInputRef, handleFileChange}) => {
	return (
		<StyleBox onClick={onUpload}>
			<div className="uploadIcon">
				<CollectionUploadIcon />
			</div>
			<p className="uploadString">or upload xls file with saved links</p>
			<input className="hidden" accept=".xls" type="file" ref={fileInputRef} onChange={handleFileChange} />
		</StyleBox>
	);
};

export default TempUpload;
