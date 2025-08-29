import {Dialog} from '@mui/material';
import {Box} from '@mui/system';
import {bindDialog} from 'material-ui-popup-state';
import {useState} from 'react';
import styled from 'styled-components';

const StyledDialog = styled(Dialog)(({theme}) => ({
	'& .MuiDialog-container': {
		backgroundColor: 'transparent',
	},
	'& .MuiPaper-root': {
		borderRadius: '12px',
		border: '1px solid #D0D0D0',
		padding: '12px',
		gap: '12px',
		display: 'flex',
		flexDirection: 'column',
	},
}));

const searchTabs = [
	{
		icon: (
			<svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
				<path
					d="M6.33325 10H4.33325C3.22868 10 2.33325 9.10457 2.33325 8V4C2.33325 2.89543 3.22868 2 4.33325 2H8.33325C9.43782 2 10.3333 2.89543 10.3333 4V6M8.33325 14H12.3333C13.4378 14 14.3333 13.1046 14.3333 12V8C14.3333 6.89543 13.4378 6 12.3333 6H8.33325C7.22868 6 6.33325 6.89543 6.33325 8V12C6.33325 13.1046 7.22868 14 8.33325 14Z"
					stroke="currentColor"
					strokeWidth="1.5"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
			</svg>
		),
		name: 'Ads',
		key: 'ads',
	},
	{
		icon: (
			<svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
				<path
					d="M3.29175 5.99935L13.9584 5.99935M8.62508 13.3327V5.99935M13.9584 11.9993V3.99935C13.9584 3.26297 13.3615 2.66602 12.6251 2.66602L4.62508 2.66602C3.8887 2.66602 3.29175 3.26297 3.29175 3.99935L3.29175 11.9993C3.29175 12.7357 3.8887 13.3327 4.62508 13.3327H12.6251C13.3615 13.3327 13.9584 12.7357 13.9584 11.9993Z"
					stroke="currentColor"
					strokeWidth="1.5"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
			</svg>
		),
		name: 'Pages',
		key: 'pages',
	},
	{
		icon: (
			<svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
				<path
					fill-rule="evenodd"
					clip-rule="evenodd"
					d="M4.375 4.66601C4.375 3.56144 5.27043 2.66602 6.375 2.66602H10.375C11.4796 2.66602 12.375 3.56145 12.375 4.66602V11.7261C12.375 12.5962 11.3407 13.0512 10.6993 12.4633L8.375 10.3327L6.05072 12.4633C5.40932 13.0512 4.375 12.5962 4.375 11.7261V4.66601Z"
					stroke="currentColor"
					strokeWidth="1.5"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
			</svg>
		),
		name: 'Presets',
		key: 'presets',
	},
	{
		icon: (
			<svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
				<path
					d="M13.5834 5L8.74034 2.27577C8.43593 2.10454 8.06423 2.10454 7.75982 2.27577L5.58341 3.5M13.5834 5V10.4152C13.5834 10.7764 13.3886 11.1096 13.0737 11.2867L8.25008 14M13.5834 5L10.9167 6.5M8.25008 14L3.42649 11.2867C3.11161 11.1096 2.91675 10.7764 2.91675 10.4152V5M8.25008 14V8M2.91675 5L8.25008 8M2.91675 5L5.58341 3.5M8.25008 8L10.9167 6.5M10.9167 6.5L5.58341 3.5"
					stroke="currentColor"
					strokeWidth="1.5"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
			</svg>
		),
		name: 'Collections',
		key: 'collections',
	},
	{
		icon: (
			<svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
				<path
					d="M8.31804 11.9983C12.1893 11.9556 14.125 10.612 14.125 7.33268C14.125 3.99935 12.125 2.66602 8.125 2.66602C4.125 2.66602 2.125 3.99935 2.125 7.33268C2.125 9.38408 2.88248 10.678 4.39745 11.3698L3.45833 13.9993L8.31804 11.9983Z"
					stroke="currentColor"
					strokeWidth="1.5"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
			</svg>
		),
		name: 'Threads',
		key: 'threads',
	},
];

const SearchTab = ({tabName, tabIcon, isSelected, ...rest}) => {
	return (
		<Box
			className={`flex flex-row justify-center items-center p-[8px] gap-[4px]  ${
				isSelected ? 'bg-[#242424] text-[#FFF]' : 'bg-white text-[#242424]'
			} rounded-[8px] select-none cursor-pointer border-[0.5px] border-solid border-[#D0D0D0] hover:border-[1.5px]  hover:border-[#BFBFBF] transition-all`}
			{...rest}
		>
			{tabIcon}
			<span className="font-[550] text-[12px] leading-[16px] flex-grow">{tabName}</span>
			{isSelected && (
				<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
					<path
						d="M5.33325 5.33398L10.6666 10.6673M10.6666 5.33398L5.33325 10.6673"
						stroke="white"
						strokeWidth="1.5"
						strokeLinecap="round"
						strokeLinejoin="round"
					/>
				</svg>
			)}
		</Box>
	);
};

const SearchItem = ({query, text, type}) => {
	return (
		<Box className="flex flex-row items-center bg-transparent hover:bg-[#F2F2F2] py-[6px] px-[8px] gap-[8px] rounded-[4px]">
			<svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
				<path
					d="M6.33325 10H4.33325C3.22868 10 2.33325 9.10457 2.33325 8V4C2.33325 2.89543 3.22868 2 4.33325 2H8.33325C9.43782 2 10.3333 2.89543 10.3333 4V6M8.33325 14H12.3333C13.4378 14 14.3333 13.1046 14.3333 12V8C14.3333 6.89543 13.4378 6 12.3333 6H8.33325C7.22868 6 6.33325 6.89543 6.33325 8V12C6.33325 13.1046 7.22868 14 8.33325 14Z"
					stroke="currentColor"
					strokeWidth="1.5"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
			</svg>
			<span className="font-[500] text-[14px] leading[20px] text-[#242424]">{text}</span>
		</Box>
	);
};

export const GlobalSearchDialog = ({popupState}) => {
	//null is global search
	const [selectedTabKey, setSelectedTabKey] = useState(null);

	const [searchQuery, setSearchQuery] = useState('');
	return (
		<StyledDialog {...bindDialog(popupState)} maxWidth="md">
			<Box className="w-fit max-h-[350px] h-fit flex flex-col">
				<Box className="p-0 flex flex-row gap-[4px] mb-[12px]">
					{searchTabs.map((_, index) => (
						<SearchTab
							tabIcon={_.icon}
							tabName={_.name}
							key={_.key}
							onClick={() => {
								setSelectedTabKey(_.key);
							}}
							isSelected={_.key == selectedTabKey}
						/>
					))}
				</Box>
				<Box className="w-full rounded-[12px] border-[1.5px] border-solid border-[#D0D0D0] p-[12px] flex flex-row items-center gap-[4px] isolate">
					<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
						<path
							d="M13.3891 13.3891L19 19M9.5 15C12.5376 15 15 12.5376 15 9.5C15 6.46243 12.5376 4 9.5 4C6.46243 4 4 6.46243 4 9.5C4 12.5376 6.46243 15 9.5 15Z"
							stroke="#999999"
							strokeWidth="1.5"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
					</svg>
					<input className="font-[400] text-[14px] leading-[24px] text-[#242424] flex-grow" placeholder="Search" autoFocus></input>
				</Box>
				<Box className="mt-[4px]">
					<SearchItem query={searchQuery} text={'Cool Cool'} type={'ads'} />
				</Box>
			</Box>
		</StyledDialog>
	);
};
