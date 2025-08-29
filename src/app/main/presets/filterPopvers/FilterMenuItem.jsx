export const FilterMenuItem = ({icon, filterName, ...rest}) => {
	return (
		<div
			className="flex flex-row items-center py-[6px] px-[8px] gap-[8px] bg-[#FFF] hover:bg-[#F2F2F2] rounded-[4px] min-w-[270px] text-[#999] hover:text-[#3D3D3D] cursor-pointer select-none"
			{...rest}
		>
			{icon}
			<span className="font-[500] text-[14px] leading-[20px] text-[#242424] hover:text-[#242424] flex-grow">{filterName}</span>
			<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
				<path d="M8.5 13L11.5 10L8.5 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
			</svg>
		</div>
	);
};
