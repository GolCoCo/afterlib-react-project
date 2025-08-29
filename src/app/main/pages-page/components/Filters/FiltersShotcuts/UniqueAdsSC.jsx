import React from 'react';
import {UniqueIcon} from 'app/shared-components/svgs';
import {UniqueAdsFilterMenu} from '../AllFilters/UniqueAdsFilter';
import PagesFilterShortcut from 'app/shared-components/Filters/PagesFilterShortcut';

export default function UniqueAdsSC({active = false}) {
	return (
		<PagesFilterShortcut
			active={active}
			FilterComponent={UniqueAdsFilterMenu}
			IconComponent={UniqueIcon}
			displayName="Unique Ads"
			id="trend-factor-list-menu-sc"
			controlName="trend-factor-menu-sc"
		></PagesFilterShortcut>
	);
}
