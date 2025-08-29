import React from 'react';
import { TimePeriodIcon } from 'app/shared-components/svgs';
import {TimePeriodMenu} from '../AllFilters/TimePeriod';
import {ThemeColor} from '../util';
import FilterShotcut from 'app/shared-components/Filters/FilterShotcut';

const TimePeriodSC = React.memo(() => {
	return (
		<FilterShotcut
			FilterComponent={TimePeriodMenu}
			IconComponent={TimePeriodIcon}
			displayName="Creation Date"
			id="time-period-list-menu-sc"
			controlName="time-period-menu-sc"
			ThemeColor={ThemeColor}
		></FilterShotcut>
	);
});

export default TimePeriodSC;
