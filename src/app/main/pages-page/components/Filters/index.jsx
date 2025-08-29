import React, {useState} from 'react';
import {Box, Divider, useTheme, useMediaQuery, styled} from '@mui/material';
import FiltersShotcuts from './FiltersShotcuts';
import SimpleSearch from 'app/shared-components/SearchComponent/SimpleSearch';
import {EditIcon, PagesGridIcon, PagesListIcon} from 'app/shared-components/svgs';
import {changeIsShowGridList, selectPagesData} from '../../store/pagesSlice';
import {useSelector, useDispatch} from 'react-redux';
import {EditCard} from './EditCard';
import {AdvancedSearchInputBox} from 'app/shared-components/search/AdvancedSearchInputBox';
import SortComponent from '../SortComponent';

const StyledBox = styled(Box)(() => ({
	display: 'flex',
	justifyContent: 'center',
	alignItems: 'center',
	padding: 8,
	gap: 4,
	borderRadius: 8,
	cursor: 'pointer',
}));

export default function Filters({handleClose, isFilterMenuShow, setIsFilterMenuShow}) {
	const theme = useTheme();
	const matchesXS = useMediaQuery(theme.breakpoints.down('sm'));
	const matchesSM = useMediaQuery(theme.breakpoints.between('sm', 'lg'));

	const dispatch = useDispatch();
	const {isShowGridList} = useSelector(selectPagesData);

	const [isSelected, setIsSelected] = useState(!isShowGridList ? 'list' : 'card');

	return (
		<Box className={`flex items-center justify-between gap-8 w-full ${matchesXS ? ' flex-col' : ''}`}>
			<Box className={`flex gap-8 ${matchesSM || matchesXS ? ' flex-wrap' : ''}`}>
				<FiltersShotcuts isFilterMenuShow={isFilterMenuShow} setIsFilterMenuShow={setIsFilterMenuShow} />
				<SortComponent />
				<AdvancedSearchInputBox hasAdvancedSearch={false} searchFor="pages_library" />
				{/* <SimpleSearch filterType="pages_library" /> */}
			</Box>
			<Box className={`flex items-start gap-8 h-[3.2rem] ${matchesSM || matchesXS ? 'w-full' : ''}`}>
				<Box className="flex items-center gap-2 h-full">
					<StyledBox
						onClick={() => {
							handleClose();
							dispatch(changeIsShowGridList(true));
							setIsSelected('card');
						}}
						className={`${isSelected == 'card' && ' border-1 border-[#D0D0D0] bg-[#FFFFFF]'}`}
					>
						<PagesGridIcon />
					</StyledBox>
					<StyledBox
						onClick={() => {
							handleClose();
							dispatch(changeIsShowGridList(false));
							setIsSelected('list');
						}}
						className={`${isSelected == 'list' && ' border-1 border-[#D0D0D0] bg-[#FFFFFF]'}`}
					>
						<PagesListIcon />
					</StyledBox>
				</Box>
				<EditCard />
			</Box>
		</Box>
	);
}
