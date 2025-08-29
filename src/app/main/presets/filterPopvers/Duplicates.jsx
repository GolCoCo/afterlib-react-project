import {Popover, Typography} from '@mui/material';
import {FilterMenuItem} from './FilterMenuItem';
import PopupState, {bindHover, bindPopover, bindTrigger} from 'material-ui-popup-state';
import {usePopupState} from 'material-ui-popup-state/hooks';
import {FilterValueRangeItem} from './FilterValueItem';
import {CollapsableCustomRange} from '../components/CollapsableCustomRange';

const suggestedFilters = [
	{
		min: 20,
		max: 100,
	},
	{
		min: 100,
		max: 300,
	},
	{
		min: 300,
		max: 500,
	},
	{
		min: 500,
		max: 1000,
	},
];

const suggestedFilterIndex = ({setting}) => {
	if (!setting || !setting.duplicates || setting.duplicates.length != 2) return -1;
	return suggestedFilters.findIndex((_) => _.min == setting.duplicates[0] && _.max == setting.duplicates[1]);
};
const FilterPopover = ({handleClose, handleConfirm, handleReset, setFilterValue, preset, ...rest}) => {
	const selectedIndex = suggestedFilterIndex(preset);
	const {setting} = preset;
	return (
		<Popover
			anchorOrigin={{
				vertical: 'top',
				horizontal: 'right',
			}}
			transformOrigin={{
				vertical: 'top',
				horizontal: 'left',
			}}
			PaperProps={{
				style: {marginLeft: '10px'},
			}}
			disableAutoFocus
			onClose={() => handleClose()}
			{...rest}
		>
			<div className="flex w-full flex-col justify-center items-start p-0 max-h-[500px] bg-[#FFF] border-[1px] border-solid border-[#D0D0D0] rounded-[8px] overflow-hidden top-[10px] min-w-[282px]">
				<div className="flex flex-col p-[12px] gap-[6px] w-full">
					<span className="font-[500] text-[12px] leading-[16px] text-[#999]">Active ads</span>
					<div className="grid grid-cols-2 gap-[4px] w-full">
						{suggestedFilters.map((_, index) => (
							<FilterValueRangeItem value={_} key={index} onClick={() => handleConfirm(_.min, _.max)} isSelected={index == selectedIndex} />
						))}
					</div>
					<CollapsableCustomRange
						value={setting.duplicates ?? []}
						min={0}
						max={1000}
						onChange={(e, nv) => {
							setFilterValue(nv);
						}}
					/>
				</div>
				<div className="w-full flex flex-row justify-between items-center p-[6px] gap-[6px] text-[#3D3D3D] font-[600] leading-[14px] text-[11px] bg-[#F5F5F5] border-t-[1px] border-solid border-[#D0D0D0] rounded-b-[8px]">
					<div
						className="flex flex-row justify-center items-center p-[4px] gap-[4px] m-0 rounded-[4px] cursor-pointer border-0 hover:border-[2px] border-solid border-[#BFBFBF] hover:p-[2px] hover:bg-[#FFF] select-none"
						onClick={handleReset}
					>
						<svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
							<path
								d="M2.5 6.5C2.5 8.433 4.067 10 6 10C7.933 10 9.5 8.433 9.5 6.5C9.5 4.567 7.933 3 6 3H3.5M3.5 3L5 1.5M3.5 3L5 4.5"
								stroke="#242424"
								strokeLinecap="round"
								strokeLinejoin="round"
							/>
						</svg>
						<span>Reset</span>
					</div>
					<div
						className="flex flex-row justify-center items-center p-[4px] gap-[4px] m-0 rounded-[4px] cursor-pointer border-0 hover:border-[2px] border-solid border-[#BFBFBF] hover:p-[2px] hover:bg-[#FFF] select-none"
						onClick={() => handleConfirm(setting.duplicates[0], setting.duplicates[1])}
					>
						<svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
							<path
								d="M4.99999 5.5L2.99999 7.5M2.99999 7.5L4.99999 9.5M2.99999 7.5H7.5C8.60457 7.5 9.5 6.60487 9.5 5.5003C9.49999 4.08207 9.49999 2.36778 9.49999 2"
								stroke="#242424"
								strokeLinecap="round"
								strokeLinejoin="round"
							/>
						</svg>

						<span>Confirm</span>
					</div>
				</div>
			</div>
		</Popover>
	);
};

export const FilterDuplicatesPopup = ({preset, updatePreset, filterStatus}) => {
	const {duplicates: isSet} = filterStatus;
	const {setting} = preset;
	const popupState = usePopupState({variant: 'popover', popupId: 'filter-duplicates-popup-popover'});
	const handleConfirm = (min, max) => {
		updatePreset({
			...preset,
			setting: {
				...setting,
				duplicates: [min, max],
			},
		});
		setTimeout(() => {
			popupState.close();
		}, 100);
	};
	return (
		<div>
			<FilterMenuItem
				icon={
					<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
						<path
							d="M7.5 12.5H4.5C3.39543 12.5 2.5 11.6046 2.5 10.5V4.5C2.5 3.39543 3.39543 2.5 4.5 2.5H10.5C11.6046 2.5 12.5 3.39543 12.5 4.5V7.5M9.5 17.5H15.5C16.6046 17.5 17.5 16.6046 17.5 15.5V9.5C17.5 8.39543 16.6046 7.5 15.5 7.5H9.5C8.39543 7.5 7.5 8.39543 7.5 9.5V15.5C7.5 16.6046 8.39543 17.5 9.5 17.5Z"
							stroke="#242424"
							strokeWidth="1.5"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
					</svg>
				}
				filterName={isSet ? `Active Ads (${setting.duplicates[0]} - ${setting.duplicates[1]})` : 'Active Ads'}
				{...bindTrigger(popupState)}
			/>
			<FilterPopover
				{...bindPopover(popupState)}
				handleConfirm={handleConfirm}
				handleReset={() => {
					popupState.close();
					updatePreset({
						...preset,
						setting: {
							...setting,
							duplicates: undefined,
						},
					});
				}}
				preset={preset}
				setFilterValue={(nv) => {
					updatePreset({
						...preset,
						setting: {
							...setting,
							duplicates: [...nv],
						},
					});
				}}
			/>
		</div>
	);
};
