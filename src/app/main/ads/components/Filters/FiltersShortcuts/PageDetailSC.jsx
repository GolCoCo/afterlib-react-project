import React from 'react';
import { PageDetailFilterIcon } from 'app/shared-components/svgs';
import {PageDetailFilterMenu} from '../AllFilters/PageDetail';
import FilterShotcut from 'app/shared-components/Filters/FilterShotcut';
import {ThemeColor} from '../util';

const PageDetailSC = React.memo(() => {
	return (
		<FilterShotcut
			FilterComponent={PageDetailFilterMenu}
			IconComponent={PageDetailFilterIcon}
			displayName="Page details"
			id="time-period-list-menu-sc"
			controlName="time-period-menu-sc"
			ThemeColor={ThemeColor}
		></FilterShotcut>
	);
});

export default PageDetailSC;
