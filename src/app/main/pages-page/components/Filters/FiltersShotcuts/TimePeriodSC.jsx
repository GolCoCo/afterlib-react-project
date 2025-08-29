import React from 'react';
import { TimePeriodIcon } from 'app/shared-components/svgs';
import {TimePeriodMenu} from '../AllFilters/TimePeriod';
import PagesFilterShortcut from 'app/shared-components/Filters/PagesFilterShortcut';

export default function TimePeriodSC({active = false}) {
	return (
		<PagesFilterShortcut
			active={active}
			FilterComponent={TimePeriodMenu}
			IconComponent={TimePeriodIcon}
			displayName="Creation Date"
			id="time-period-list-menu-sc"
			controlName="time-period-menu-sc"
		></PagesFilterShortcut>
	);
}
