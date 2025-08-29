import React from 'react';
import {EuropeIcon} from 'app/shared-components/svgs';
import {EuropeanTargetedMenu} from '../AllFilters/EuropeanTargeted';
import {ThemeColor} from '../util';
import FilterShotcut from 'app/shared-components/Filters/FilterShotcut';

export default function EuropeanTargetedSC() {
	return (
		<FilterShotcut
			FilterComponent={EuropeanTargetedMenu}
			IconComponent={EuropeIcon}
			displayName="European Targeted"
			id="pp-list-menu-sc"
			controlName="pp-menu-sc"
			ThemeColor={ThemeColor}
		></FilterShotcut>
	);
}
