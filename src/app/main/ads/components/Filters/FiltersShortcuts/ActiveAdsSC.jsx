import React from 'react';
import {ActiveAdsMenu} from '../AllFilters/ActiveAds';
import FilterShotcut from 'app/shared-components/Filters/FilterShotcut';
import {DuplicationIcon} from 'app/shared-components/svgs';
import {ThemeColor} from '../util';

export default function ActiveAdsSC() {
	return (
		<FilterShotcut
			FilterComponent={ActiveAdsMenu}
			IconComponent={DuplicationIcon}
			displayName="Active ads"
			id="active-ads-list-menu-sc"
			controlName="active-ads-menu-sc"
			ThemeColor={ThemeColor}
		></FilterShotcut>
	);
}
