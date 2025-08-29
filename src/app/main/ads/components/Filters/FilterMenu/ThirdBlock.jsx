import React from 'react';
import { StyledFilterMenuBox } from './AdvancedFilter';
import Category from './SubComponents/Category';
import Technology from './SubComponents/Technology';
import Country from './SubComponents/Country';
import PublisherPlatform from './SubComponents/PublisherPlatform';

export default function ThirdBlock({}) {
	return (
        <StyledFilterMenuBox className='border p-8 rounded-12 flex flex-col'>
            <Category />
            <Technology />
			<Country />
			<PublisherPlatform />
        </StyledFilterMenuBox>
	);
}