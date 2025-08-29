import React from 'react';
import {EuropeIcon} from 'app/shared-components/svgs';
import {EuropeanTargetedMenu} from '../AllFilters/EuropeanTargeted';

export default function EuropeanTargetedSC({active = false}) {
	return (
		<PagesFilterShortcut
			active={active}
			FilterComponent={EuropeanTargetedMenu}
			IconComponent={EuropeIcon}
			displayName="European Targeted"
			id="pp-list-menu-sc"
			controlName="pp-menu-sc"
		></PagesFilterShortcut>
	);
}
