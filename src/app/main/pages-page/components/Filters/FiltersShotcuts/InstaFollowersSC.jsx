import React from 'react';
import {InstagramIcon} from 'app/shared-components/svgs';
import {InstaFollowersFilterMenu} from '../AllFilters/InstaFollowers';
import PagesFilterShortcut from 'app/shared-components/Filters/PagesFilterShortcut';

export default function InstaFollowersSC({active = false}) {
	return (
		<PagesFilterShortcut
			active={active}
			FilterComponent={InstaFollowersFilterMenu}
			IconComponent={InstagramIcon}
			displayName="Instagram followers"
			id="trend-factor-list-menu-sc"
			controlName="trend-factor-menu-sc"
		></PagesFilterShortcut>
	);
}
