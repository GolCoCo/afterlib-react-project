import {styled, Box} from '@mui/material';
import {CollectionArrowForwardIcon, CheckIcon} from 'app/shared-components/svgs';

const StyleButton = styled(Box)(({stroke, textcolor}) => ({
	display: 'flex',
	justifyContent: 'center',
	alignItems: 'center',
	padding: 4,
	gap: 4,
	height: 20,
	minHeight: 20,
	backgroundColor: stroke,
	borderRadius: 4,
	fontFamily: 'Roboto',
	fontWeight: 500,
	fontSize: 10,
	color: textcolor,
	cursor: 'pointer',
}));

const TempButton = ({text, stroke, textcolor, ...rest}) => {
	return (
		<StyleButton stroke={stroke} textcolor={textcolor} {...rest}>
			{text}
			{text !== 'Add Stores' &&
				(stroke !== '#50CD89' ? <CollectionArrowForwardIcon stroke={textcolor} /> : <CheckIcon size={16} stroke="#052C17" />)}
		</StyleButton>
	);
};

export default TempButton;
