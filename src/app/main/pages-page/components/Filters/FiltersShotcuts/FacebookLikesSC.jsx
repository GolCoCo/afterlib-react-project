import React from 'react';
import {FacebookIconAds} from 'app/shared-components/svgs';
import {FacebookLikesMenu} from '../AllFilters/FacebookLikes';
import PagesFilterShortcut from 'app/shared-components/Filters/PagesFilterShortcut';

export default function FacebookLikesSC({active = false}) {
	return (
		<PagesFilterShortcut
			active={active}
			FilterComponent={FacebookLikesMenu}
			IconComponent={FacebookIconAds}
			displayName="Facebook Likes"
			id="trend-factor-list-menu-sc"
			controlName="trend-factor-menu-sc"
		></PagesFilterShortcut>
	);
}
