import {Box} from '@mui/material';
import websiteList from 'app/shared-components/static/websiteList';
import {
	AudienceReachIcon,
	CreationdatePagesIcon,
	DupIcon,
	DuplicationIcon,
	FacebookIcon,
	FemaleIcon,
	InstagramIcon,
	MaleIcon,
	PerformanceFilterIcon,
	RocketIcon,
	TimePeriodIcon,
	UniqueIcon,
} from 'app/shared-components/svgs';
import {makeKiroText} from 'app/utils/index';
import ReactCountryFlag from 'react-country-flag';

export const FilterAdDuplicates = ({data}) => {
	return (
		<Box className="flex flex-row bg-[#FFFFFF] p-[4px] gap-[4px] border-[1px] border-solid border-[#DADADA] rounded-[8px]">
			<DuplicationIcon size="14" />
			<span className="font-medium text-10 text-[#242424]">
				{data[0]}-{makeKiroText(data[1])}
			</span>
		</Box>
	);
};

export const FilterAverageDuplicates = ({data}) => {
	return (
		<Box className="flex flex-row bg-[#FFFFFF] p-[4px] gap-[4px] border-[1px] border-solid border-[#DADADA] rounded-[8px]">
			<DupIcon size="14" />
			<span className="font-medium text-10 text-[#242424]">
				{data[0]}-{makeKiroText(data[1])}
			</span>
		</Box>
	);
};

export const FilterUniqueAds = ({data}) => {
	return (
		<Box className="flex flex-row bg-[#FFFFFF] p-[4px] gap-[4px] border-[1px] border-solid border-[#DADADA] rounded-[8px]">
			<UniqueIcon size="14" />
			<span className="font-medium text-10 text-[#242424]">
				{data[0]}-{makeKiroText(data[1])}
			</span>
		</Box>
	);
};

export const FilterAudienceReach = ({data}) => {
	return (
		<Box className="flex flex-row bg-[#FFFFFF] p-[4px] gap-[4px] border-[1px] border-solid border-[#DADADA] rounded-[8px]">
			<AudienceReachIcon width="14" height="14" />
			<span className="font-medium text-10 text-[#242424]">
				{makeKiroText(data[0])}–{makeKiroText(data[1])}
			</span>
		</Box>
	);
};

export const FilterPerformanceFactor = ({data}) => {
	return (
		<Box className="flex flex-row bg-[#FFFFFF] p-[4px] gap-[4px] border-[1px] border-solid border-[#DADADA] rounded-[8px]">
			<PerformanceFilterIcon size="14" />
			<span className="font-medium text-10 text-[#242424]">
				{makeKiroText(data[0])}–{makeKiroText(data[1])}
			</span>
		</Box>
	);
};

export const FilterTrendFactor = ({data}) => {
	return (
		<Box className="flex flex-row bg-[#FFFFFF] p-[4px] gap-[4px] border-[1px] border-solid border-[#DADADA] rounded-[8px]">
			<RocketIcon size="14" />
			<span className="font-medium text-10 text-[#242424]">
				{data[0]}–{data[1]}
			</span>
		</Box>
	);
};

export const FilterFacebook = ({data}) => {
	return (
		<Box className="flex flex-row bg-[#FFFFFF] p-[4px] gap-[4px] border-[1px] border-solid border-[#DADADA] rounded-[8px]">
			<FacebookIcon size="14" />
			<span className="font-medium text-10 text-[#242424]">
				{data[0]}-{makeKiroText(data[1])}
			</span>
		</Box>
	);
};

export const FilterInstagram = ({data}) => {
	return (
		<Box className="flex flex-row bg-[#FFFFFF] p-[4px] gap-[4px] border-[1px] border-solid border-[#DADADA] rounded-[8px]">
			<InstagramIcon size="14" />
			<span className="font-medium text-10 text-[#242424]">
				{data[0]}-{makeKiroText(data[1])}
			</span>
		</Box>
	);
};

export const FilterTechnologies = ({data}) => {
	const firstSlugLabel = websiteList.find((_) => _.slug == (data[0] ?? '')).label ?? '';
	return (
		<Box className="flex flex-row bg-[#FFFFFF] p-[4px] gap-[4px] border-[1px] border-solid border-[#DADADA] rounded-[8px]">
			{data.length == 1 ? (
				<Box className="flex items-center gap-[4px]">
					<img className="w-16 h-16" src={`/assets/afterlib/images/tech-icons/${data[0]}.png`} alt={firstSlugLabel} />
					<span className="font-medium text-10 leading-[16px] text-[#242424]">{firstSlugLabel}</span>
					{/* {website.newBadge && <StyledNewBadge>New</StyledNewBadge>} */}
				</Box>
			) : (
				<>
					{data.slice(0, 3).map((_, index) => (
						<img className="w-16 h-16" src={`/assets/afterlib/images/tech-icons/${_}.png`} alt={_} key={index} />
					))}
					{data.length > 3 && <span className="font-medium text-10 leading-[16px] text-[#242424]">+{data.length - 3}</span>}
				</>
			)}
		</Box>
	);
};

export const FilterCountry = ({data}) => {
	return (
		<Box className="flex flex-row bg-[#FFFFFF] p-[4px] gap-[4px] border-[1px] border-solid border-[#DADADA] rounded-[8px]">
			{data.slice(0, 3).map((countryCode, index) => (
				<ReactCountryFlag
					countryCode={countryCode}
					aria-label={countryCode.toUpperCase()}
					title={countryCode}
					key={index}
					svg
					style={{
						width: '16px',
						height: '16px',
						...(index == data.length || (index == 2 && {marginRight: '4px'})),
					}}
				/>
			))}
			{data.length > 3 && <span className="font-medium text-10 leading-[16px] text-[#242424]">+{data.length - 3}</span>}
		</Box>
	);
};

export const displayFilterFormatlabels = {
	video: 'Video',
	image: 'Image',
	carousel: 'Carousel',
	dco: 'Dynamic Creative',
	multi_videos: 'Multi Videos',
	multi_medias: 'Multi Medias',
};

export const FilterDisplayFormat = ({data}) => {
	return (
		<Box className="flex flex-row bg-[#FFFFFF] p-[4px] gap-[4px] border-[1px] border-solid border-[#DADADA] rounded-[8px]">
			<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
				<path
					d="M2.66663 11.3337L4.58956 9.60302C5.38021 8.89143 6.58953 8.92323 7.3417 9.6754L7.66663 10.0003L9.58575 8.08121C10.3668 7.30016 11.6331 7.30016 12.4142 8.08121L13.3333 9.00033M7.33329 6.00033C7.33329 6.36852 7.03482 6.66699 6.66663 6.66699C6.29844 6.66699 5.99996 6.36852 5.99996 6.00033C5.99996 5.63214 6.29844 5.33366 6.66663 5.33366C7.03482 5.33366 7.33329 5.63214 7.33329 6.00033ZM4.66663 13.3337H11.3333C12.4379 13.3337 13.3333 12.4382 13.3333 11.3337V4.66699C13.3333 3.56242 12.4379 2.66699 11.3333 2.66699H4.66663C3.56206 2.66699 2.66663 3.56242 2.66663 4.66699V11.3337C2.66663 12.4382 3.56206 13.3337 4.66663 13.3337Z"
					stroke="#242424"
					strokeWidth="1.5"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
			</svg>

			<span className="font-medium text-10 text-[#242424]">
				{data.length > 3
					? `${data
							.slice(0, 3)
							.map((_) => displayFilterFormatlabels[_] ?? _)
							.join(', ')}  +${data.length - 3}`
					: data.map((_) => displayFilterFormatlabels[_] ?? _).join(', ')}
			</span>
		</Box>
	);
};

export const FilterCreationDate = ({data}) => {
	return (
		<Box className="flex flex-row bg-[#FFFFFF] p-[4px] gap-[4px] border-[1px] border-solid border-[#DADADA] rounded-[8px]">
			<CreationdatePagesIcon size="14" />
			<span className="font-medium text-10 text-[#242424]">Last 3 days</span>
		</Box>
	);
};

export const FilterDatePeriod = ({data}) => {
	const dateStart = new Date(data[0]);
	const formattedDateStart = dateStart.toLocaleDateString('en-GB', {
		day: '2-digit',
		month: 'short',
		year: 'numeric',
	});
	const dateEnd = new Date(data[0]);
	const formattedDateEnd = dateEnd.toLocaleDateString('en-GB', {
		day: '2-digit',
		month: 'short',
		year: 'numeric',
	});
	return (
		<Box className="flex flex-row bg-[#FFFFFF] p-[4px] gap-[4px] border-[1px] border-solid border-[#DADADA] rounded-[8px]">
			<TimePeriodIcon size="14" />
			<span className="font-medium text-10 text-[#242424]">
				{formattedDateStart}-{formattedDateEnd}
			</span>
		</Box>
	);
};

export const FilterDateLastPeriod = ({data}) => {
	return (
		<Box className="flex flex-row bg-[#FFFFFF] p-[4px] gap-[4px] border-[1px] border-solid border-[#DADADA] rounded-[8px]">
			<TimePeriodIcon size="14" />
			<span className="font-medium text-10 text-[#242424]">Last {data} days</span>
		</Box>
	);
};
