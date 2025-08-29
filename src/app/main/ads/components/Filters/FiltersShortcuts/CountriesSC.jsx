import React from 'react';
import {FlagIcon} from 'app/shared-components/svgs';
import {CountriesMenu} from '../AllFilters/Countries';
import {ThemeColor} from '../util';
import FilterShotcut from 'app/shared-components/Filters/FilterShotcut';

const CountriesSC = React.memo(() => {
	return (
		<FilterShotcut
			FilterComponent={CountriesMenu}
			IconComponent={FlagIcon}
			displayName="Country"
			id="countries-list-menu-sc"
			controlName="countries-menu-sc"
			ThemeColor={ThemeColor}
		></FilterShotcut>
	);
});

export default CountriesSC;
