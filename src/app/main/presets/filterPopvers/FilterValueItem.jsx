import {makeKiroText} from 'app/utils/index';

export const FilterValueRangeItem = ({value, isSelected, handleSelect, ...rest}) => {
	return (
		<div
			className={`flex flex-row items-center justify-between p-[8px] gap-[4px]  ${
				isSelected ? 'bg-[#50CD89]' : 'bg-[#F5F5F5]'
			} rounded-[8px] w-full cursor-pointer select-none`}
			onClick={handleSelect}
			{...rest}
		>
			<span className="font-[500] text-[12px] leading-[16px] text-[#242424] ">
				{value.max == 100000000 ? `${makeKiroText(value.min)}+` : `${makeKiroText(value.min)} - ${makeKiroText(value.max)}`}
			</span>
			{isSelected && (
				<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
					<path
						d="M4.6665 8.38087L6.88873 10.6666L11.3332 5.33325"
						stroke="#052C17"
						strokeWidth="1.5"
						strokeLinecap="round"
						strokeLinejoin="round"
					/>
				</svg>
			)}
		</div>
	);
};
