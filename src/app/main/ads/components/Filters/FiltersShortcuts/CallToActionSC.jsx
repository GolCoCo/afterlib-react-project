import React from 'react';
import {CursorIcon} from 'app/shared-components/svgs';
import {CallToActionMenu} from '../AllFilters/CallToAction';
import FilterShotcut from 'app/shared-components/Filters/FilterShotcut';
import {ThemeColor} from '../util';

const CallToActionSC = React.memo(() => {
	return (
		<FilterShotcut
			FilterComponent={CallToActionMenu}
			IconComponent={CursorIcon}
			displayName="Call To Action"
			id="cta-list-menu-sc"
			controlName="cta-menu-sc"
			ThemeColor={ThemeColor}
		></FilterShotcut>
	);
});

export default CallToActionSC;
