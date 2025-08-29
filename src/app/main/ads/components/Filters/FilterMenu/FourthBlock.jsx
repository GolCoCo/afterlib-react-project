import React from 'react';
import { StyledFilterMenuBox } from './AdvancedFilter';
import Language from './SubComponents/Language';
import DisplayFormat from './SubComponents/DisplayFormat';
import CallToAction from './SubComponents/CallToAction';

export default function FourthBlock({}) {

	return (
        <StyledFilterMenuBox className='border p-8 rounded-12 flex flex-col'>
			<Language />
			<DisplayFormat />
			<CallToAction />
        </StyledFilterMenuBox>
	);
}