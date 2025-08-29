import React from 'react';
import {Box, styled} from '@mui/material';
import {
	AudienceAgeIcon,
	AudienceGenderIcon,
	AudienceReachIcon,
	AverageIcon,
	CurrentProgressionIcon,
	CursorIcon,
	DisplayFormatIcon,
	DuplicationIcon,
	EuropeIcon,
	FacebookIcon,
	InstagramIcon,
	LanguageIcon,
	LinkIcon,
	PerformanceIcon,
	RocketIcon,
	ShopIcon,
	TimePeriodIcon,
	UniqueAdsIcon,
	PageDetailFilterIcon,
} from 'app/shared-components/svgs';
import moment from 'moment';
import SelectedGeneralGroupFlat from './SelectedGeneralGroupFlat';
import SelectedWebsitesGroupFlat from './SelectedWebsitesGroupFlat';
import SelectedCountriesGroupFlat from './SelectedCountriesGroupFlat';
import SelectedCategoryGroupFlat from './SelectedCategoryGroupFlat';
import SelectedCTAGroupFlat from './SelectedCTAGroupFlat';
import SelectedRangeGroupFlat from './SelectedRangeGroupFlat';
import SelectedPageDetailFlat from './SelectedPageDetailFlat';

const StyledBox = styled(Box)(({theme}) => ({
	'& > div': {
		display: 'inline-block',
		verticalAlign: 'top',
		marginTop: 4,
	},
}));

export default function PresetFilters({filters, className, page}) {
	return (
		<StyledBox className={className}>
			<div>
				<SelectedGeneralGroupFlat
					show={filters.hasOwnProperty('dateRange')}
					filter={
						filters.hasOwnProperty('datePeriod') && filters.datePeriod > 0
							? [`Last ${filters.datePeriod} days`]
							: filters['dateRange']?.map((date) => moment(date).format('DD.MM.YYYY'))
					}
					Icon={TimePeriodIcon}
				/>
			</div>
			<div>
				<SelectedWebsitesGroupFlat
					show={filters.hasOwnProperty('technology_slugs') || filters.hasOwnProperty('advancedTechnologies')}
					filter={filters['technology_slugs']}
					advancedFilter={filters['advancedTechnologies']}
					Icon={LinkIcon}
				/>
			</div>
			<div>
				<SelectedCountriesGroupFlat
					show={filters.hasOwnProperty('countries') || filters.hasOwnProperty('advancedCountries')}
					filter={filters['countries']}
					advancedFilter={filters['advancedCountries']}
				/>
			</div>
			<div>
				<SelectedGeneralGroupFlat
					show={filters.hasOwnProperty('languages') || filters.hasOwnProperty('advancedLanguages')}
					filter={filters['languages']}
					advancedFilter={filters['advancedLanguages']}
					subname="languages"
					Icon={LanguageIcon}
				/>
			</div>
			<div>
				<SelectedGeneralGroupFlat
					show={filters.hasOwnProperty('displayFormat') || filters.hasOwnProperty('advancedDisplayFormats')}
					filter={filters['displayFormat']}
					advancedFilter={filters['advancedDisplayFormats']}
					subname="displayFormats"
					Icon={DisplayFormatIcon}
				/>
			</div>
			<div>
				<SelectedGeneralGroupFlat show={filters.hasOwnProperty('publisherPlatform')} filter={filters['publisherPlatform']} Icon={ShopIcon} />
			</div>
			<div>
				<SelectedCategoryGroupFlat
					show={filters.hasOwnProperty('category_values') || filters.hasOwnProperty('advancedCategories')}
					filter={filters['category_values']}
					advancedFilter={filters['advancedCategories']}
					Icon={CursorIcon}
				/>
			</div>
			<div>
				<SelectedCTAGroupFlat show={filters.hasOwnProperty('cta')} filter={filters['cta']} Icon={CursorIcon} />
			</div>
			<div>
				<SelectedRangeGroupFlat
					show={filters.hasOwnProperty('duplicates')}
					range={filters['duplicates']}
					Icon={DuplicationIcon}
					noLimit={1000}
				/>
			</div>
			<div>
				<SelectedRangeGroupFlat show={filters.hasOwnProperty('trendFactor')} range={filters['trendFactor']} Icon={RocketIcon} noLimit={1000} />
			</div>
			<div>
				<SelectedGeneralGroupFlat
					show={filters.hasOwnProperty('european_targeted')}
					filter={filters['european_targeted'] ? ['European'] : []}
					Icon={EuropeIcon}
				/>
			</div>
			<div>
				<SelectedRangeGroupFlat
					show={filters.hasOwnProperty('audienceReach') || filters.hasOwnProperty('audienceReach')}
					range={filters['audienceReach']}
					Icon={AudienceReachIcon}
					noLimit={10000000}
				/>
			</div>
			<div>
				<SelectedGeneralGroupFlat
					show={filters.hasOwnProperty('audienceGender')}
					filter={filters['audienceGender']}
					Icon={AudienceGenderIcon}
				/>
			</div>
			<div>
				<SelectedRangeGroupFlat
					show={filters.hasOwnProperty('audienceAge')}
					range={filters['audienceAge']}
					Icon={AudienceAgeIcon}
					noLimit={65}
				/>
			</div>
			<div>
				<SelectedRangeGroupFlat show={filters.hasOwnProperty('ads')} range={filters['ads']} Icon={DuplicationIcon} noLimit={100000} />
			</div>
			<div>
				<SelectedRangeGroupFlat
					show={filters.hasOwnProperty('pageIgFollowers')}
					range={filters['pageIgFollowers']}
					Icon={InstagramIcon}
					noLimit={54000000}
				/>
			</div>
			{page == 'page' && (
				<div>
					<SelectedRangeGroupFlat
						show={filters.hasOwnProperty('pageLikes')}
						range={filters['pageLikes']}
						Icon={FacebookIcon}
						noLimit={120000000}
					/>
				</div>
			)}
			<div>
				<SelectedRangeGroupFlat
					show={filters.hasOwnProperty('pagesAverageDuplicates')}
					range={filters['pagesAverageDuplicates']}
					Icon={AverageIcon}
					noLimit={1000}
				/>
			</div>
			<div>
				{filters.hasOwnProperty('percentage_change') &&
					filters['percentage_change'].length > 1 &&
					(filters['percentage_change'][0] !== 0 || filters['percentage_change'][1] !== 1000) && (
						<SelectedRangeGroupFlat
							show={filters.hasOwnProperty('percentage_change')}
							range={filters['percentage_change'].slice(0, 2)}
							Icon={CurrentProgressionIcon}
							noLimit={1000}
						/>
					)}
			</div>
			<div>
				{filters.hasOwnProperty('percentage_change') &&
					filters['percentage_change'].length > 3 &&
					(filters['percentage_change'][2] !== 0 || filters['percentage_change'][3] !== 10000000) && (
						<SelectedRangeGroupFlat
							show={filters.hasOwnProperty('percentage_change')}
							range={filters['percentage_change'].slice(2, 4)}
							Icon={CurrentProgressionIcon}
							noLimit={1000000}
						/>
					)}
			</div>
			<div>
				{filters.hasOwnProperty('percentage_change') &&
					filters['percentage_change'].hasOwnProperty('ads') &&
					(filters['percentage_change'].ads[0] !== 0 || filters['percentage_change'].ads[1] !== 1000) && (
						<SelectedRangeGroupFlat
							show={filters.hasOwnProperty('percentage_change')}
							range={filters['percentage_change'].ads}
							Icon={CurrentProgressionIcon}
							noLimit={1000}
						/>
					)}
			</div>
			<div>
				{filters.hasOwnProperty('percentage_change') &&
					filters['percentage_change'].hasOwnProperty('audienceReach') &&
					(filters['percentage_change'].audienceReach[0] !== 0 || filters['percentage_change'].audienceReach[1] !== 1000000) && (
						<SelectedRangeGroupFlat
							show={filters.hasOwnProperty('percentage_change')}
							range={filters['percentage_change'].audienceReach}
							Icon={CurrentProgressionIcon}
							noLimit={1000000}
						/>
					)}
			</div>
			<div>
				{filters.hasOwnProperty('percentage_change') &&
					filters['percentage_change'].hasOwnProperty('uniqueAds') &&
					(filters['percentage_change'].uniqueAds[0] !== 0 || filters['percentage_change'].uniqueAds[1] !== 1000) && (
						<SelectedRangeGroupFlat
							show={filters.hasOwnProperty('percentage_change')}
							range={filters['percentage_change'].uniqueAds}
							Icon={CurrentProgressionIcon}
							noLimit={1000}
						/>
					)}
			</div>
			<div>
				<SelectedRangeGroupFlat
					show={filters.hasOwnProperty('performance')}
					range={filters['performance']}
					Icon={PerformanceIcon}
					noLimit={1000}
				/>
			</div>
			<div>
				<SelectedRangeGroupFlat show={filters.hasOwnProperty('uniqueAds')} range={filters['uniqueAds']} Icon={UniqueAdsIcon} noLimit={10000} />
			</div>
			<div>
				<SelectedPageDetailFlat
					show={
						filters.hasOwnProperty('pageTotalAds') ||
						filters.hasOwnProperty('pageUniqueAds') ||
						filters.hasOwnProperty('pageAverageDuplicates') ||
						filters.hasOwnProperty('pageLikes') ||
						filters.hasOwnProperty('pageIGLikes') ||
						filters.hasOwnProperty('pageAudienceReach') ||
						filters.hasOwnProperty('pageDateRange')
					}
					filter={filters}
					Icon={PageDetailFilterIcon}
				/>
			</div>
		</StyledBox>
	);
}
