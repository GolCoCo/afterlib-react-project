import React, {useRef, useState} from 'react';
import {StyledFilterMenuBox} from '../AdvancedFilter';
import Instagram from './Instagram';
import FacebookLikes from './FacebookLikes';

export default function FifthBlock() {
	return (
		<StyledFilterMenuBox className="border p-8 rounded-12 flex flex-col">
			<FacebookLikes />
			<Instagram />
		</StyledFilterMenuBox>
	);
}
