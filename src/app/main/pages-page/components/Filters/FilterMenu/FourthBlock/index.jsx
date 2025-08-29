import React, {useRef, useState} from 'react';
import {StyledFilterMenuBox} from '../AdvancedFilter';
import Category from './Category';
import Technology from './Technology';
import Country from './Country';

export default function FourthBlock({}) {
	return (
		<StyledFilterMenuBox className="border p-8 rounded-12 flex flex-col">
			<Category />
			<Technology />
			<Country />
		</StyledFilterMenuBox>
	);
}
