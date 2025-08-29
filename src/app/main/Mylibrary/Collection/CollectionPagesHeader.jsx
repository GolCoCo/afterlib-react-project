import React, {useEffect, useState} from 'react';
import {Box, styled} from '@mui/material';
import AdsPages from './PagesFilters/AdsPages';
import Options from './PagesFilters/Options';
import Filters from '../../pages-page/components/Filters';

export default function PageHeader({title, isFilterMenuShow, setIsFilterMenuShow}) {
	return (
		<Box>
			<Box className="flex flex-col items-start gap-16 w-full">
				<p className="font-bold text-[24px]">{title}</p>
				<Box className="flex gap-8 items-center h-[3.2rem]">
					<AdsPages />
					<Options type="pages" />
				</Box>
				<Box className="flex w-full">
					<Box className="pb-7 w-full">
						<Filters isFilterMenuShow={isFilterMenuShow} setIsFilterMenuShow={setIsFilterMenuShow} />
					</Box>
				</Box>
			</Box>
		</Box>
	);
}
