import React from 'react';
import {CursorIcon} from 'app/shared-components/svgs';
import {CategoryMenu} from '../AllFilters/Category';
import FilterShotcut from 'app/shared-components/Filters/FilterShotcut';
import {ThemeColor} from '../util';

const CategorySC = React.memo(() => {
	return (
		<FilterShotcut
			FilterComponent={CategoryMenu}
			IconComponent={CursorIcon}
			displayName="Category"
			id="cta-list-menu-sc"
			controlName="cta-menu-sc"
			ThemeColor={ThemeColor}
		></FilterShotcut>
	);
});

export default CategorySC;
