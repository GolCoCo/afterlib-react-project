import {Box, Slider} from '@mui/material';
import {makeKiroText} from 'app/utils/index';
import {useState} from 'react';

export const CollapsableCustomRange = ({value, ...props}) => {
	const [isCollapsed, setIsCollapsed] = useState(false);
	const handleToggleCollapse = () => {
		setIsCollapsed(!isCollapsed);
	};
	return (
		<Box>
			<Box
				className={`w-full h-fit flex flex-col items-center rounded-[8px] p-[8px] gap-[4px] font-[500] text-[12px] text-[#242424] leading-[16px] cursor-pointer ${
					!isCollapsed ? ' bg-[#EBEBEB]' : 'bg-[#F5F5F5]'
				}`}
			>
				<div className="flex flex-row items-center justify-between gap-[8px] w-full" onClick={handleToggleCollapse}>
					<span>Custom range</span>
					{isCollapsed ? (
						<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
							<path
								d="M4 6L7.29289 9.29289C7.68342 9.68342 8.31658 9.68342 8.70711 9.29289L12 6"
								stroke="#3D3D3D"
								strokeWidth="1.5"
								strokeLinecap="round"
								strokeLinejoin="round"
							/>
						</svg>
					) : (
						<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
							<path
								d="M4 10L7.29289 6.70711C7.68342 6.31658 8.31658 6.31658 8.70711 6.70711L12 10"
								stroke="#3D3D3D"
								strokeWidth="1.5"
								strokeLinecap="round"
								strokeLinejoin="round"
							/>
						</svg>
					)}
				</div>
				{isCollapsed && (
					<div className="flex flex-col w-min h-fit p-[4px]">
						<Slider step={2} color="cta" size="small" valueLabelDisplay="off" value={value} {...props} />
						<div className="flex flex-row gap-[8px] items-center w-full">
							<input
								type="text"
								className="h-[32px] p-[8px] border-solid border-[0.5px] border-[#D0D0D0] rounded-[8px] max-w-[100px]"
								placeholder="min."
								value={makeKiroText(value[0])}
							/>
							<span className="content-center">-</span>
							<input
								type="text"
								className="h-[32px] p-[8px] border-solid border-[0.5px] border-[#D0D0D0] rounded-[8px] max-w-[100px]"
								placeholder="max."
								value={makeKiroText(value[1])}
							/>
						</div>
					</div>
				)}
			</Box>
		</Box>
	);
};
