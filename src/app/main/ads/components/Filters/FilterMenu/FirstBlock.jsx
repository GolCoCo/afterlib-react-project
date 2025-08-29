import React from 'react';
import { StyledFilterMenuBox } from './AdvancedFilter';
import ActiveAds from './SubComponents/ActiveAds';
import PercentageChange from './SubComponents/PercentageChange';
import Performance from './SubComponents/Performance';
import TrendFactor from './SubComponents/TrendFactor';
import CreationDate from './SubComponents/CreationDate';

export default function FirstBlock({}) {
	return (
        <StyledFilterMenuBox className='border p-8 rounded-12 flex flex-col'>
			<ActiveAds />
            <PercentageChange />
			<Performance />
			<TrendFactor />
			<CreationDate />
        </StyledFilterMenuBox>
	);
}