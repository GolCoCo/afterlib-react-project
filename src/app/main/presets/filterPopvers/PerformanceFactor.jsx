import {Popover, Typography} from '@mui/material';
import {FilterMenuItem} from './FilterMenuItem';
import PopupState, {bindHover, bindPopover, bindTrigger} from 'material-ui-popup-state';
import {usePopupState} from 'material-ui-popup-state/hooks';
import {FilterValueRangeItem} from './FilterValueItem';
import {makeKiroText} from 'app/utils/index';
import {CollapsableCustomRange} from '../components/CollapsableCustomRange';

const suggestedFilters = [
	{
		min: 1000,
		max: 5000,
	},
	{
		min: 5000,
		max: 50000,
	},
	{
		min: 50000,
		max: 300000,
	},
	{
		min: 300000,
		max: 100000000,
	},
];

const suggestedFilterIndex = ({setting}) => {
	if (!setting || !setting.performance || setting.performance.length != 2) return -1;
	return suggestedFilters.findIndex((_) => _.min == setting.performance[0] && _.max == setting.performance[1]);
};

export const FilterPopover = ({handleClose, handleConfirm, handleReset, setFilterValue, preset, filterName, ...rest}) => {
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
					<span className="font-[500] text-[12px] leading-[16px] text-[#999]">{filterName}</span>
					<div className="grid grid-cols-2 gap-[4px] w-full">
						{suggestedFilters.map((_, index) => (
							<FilterValueRangeItem value={_} key={index} onClick={() => handleConfirm(_.min, _.max)} isSelected={index == selectedIndex} />
						))}
					</div>
					<CollapsableCustomRange
						value={setting.performance ?? [0, 100000000]}
						min={0}
						max={100000000}
						onChange={(_, nv) => {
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
						onClick={() => handleConfirm(setting.performance[0], setting.performance[1])}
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

export const FilterPerformanceFactorPopup = ({preset, updatePreset, filterStatus}) => {
	const {performance: isSet} = filterStatus;
	const {setting} = preset;
	const popupState = usePopupState({variant: 'popover', popupId: 'filter-trend-factor-popup-popover'});
	const handleConfirm = (min, max) => {
		updatePreset({
			...preset,
			setting: {
				...setting,
				performance: [min, max],
			},
		});
		setTimeout(() => {
			popupState.close();
		}, 500);
	};
	return (
		<div>
			<FilterMenuItem
				icon={
					<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
						<path
							d="M16.8076 8.51466C17.252 9.4729 17.5 10.5407 17.5 11.6665C17.5 12.8902 17.2069 14.0455 16.6871 15.066C16.4347 15.5616 15.9032 15.8332 15.3471 15.8332H4.65292C4.09677 15.8332 3.56532 15.5616 3.31289 15.066C2.79309 14.0455 2.5 12.8902 2.5 11.6665C2.5 7.52437 5.85786 4.1665 10 4.1665C11.1026 4.1665 12.1496 4.40443 13.0925 4.83174M10.5893 11.0773C10.2638 10.7519 9.73618 10.7519 9.41074 11.0773C9.08531 11.4028 9.08531 11.9304 9.41074 12.2559C9.73618 12.5813 10.2638 12.5813 10.5893 12.2559C10.9147 11.9304 10.9147 11.4028 10.5893 11.0773ZM10.5893 11.0773L15.8926 5.77405"
							stroke="#242424"
							strokeWidth="1.5"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
					</svg>
				}
				filterName={
					isSet ? `Performance factor (${makeKiroText(setting.performance[0])} - ${makeKiroText(setting.performance[1])})` : 'Performance factor'
				}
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
							performance: undefined,
						},
					});
				}}
				preset={preset}
				filterName={'Performance factor'}
				setFilterValue={(nv) => {
					updatePreset({
						...preset,
						setting: {
							...setting,
							performance: [...nv],
						},
					});
				}}
			/>
		</div>
	);
};
