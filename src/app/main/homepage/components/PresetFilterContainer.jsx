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
import {Box} from '@mui/system';

export const FilterContainer = ({preset}) => {
	const {setting} = preset;
	const filterStatus = useMemo(() => {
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
		return status;
	}, [preset]);
	const moreFilterCount = useMemo(() => {
		let count = 0;
		let moreCount = 0;
		for (let filterKey in filterStatus) {
			if (count == 3) {
				filterStatus[filterKey] = false;
				moreCount++;
			}
			if (filterStatus[filterKey]) count++;
		}
		return moreCount;
	}, [filterStatus]);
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
			{filterStatus.technologySlugs && <FilterTechnologies data={setting.technologySlugs} />}
			{filterStatus.countries && <FilterCountry data={setting.countries} />}
			{filterStatus.datePeriod && <FilterDatePeriod data={setting.datePeriod} />}
			{moreFilterCount > 0 && (
				<Box className="flex flex-row p-[0px] px-[4px] gap-[4px] border-[1px] border-solid border-[#DADADA] rounded-[8px] justify-center items-center h-fit">
					<span className="font-[500] text-[10px] text-[#999] leading-[14px]">
						{' '}
						+ {moreFilterCount} filter{moreFilterCount == 1 ? '' : 's'}
					</span>
				</Box>
			)}
		</>
	);
};
