import React, {useRef, useState} from 'react';
import {StyledFilterMenuBox} from '../AdvancedFilter';
import PerformanceFactor from './PerformanceFactor';
import TrendFactor from './TrendFactor';
import CreationDate from './CreationDate';

export default function SecondBlock() {
	return (
		<StyledFilterMenuBox className="border p-8 rounded-12 flex flex-col">
			<PerformanceFactor />
            <TrendFactor />
            <CreationDate />
		</StyledFilterMenuBox>
	);
}
