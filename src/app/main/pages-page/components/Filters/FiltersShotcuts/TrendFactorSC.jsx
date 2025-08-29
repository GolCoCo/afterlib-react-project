import React from 'react';
import {RocketIcon} from 'app/shared-components/svgs';
import {TrendFactorMenu} from '../AllFilters/TrendFactor';
import PagesFilterShortcut from 'app/shared-components/Filters/PagesFilterShortcut';

export default function TrendFactorSC({active = false}) {
	return (
		<PagesFilterShortcut
			active={active}
			FilterComponent={TrendFactorMenu}
			IconComponent={RocketIcon}
			displayName="Trend"
			id="trend-factor-list-menu-sc"
			controlName="trend-factor-menu-sc"
		></PagesFilterShortcut>
	);
}
