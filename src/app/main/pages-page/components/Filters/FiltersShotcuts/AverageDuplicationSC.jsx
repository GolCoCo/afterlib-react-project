import React from 'react';
import {AverageIcon} from 'app/shared-components/svgs';
import {AverageDuplicationMenu} from '../AllFilters/AverageDuplication';
import PagesFilterShortcut from 'app/shared-components/Filters/PagesFilterShortcut';

export default function AverageDuplicationSC({active = false}) {
	return (
		<PagesFilterShortcut
			active={active}
			FilterComponent={AverageDuplicationMenu}
			IconComponent={AverageIcon}
			displayName="Average Duplicates"
			id="trend-factor-list-menu-sc"
			controlName="trend-factor-menu-sc"
		></PagesFilterShortcut>
	);
}
