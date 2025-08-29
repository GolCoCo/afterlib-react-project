import {useMemo} from 'react';
import {
	FilterAdDuplicates,
	FilterAudienceAge,
	FilterAudienceGender,
	FilterAudienceReach,
	FilterCountry,
	FilterDatePeriod,
	FilterDisplayFormat,
	FilterPerformanceFactor,
	FilterTechnologies,
	FilterTrendFactor,
} from './PresetFilterItems';

export const filterUsageStatus = ({setting}) => {
	let status = {};
	if (setting.performance && setting.performance.length > 1) status.performance = true;
	if (setting.trendFactor && setting.trendFactor.length > 1) status.trendFactor = true;
	if (setting.displayFormat && setting.displayFormat.length > 0) status.displayFormat = true;
	if (setting.duplicates && setting.duplicates.length > 1) status.duplicates = true;
	if (setting.audienceReach && setting.audienceReach.length > 1) status.audienceReach = true;
	if (setting.pageAudienceReach && setting.pageAudienceReach.length > 1) status.pageAudienceReach = true;
	if (setting.audienceAge && setting.audienceAge.length > 1) status.audienceAge = true;
	if (setting.audienceGender && setting.audienceGender.length > 0) status.audienceGender = true;
	if (setting.technology_slugs && setting.technology_slugs.length > 0) status.technology_slugs = true;
	if (setting.technologySlugs && setting.technologySlugs.length > 0) status.technologySlugs = true;
	if (setting.countries && setting.countries.length > 0) status.countries = true;
	if (setting.datePeriod) status.datePeriod = true;
	if (setting.dateRange && setting.dateRange.length > 1) status.dateRange = true;
	return status;
};
export const FilterContainer = ({preset}) => {
	const {setting} = preset;
	const filterStatus = useMemo(() => {
		return filterUsageStatus(preset);
	}, [preset]);
	return (
		<>
			{filterStatus.duplicates && <FilterAdDuplicates data={setting.duplicates} />}
			{filterStatus.audienceReach && <FilterAudienceReach data={setting.audienceReach} />}
			{filterStatus.audienceAge && <FilterAudienceAge data={setting.audienceAge} />}
			{filterStatus.audienceGender && <FilterAudienceGender data={setting.audienceGender} />}
			{filterStatus.pageAudienceReach && <FilterAudienceReach data={setting.pageAudienceReach} />}
			{filterStatus.performance && <FilterPerformanceFactor data={setting.performance} />}
			{filterStatus.trendFactor && <FilterTrendFactor data={setting.trendFactor} />}
			{filterStatus.displayFormat && <FilterDisplayFormat data={setting.displayFormat} />}
			{filterStatus.technology_slugs && <FilterTechnologies data={setting.technology_slugs} />}
			{/* {filterStatus.technologySlugs && <FilterTechnologies data={setting.technologySlugs} />} */}
			{filterStatus.countries && <FilterCountry data={setting.countries} />}
			{filterStatus.datePeriod && <FilterDatePeriod data={setting.datePeriod} />}
		</>
	);
};
