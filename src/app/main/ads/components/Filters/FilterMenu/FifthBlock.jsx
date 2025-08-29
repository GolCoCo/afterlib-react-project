import React from 'react';
import { StyledFilterMenuBox } from './AdvancedFilter';
import PageDetails from './SubComponents/PageDetails';
import ShopifyDetails from './SubComponents/ShopifyDetails';

export default function FifthBlock({}) {
	return (
        <StyledFilterMenuBox className='border p-8 rounded-12 flex flex-col'>
            <ShopifyDetails />
			<PageDetails />
        </StyledFilterMenuBox>
	);
}