import {Box, styled} from '@mui/material';
import React, {useState} from 'react';
import AdsPages from './PagesFilters/AdsPages';
import Options from './PagesFilters/Options';
import Filters from '../../ads/components/Filters';

export default function AdsHeader({title,isFilterMenuShow, setIsFilterMenuShow}) {
	return (
		<Box>
			<Box className="flex flex-col items-start gap-16 w-full">
				<p className="font-bold text-[24px]">{title}</p>
				<Box className="flex gap-8 items-center h-[3.2rem]">
					<AdsPages />
					<Options type="ads" />
				</Box>
				<Box className="flex w-full justify-between">
					<Filters isFilterMenuShow={isFilterMenuShow} setIsFilterMenuShow={setIsFilterMenuShow} />
				</Box>
			</Box>
		</Box>
	);
}
