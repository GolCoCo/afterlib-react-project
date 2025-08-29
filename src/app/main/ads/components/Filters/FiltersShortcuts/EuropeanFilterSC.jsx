import React from 'react';
import {EuropeIcon} from 'app/shared-components/svgs';
import {EuropeanFilterMenu} from '../AllFilters/European';
import FilterShotcut from 'app/shared-components/Filters/FilterShotcut';
import {ThemeColor} from '../util';

const EuropeanFilterSC = React.memo(() => {
	return (
		<FilterShotcut
			FilterComponent={EuropeanFilterMenu}
			IconComponent={EuropeIcon}
			displayName="EU ads filters"
			id="time-period-list-menu-sc"
			controlName="time-period-menu-sc"
			ThemeColor={ThemeColor}
			iconSize={14}
		></FilterShotcut>
	);
});

export default EuropeanFilterSC;
