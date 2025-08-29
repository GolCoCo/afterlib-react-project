export const PresetSearchInput = ({handleChange, value}) => {
	return (
		<div className="rounded-[8px] bg-[#FFF] border-[1.5px] p-[0] border-solid border-[#BFBFBF] overflow-hidden flex flex-col items-center  min-w-[350px]">
			<div className="w-full min-w-[350px] p-[8px] gap-[6px] min-h-[32px] flex flex-row items-center bg-[#FFF] h-[16px] ">
				<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="min-w-[16px]">
					<path
						d="M8.92614 8.92638L12.6667 12.667M6.33341 10.0003C8.35846 10.0003 10.0001 8.3587 10.0001 6.33366C10.0001 4.30861 8.35846 2.66699 6.33341 2.66699C4.30837 2.66699 2.66675 4.30861 2.66675 6.33366C2.66675 8.3587 4.30837 10.0003 6.33341 10.0003Z"
						stroke="#999999"
						strokeWidth="1.5"
						strokeLinecap="round"
						strokeLinejoin="round"
					/>
				</svg>

				<input
					className="flex-grow border-0 p-0 placeholder:text-[12px] placeholder:font-[400] placeholder:leading-[16px] text-[12px] font-[400] leading-[16px] text-[#242424]"
					placeholder="Search (CMD + K)"
					onChange={handleChange}
					value={value}
				></input>
			</div>
		</div>
	);
};
