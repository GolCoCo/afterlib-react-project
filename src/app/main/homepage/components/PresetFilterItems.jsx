import {Box} from '@mui/material';
import {makeKiroText} from 'app/utils/index';
import ReactCountryFlag from 'react-country-flag';

export const FilterAdDuplicates = ({data}) => {
	return (
		<Box className="flex flex-row p-[0px] px-[4px] gap-[4px] border-[1px] border-solid border-[#DADADA] rounded-[8px] justify-center items-center h-fit">
			<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
				<path
					d="M6 10H4C2.89543 10 2 9.10457 2 8V4C2 2.89543 2.89543 2 4 2H8C9.10457 2 10 2.89543 10 4V6M8 14H12C13.1046 14 14 13.1046 14 12V8C14 6.89543 13.1046 6 12 6H8C6.89543 6 6 6.89543 6 8V12C6 13.1046 6.89543 14 8 14Z"
					stroke="#999"
					strokeWidth="1.5"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
			</svg>
			<span className="font-[500] text-[10px] text-[#999] leading-[14px]">
				{data[0]}-{makeKiroText(data[1])}
			</span>
		</Box>
	);
};

export const FilterAudienceReach = ({data}) => {
	return (
		<Box className="flex flex-row p-[0px] px-[4px] gap-[4px] border-[1px] border-solid border-[#DADADA] rounded-[8px] justify-center items-center h-fit">
			<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
				<path
					d="M12.3367 12.6666H13.3333C14.0697 12.6666 14.7113 12.0506 14.4773 11.3523C14.1208 10.2882 13.2437 9.64475 11.7018 9.42185M9.66675 7.24291C9.86073 7.30423 10.0829 7.33325 10.3333 7.33325C11.4444 7.33325 12 6.76182 12 5.33325C12 3.90468 11.4444 3.33325 10.3333 3.33325C10.0829 3.33325 9.86073 3.36228 9.66675 3.4236M6.33333 9.33325C8.35255 9.33325 9.58142 9.80612 10.1918 10.7518C10.7908 11.6799 9.77124 12.6666 8.66667 12.6666H4C2.89543 12.6666 1.87591 11.6799 2.47488 10.7518C3.08525 9.80612 4.31411 9.33325 6.33333 9.33325ZM6.33333 7.33325C7.44444 7.33325 8 6.76182 8 5.33325C8 3.90468 7.44444 3.33325 6.33333 3.33325C5.22222 3.33325 4.66667 3.90468 4.66667 5.33325C4.66667 6.76182 5.22222 7.33325 6.33333 7.33325Z"
					stroke="#999"
					strokeWidth="1.5"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
			</svg>
			<span className="font-[500] text-[10px] text-[#999] leading-[14px]">
				{makeKiroText(data[0])}–{makeKiroText(data[1])}
			</span>
		</Box>
	);
};

export const FilterAudienceAge = ({data}) => {
	return (
		<Box className="flex flex-row p-[0px] px-[4px] gap-[4px] border-[1px] border-solid border-[#DADADA] rounded-[8px] justify-center items-center h-fit">
			<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
				<path
					d="M12.3367 12.6666H13.3333C14.0697 12.6666 14.7113 12.0506 14.4773 11.3523C14.1208 10.2882 13.2437 9.64475 11.7018 9.42185M9.66675 7.24291C9.86073 7.30423 10.0829 7.33325 10.3333 7.33325C11.4444 7.33325 12 6.76182 12 5.33325C12 3.90468 11.4444 3.33325 10.3333 3.33325C10.0829 3.33325 9.86073 3.36228 9.66675 3.4236M6.33333 9.33325C8.35255 9.33325 9.58142 9.80612 10.1918 10.7518C10.7908 11.6799 9.77124 12.6666 8.66667 12.6666H4C2.89543 12.6666 1.87591 11.6799 2.47488 10.7518C3.08525 9.80612 4.31411 9.33325 6.33333 9.33325ZM6.33333 7.33325C7.44444 7.33325 8 6.76182 8 5.33325C8 3.90468 7.44444 3.33325 6.33333 3.33325C5.22222 3.33325 4.66667 3.90468 4.66667 5.33325C4.66667 6.76182 5.22222 7.33325 6.33333 7.33325Z"
					stroke="#999"
					strokeWidth="1.5"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
			</svg>
			<span className="font-[500] text-[10px] text-[#999] leading-[14px]">
				{data[0]}–{data[1]}
			</span>
		</Box>
	);
};

export const FilterPerformanceFactor = ({data}) => {
	return (
		<Box className="flex flex-row p-[0px] px-[4px] gap-[4px] border-[1px] border-solid border-[#DADADA] rounded-[8px] justify-center items-center h-fit">
			<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
				<path
					d="M13.446 6.81153C13.8016 7.57812 14 8.43239 14 9.33301C14 10.312 13.7655 11.2362 13.3497 12.0526C13.1477 12.4491 12.7226 12.6663 12.2777 12.6663H3.72234C3.27742 12.6663 2.85226 12.4491 2.65032 12.0526C2.23447 11.2362 2 10.312 2 9.33301C2 6.0193 4.68629 3.33301 8 3.33301C8.88207 3.33301 9.71969 3.52335 10.474 3.8652M8.4714 8.86168C8.21105 8.60133 7.78894 8.60133 7.52859 8.86168C7.26824 9.12203 7.26824 9.54414 7.52859 9.80449C7.78894 10.0648 8.21105 10.0648 8.4714 9.80449C8.73175 9.54414 8.73175 9.12203 8.4714 8.86168ZM8.4714 8.86168L12.714 4.61904"
					stroke="#999"
					strokeWidth="1.5"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
			</svg>

			<span className="font-[500] text-[10px] text-[#999] leading-[14px]">
				{data[0]}–{data[1]}
			</span>
		</Box>
	);
};

export const FilterTrendFactor = ({data}) => {
	return (
		<Box className="flex flex-row p-[0px] px-[4px] gap-[4px] border-[1px] border-solid border-[#DADADA] rounded-[8px] justify-center items-center h-fit">
			<svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
				<g clipPath="url(#clip0_4287_5831)">
					<path
						d="M11.6667 8C10.9171 8.74956 8 11 8 11M11.6667 8C13.6667 6 13.6667 4.66667 13.6667 2.66667C11.6667 2.66667 10.3333 2.66667 8.33333 4.66667M11.6667 8L11.8388 8.86046C12.1477 10.4054 11.6642 12.0025 10.5001 13.1165V13.1165C10.1074 13.5593 9.36398 13.4552 9.05991 12.9078L8 11M8.33333 4.66667L5.33333 8.33333M8.33333 4.66667L7.47287 4.49457C5.92796 4.18559 4.33084 4.66916 3.21679 5.78321V5.78321C2.77405 6.22595 2.87817 6.96935 3.4255 7.27343L5.33333 8.33333M5.33333 8.33333L8 11M10.6667 5.66699L10 6.33366M2.33333 14L4.48869 13.5689C5.17363 13.4319 5.66667 12.8305 5.66667 12.132V12.132C5.66667 11.3227 5.0106 10.6667 4.20131 10.6667V10.6667C3.5028 10.6667 2.90139 11.1597 2.7644 11.8446L2.33333 14Z"
						stroke="#999"
						strokeWidth="1.5"
						strokeLinecap="round"
						strokeLinejoin="round"
					/>
				</g>
				<defs>
					<clipPath id="clip0_4287_5831">
						<rect width="16" height="16" fill="white" transform="translate(0.333252)" />
					</clipPath>
				</defs>
			</svg>

			<span className="font-[500] text-[10px] text-[#999] leading-[14px]">
				{data[0]}–{data[1]}
			</span>
		</Box>
	);
};
export const FilterTechnologies = ({data}) => {
	return (
		<Box className="flex flex-row p-[0px] px-[4px] gap-[4px] border-[1px] border-solid border-[#DADADA] rounded-[8px] justify-center items-center h-fit">
			{data.length == 1 ? (
				<Box className="flex items-center gap-[4px]">
					<img
						className="w-16 h-16"
						src={`/assets/afterlib/images/tech-icons/${data[0]}.png`}
						alt={data[0]}
						style={{filter: 'grayscale(100%)'}}
					/>
					<span className="font-[500] text-[10px] leading-[16px] text-[#999]">{data[0]}</span>
					{/* {website.newBadge && <StyledNewBadge>New</StyledNewBadge>} */}
				</Box>
			) : (
				<>
					{data.slice(0, 3).map((_, index) => (
						<img
							className="w-16 h-16"
							src={`/assets/afterlib/images/tech-icons/${_}.png`}
							alt={_}
							key={index}
							style={{filter: 'grayscale(100%)'}}
						/>
					))}
					{data.length > 3 && <span className="font-[500] text-[10px] leading-[16px] text-[#999]">+{data.length - 3}</span>}
				</>
			)}
		</Box>
	);
};

export const FilterAudienceGender = ({data}) => {
	const MaleIcon = () => {
		return (
			<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
				<path
					d="M5.95322 5.28207L7.59068 3.64103M7.59068 3.64103L9.22814 2M7.59068 3.64103L8.81873 4.87176M7.59068 3.64103L6.36254 2.41021M6.77191 14H9.22809M6.77191 14V11.5385M6.77191 14L10.0468 10.7179M4.31572 9.24382C3.03678 9.24382 2 8.20478 2 6.92305C2 5.64133 3.03678 4.60228 4.31572 4.60228C5.59465 4.60228 6.63143 5.64133 6.63143 6.92305C6.63143 8.20478 5.59465 9.24382 4.31572 9.24382ZM11.6843 6.75613C12.9632 6.75613 14 7.79517 14 9.0769C14 10.3586 12.9632 11.3977 11.6843 11.3977C10.4053 11.3977 9.36857 10.3586 9.36857 9.0769C9.36857 7.79518 10.4053 6.75613 11.6843 6.75613Z"
					stroke="currentColor"
					strokeWidth="1.5"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
			</svg>
		);
	};
	const FemaleIcon = () => {
		return (
			<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
				<path
					d="M5.95322 5.28207L7.59068 3.64103M7.59068 3.64103L9.22814 2M7.59068 3.64103L8.81873 4.87176M7.59068 3.64103L6.36254 2.41021M6.77191 14H9.22809M6.77191 14V11.5385M6.77191 14L10.0468 10.7179M4.31572 9.24382C3.03678 9.24382 2 8.20478 2 6.92305C2 5.64133 3.03678 4.60228 4.31572 4.60228C5.59465 4.60228 6.63143 5.64133 6.63143 6.92305C6.63143 8.20478 5.59465 9.24382 4.31572 9.24382ZM11.6843 6.75613C12.9632 6.75613 14 7.79517 14 9.0769C14 10.3586 12.9632 11.3977 11.6843 11.3977C10.4053 11.3977 9.36857 10.3586 9.36857 9.0769C9.36857 7.79518 10.4053 6.75613 11.6843 6.75613Z"
					stroke="currentColor"
					strokeWidth="1.5"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
			</svg>
		);
	};
	return (
		<Box className="flex flex-row p-[0px] px-[4px] gap-[4px] border-[1px] border-solid border-[#DADADA] rounded-[8px] justify-center items-center h-fit text-[#999]">
			{data.includes('female') && (
				<>
					<FemaleIcon />
					<span className="font-[500] text-[10px]">Female</span>
				</>
			)}
			{data.includes('male') && (
				<>
					<MaleIcon />
					<span className="font-[500] text-[10px]">Male</span>
				</>
			)}
		</Box>
	);
};

export const FilterCountry = ({data}) => {
	return (
		<Box className="flex flex-row p-[0px] px-[4px] gap-[4px] border-[1px] border-solid border-[#DADADA] rounded-[8px] justify-center items-center h-fit">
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
						filter: 'grayscale(100%)',
						...(index == data.length || (index == 2 && {marginRight: '4px'})),
					}}
				/>
			))}
			{data.length > 3 && <span className="font-[500] text-[10px] leading-[16px] text-[#999]">+{data.length - 3}</span>}
		</Box>
	);
};

export const FilterDisplayFormat = ({data}) => {
	const labels = {
		video: 'Video',
		image: 'Image',
		carousel: 'Carousel',
		dco: 'Dynamic Creative',
		multi_videos: 'Multi Videos',
		multi_medias: 'Multi Medias',
	};
	return (
		<Box className="flex flex-row p-[0px] px-[4px] gap-[4px] border-[1px] border-solid border-[#DADADA] rounded-[8px] justify-center items-center h-fit">
			<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
				<path
					d="M2.66663 11.3337L4.58956 9.60302C5.38021 8.89143 6.58953 8.92323 7.3417 9.6754L7.66663 10.0003L9.58575 8.08121C10.3668 7.30016 11.6331 7.30016 12.4142 8.08121L13.3333 9.00033M7.33329 6.00033C7.33329 6.36852 7.03482 6.66699 6.66663 6.66699C6.29844 6.66699 5.99996 6.36852 5.99996 6.00033C5.99996 5.63214 6.29844 5.33366 6.66663 5.33366C7.03482 5.33366 7.33329 5.63214 7.33329 6.00033ZM4.66663 13.3337H11.3333C12.4379 13.3337 13.3333 12.4382 13.3333 11.3337V4.66699C13.3333 3.56242 12.4379 2.66699 11.3333 2.66699H4.66663C3.56206 2.66699 2.66663 3.56242 2.66663 4.66699V11.3337C2.66663 12.4382 3.56206 13.3337 4.66663 13.3337Z"
					stroke="#999"
					strokeWidth="1.5"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
			</svg>

			<span className="font-[500] text-[10px] text-[#999] leading-[14px]">
				{data.length > 3
					? `${data
							.slice(0, 3)
							.map((_) => labels[_] ?? _)
							.join(', ')}  +${data.length - 3}`
					: data.map((_) => labels[_] ?? _).join(', ')}
			</span>
		</Box>
	);
};

export const FilterCreationDate = ({data}) => {
	return (
		<Box className="flex flex-row p-[0px] px-[4px] gap-[4px] border-[1px] border-solid border-[#DADADA] rounded-[8px] justify-center items-center h-fit">
			<svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
				<path
					d="M13.9999 6H3.33325M5.33325 2V3.33333M11.9999 2V3.33333M5.33325 14H11.9999C13.1045 14 13.9999 13.1046 13.9999 12V5.33333C13.9999 4.22876 13.1045 3.33333 11.9999 3.33333H5.33325C4.22868 3.33333 3.33325 4.22877 3.33325 5.33334V12C3.33325 13.1046 4.22868 14 5.33325 14Z"
					stroke="#999"
					strokeWidth="1.5"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
			</svg>

			<span className="font-[500] text-[10px] text-[#999] leading-[14px]">Last 3 days</span>
		</Box>
	);
};

export const FilterDatePeriod = ({data}) => {
	return (
		<Box className="flex flex-row p-[0px] px-[4px] gap-[4px] border-[1px] border-solid border-[#DADADA] rounded-[8px] justify-center items-center h-fit">
			<svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
				<path
					d="M13.9999 6H3.33325M5.33325 2V3.33333M11.9999 2V3.33333M5.33325 14H11.9999C13.1045 14 13.9999 13.1046 13.9999 12V5.33333C13.9999 4.22876 13.1045 3.33333 11.9999 3.33333H5.33325C4.22868 3.33333 3.33325 4.22877 3.33325 5.33334V12C3.33325 13.1046 4.22868 14 5.33325 14Z"
					stroke="#999"
					strokeWidth="1.5"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
			</svg>

			<span className="font-[500] text-[10px] text-[#999] leading-[14px]">Last {data} days</span>
		</Box>
	);
};
