import {useState, useEffect} from 'react';
import {Box, styled} from '@mui/material';
import StyledCheckBox from 'app/shared-components/StyledCheckbox';
import {useDispatch, useSelector} from 'react-redux';

const StyleCheckBoxComponent = styled(Box)(({theme}) => ({
	display: 'flex',
	flexDirection: 'row',
	alignItems: 'center',
	width: '100%',
	height: 32,
	padding: 8,
	border: 'none',
	borderRadius: 4,
	backgroundColor: theme.palette.primary,
	'&:hover': {
		backgroundColor: '#F5F5FA',
	},
	'&:hover .option svg path': {
		fill: 'none',
	},
}));

const StyleP = styled('p')(({theme}) => ({
	width: '100%',
	height: 20,
	fontFamily: 'Roboto',
	fontStyle: 'normal',
	fontWeight: 500,
	fontSize: 14,
	display: 'flex',
	alignItems: 'center',
	color: theme.palette.secondary,
	whiteSpace: 'nowrap',
	overflow: 'hidden',
	textOverflow: 'ellipsis',
	cursor: 'pointer',
}));

export const DropDown = ({item, tempAdsCheckedList, setTempAdsCheckedList}) => {
	const [isChecked, setIsChecked] = useState(item.isChecked);

	useEffect(() => {
		setIsChecked(item.isChecked);
	}, [item.isChecked]);

	const check = () => {
		setIsChecked((prevIsChecked) => !prevIsChecked);
		const updateTempPagesCheckedList = tempAdsCheckedList.map((_) => {
			if (_.title == item.title) {
				return {
					id: _.id,
					title: _.title,
					isChecked: !isChecked,
				};
			} else return _;
		});
		setTempAdsCheckedList(updateTempPagesCheckedList);
	};

	return (
		<StyleCheckBoxComponent>
			<StyledCheckBox className="pl-0" checked={isChecked} />
			<StyleP onClick={check}>{item.title}</StyleP>
		</StyleCheckBoxComponent>
	);
};