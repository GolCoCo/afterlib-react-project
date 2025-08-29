import React from 'react';
import {ShopIcon} from 'app/shared-components/svgs';
import {PublisherPlatformMenu} from '../AllFilters/PublisherPlatform';
import {ThemeColor} from '../util';
import FilterShotcut from 'app/shared-components/Filters/FilterShotcut';

const PublisherPlatformSC = React.memo(() => {
	return (
		<FilterShotcut
			FilterComponent={PublisherPlatformMenu}
			IconComponent={ShopIcon}
			displayName="Publisher Platform"
			id="pp-list-menu-sc"
			controlName="pp-menu-sc"
			ThemeColor={ThemeColor}
		></FilterShotcut>
	);
});

export default PublisherPlatformSC;
