import React from 'react';
import {RocketIcon} from 'app/shared-components/svgs';
import {TrendFactorMenu} from '../AllFilters/TrendFactor';
import FilterShotcut from 'app/shared-components/Filters/FilterShotcut';
import {ThemeColor} from '../util';

export default function TrendFactorSC() {
	return (
		<FilterShotcut
			FilterComponent={TrendFactorMenu}
			IconComponent={RocketIcon}
			displayName="Trend Factor"
			id="trend-factor-list-menu-sc"
			controlName="trend-factor-menu-sc"
			ThemeColor={ThemeColor}
		></FilterShotcut>
	);
}
