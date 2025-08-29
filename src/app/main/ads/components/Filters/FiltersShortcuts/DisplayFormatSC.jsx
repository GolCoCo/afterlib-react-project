import React from 'react';
import { DisplayFormatIcon } from 'app/shared-components/svgs';
import {DisplayFormatMenu} from '../AllFilters/DisplayFormat';
import {ThemeColor} from '../util';
import FilterShotcut from 'app/shared-components/Filters/FilterShotcut';

const DisplayFormatSC = React.memo(() => {
	return (
		<FilterShotcut
			FilterComponent={DisplayFormatMenu}
			IconComponent={DisplayFormatIcon}
			displayName="Display Format"
			id="df-list-menu-sc"
			controlName="df-menu-sc"
			ThemeColor={ThemeColor}
		></FilterShotcut>
	);
});

export default DisplayFormatSC;
