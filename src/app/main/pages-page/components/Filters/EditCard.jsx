import {useState, useEffect, useRef} from 'react';
import {Box, styled, Menu} from '@mui/material';
import {
	EditIcon,
	CheckIcon,
	ReachIcon,
	UniqueIcon,
	DupIcon,
	DuplicationIcon,
	InstagramIcon,
	CategoryIcon,
	CreationdatePagesIcon,
	FacebookIcon,
	MediaIcon,
} from 'app/shared-components/svgs';
import StyledCheckBox from 'app/shared-components/StyledCheckbox';
import {useDispatch, useSelector} from 'react-redux';
import {saveCardFilter, selectPagesData} from '../../store/pagesSlice';

const StyledFilterMenu = styled(({overFlow, ...otherProps}) => <Menu {...otherProps} />)(({overFlow}) => ({
	'& .MuiPaper-root': {
		boxShadow: '0px 4px 6px 8px rgba(53, 35, 10, 0.08)',
		borderRadius: 8,
		minWidth: 282,
		left: 312,
		overflow: overFlow,
	},
	'& .MuiList-root': {
		padding: '0px',
	},
}));

const StyledTitleBox = styled(Box)(({theme}) => ({
	display: 'flex',
	flexDirection: 'row',
	alignItems: 'center',
	justifyContent: 'space-between',
	width: '100%',
	height: 32,
	padding: 6,
	gap: 6,
	color: theme.palette.background.bg_color,
	fontSize: 10,
	fontWeight: 500,
	fontFamily: 'Roboto',
	backgroundColor: '#F5F5F5',
}));

const StyledSaveButton = styled(Box)(() => ({
	display: 'flex',
	alignItems: 'center',
	gap: 4,
	padding: 4,
	cursor: 'pointer',
	borderRadius: 4,
	height: 20,
	':hover': {
		border: '1px solid #BFBFBF',
	},
}));

const StyledItem = styled(Box)(({theme}) => ({
	display: 'flex',
	alignItems: 'center',
	justifyContent: 'space-between',
	gap: 8,
	padding: '6px 8px',
	borderRadius: 4,
	height: 32,
	color: '#242424',
	fontSize: 14,
	fontWeight: 500,
	cursor: 'pointer',
}));

const StyledItemComponent = ({title, IconComponent, isChecked, tempCardFilter, setTempCardFilter}) => {
	const [checked, setChecked] = useState(isChecked);

	useEffect(() => {
		setChecked(isChecked);
	}, [isChecked]);

	const EditCardFilter = () => {
		setChecked((prevState) => !prevState);
		const updateCardFilter = Object.entries(tempCardFilter).map((item) => {
			if (title.startsWith(item[0])) return [item[0], !checked];
			else return item;
		});
		const updateCardFilterAsObject = updateCardFilter.reduce((obj, [key, value]) => {
			obj[key] = value;
			return obj;
		}, {});
		setTempCardFilter(updateCardFilterAsObject);
	};

	return (
		<StyledItem onClick={EditCardFilter}>
			<Box className="flex gap-8 w-full">
				<IconComponent size="20" />
				<p>{title}</p>
			</Box>
			<StyledCheckBox className="pr-2" checked={checked} />
		</StyledItem>
	);
};

export const EditCard = () => {
	const dispatch = useDispatch();
	const {cardFilter} = useSelector(selectPagesData);
	const [tempCardFilter, setTempCardFilter] = useState([]);

	useEffect(() => {
		setTempCardFilter(cardFilter);
	}, [cardFilter]);

	const anchorElRef = useRef(null);
	const [anchorEl, setAnchorEl] = useState(null);
	const open = Boolean(anchorEl);

	const handleClick = () => {
		setAnchorEl(anchorElRef.current);
	};

	const handleClose = () => {
		setAnchorEl(null);
	};

	const handleSave = () => {
		dispatch(saveCardFilter(tempCardFilter));
		handleClose();
	};

	return (
		<>
			<Box
				className="flex justify-center items-center p-8 gap-4 h-[3.2rem] rounded-8 bg-[#FFFFFF] cursor-pointer"
				sx={{
					border: '0.5px solid #D0D0D0',
				}}
				ref={anchorElRef}
				onClick={handleClick}
			>
				<EditIcon />
				<pre>
					<p className="text-[#242424] text-12 font-medium pt-1">Edit card</p>
				</pre>
			</Box>

			<StyledFilterMenu id="menu" anchorEl={anchorEl} open={open} onClose={handleClose}>
				<StyledTitleBox>
					<p
						className="flex items-center justify-center cursor-pointer h-[2rem] p-4 gap-4 text-[#3D3D3D]"
						onClick={() => {
							handleClose();
							dispatch(saveCardFilter(cardFilter));
						}}
					>
						Cancel
					</p>
					<StyledSaveButton onClick={handleSave}>
						<CheckIcon size={12} stroke="#3D3D3D" />
						Save
					</StyledSaveButton>
				</StyledTitleBox>
				<Box className="p-4">
					<StyledItemComponent
						title="Page audience reach"
						IconComponent={ReachIcon}
						isChecked={cardFilter.Page}
						tempCardFilter={tempCardFilter}
						setTempCardFilter={setTempCardFilter}
					/>
					<StyledItemComponent
						title="Unique ads"
						IconComponent={UniqueIcon}
						isChecked={cardFilter.Unique}
						tempCardFilter={tempCardFilter}
						setTempCardFilter={setTempCardFilter}
					/>
					<StyledItemComponent
						title="Total ads"
						IconComponent={DuplicationIcon}
						isChecked={cardFilter.Total}
						tempCardFilter={tempCardFilter}
						setTempCardFilter={setTempCardFilter}
					/>
					<StyledItemComponent
						title="Ads duplication rate"
						IconComponent={DupIcon}
						isChecked={cardFilter.Ads}
						tempCardFilter={tempCardFilter}
						setTempCardFilter={setTempCardFilter}
					/>
					<StyledItemComponent
						title="Media"
						IconComponent={MediaIcon}
						isChecked={cardFilter.Media}
						tempCardFilter={tempCardFilter}
						setTempCardFilter={setTempCardFilter}
					/>
					<StyledItemComponent
						title="Category"
						IconComponent={CategoryIcon}
						isChecked={cardFilter.Category}
						tempCardFilter={tempCardFilter}
						setTempCardFilter={setTempCardFilter}
					/>
					<StyledItemComponent
						title="Creation date"
						IconComponent={CreationdatePagesIcon}
						isChecked={cardFilter.Creation}
						tempCardFilter={tempCardFilter}
						setTempCardFilter={setTempCardFilter}
					/>
					<StyledItemComponent
						title="Facebook followers"
						IconComponent={FacebookIcon}
						isChecked={cardFilter.Facebook}
						tempCardFilter={tempCardFilter}
						setTempCardFilter={setTempCardFilter}
					/>
					<StyledItemComponent
						title="Instagram followers"
						IconComponent={InstagramIcon}
						isChecked={cardFilter.Instagram}
						tempCardFilter={tempCardFilter}
						setTempCardFilter={setTempCardFilter}
					/>
				</Box>
			</StyledFilterMenu>
		</>
	);
};
