import React from 'react';
import {DuplicationIcon} from 'app/shared-components/svgs';
import {AdsFilterMenu} from '../AllFilters/Ads';
import PagesFilterShortcut from 'app/shared-components/Filters/PagesFilterShortcut';

export default function AdsSC({active = false}) {
	return (
		<PagesFilterShortcut
			active={active}
			FilterComponent={AdsFilterMenu}
			IconComponent={DuplicationIcon}
			displayName="Ads"
			id="trend-factor-list-menu-sc"
			controlName="trend-factor-menu-sc"
		></PagesFilterShortcut>
	);
}