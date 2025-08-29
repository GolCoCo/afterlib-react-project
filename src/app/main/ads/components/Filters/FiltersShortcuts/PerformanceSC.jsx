import React from 'react';
import {PerformanceIcon} from 'app/shared-components/svgs';
import {PerformanceMenu} from '../AllFilters/Performance';
import FilterShotcut from 'app/shared-components/Filters/FilterShotcut';
import {ThemeColor} from '../util';

export default function PerformanceSC() {
	return (
		<FilterShotcut
			FilterComponent={PerformanceMenu}
			IconComponent={PerformanceIcon}
			displayName="Performance"
			id="performance-list-menu-sc"
			controlName="performance-menu-sc"
			ThemeColor={ThemeColor}
		></FilterShotcut>
	);
}
