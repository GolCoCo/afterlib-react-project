import React from 'react';
import {Box, styled} from '@mui/material';
import ProgressBar from 'app/shared-components/ProgressBar';
import PageHeader from './components/PageHeader';
import PreviousSearch from './components/PreviousSearch';
import Recommendations from './components/Recommendations';
import PopularCategories from './components/PopularCategories';
import ScalingPages from './components/ScalingPages';
import FusePageSimple from '@fuse/core/FusePageSimple';

const Root = styled(FusePageSimple)(({theme}) => ({
	'& .FusePageSimple-header': {
		backgroundColor: theme.palette.background.paper,
		borderBottomWidth: 1,
		borderStyle: 'solid',
		borderColor: theme.palette.divider,
	},
	'& .FusePageSimple-toolbar': {},
	'& .FusePageSimple-content': {},
	'& .FusePageSimple-sidebarHeader': {},
	'& .FusePageSimple-sidebarContent': {},
}));

const HomePage = () => {
	return (
		<Root
			content={
				<Box className="w-full flex justify-center align-middle">
					<Box className="w-full p-[32px] lg:mt-[16px] lg:w-7/12 lg:p-[16px]">
						<PageHeader />
						<PreviousSearch />
						<Recommendations />
						<PopularCategories />
						<ScalingPages />
					</Box>
				</Box>
			}
			scroll="content"
		/>
	);
};

export default HomePage;
