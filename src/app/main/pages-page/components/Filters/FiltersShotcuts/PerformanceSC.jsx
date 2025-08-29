import React from 'react';
import {PerformanceIcon} from 'app/shared-components/svgs';
import {PerformanceMenu} from '../AllFilters/Performance';
import PagesFilterShortcut from 'app/shared-components/Filters/PagesFilterShortcut';

export default function PerformanceSC({active = false}) {
	return (
		<PagesFilterShortcut
			active={active}
			FilterComponent={PerformanceMenu}
			IconComponent={PerformanceIcon}
			displayName="Performance"
			id="trend-factor-list-menu-sc"
			controlName="trend-factor-menu-sc"
		></PagesFilterShortcut>
	);
}
