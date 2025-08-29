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
	if (!setting || !setting.audienceReach || setting.audienceReach.length != 2) return -1;
	return suggestedFilters.findIndex((_) => _.min == setting.audienceReach[0] && _.max == setting.audienceReach[1]);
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
						value={setting.audienceReach ?? [0, 100000000]}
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
						onClick={() => handleConfirm(setting.audienceReach[0], setting.audienceReach[1])}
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

export const FilterAudienceReachPopup = ({preset, updatePreset, filterStatus}) => {
	const {audienceReach: isSet} = filterStatus;
	const {setting} = preset;
	const popupState = usePopupState({variant: 'popover', popupId: 'filter-trend-factor-popup-popover'});
	const handleConfirm = (min, max) => {
		updatePreset({
			...preset,
			setting: {
				...setting,
				audienceReach: [min, max],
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
							d="M15.4209 15.8334H16.6667C17.5871 15.8334 18.3891 15.0634 18.0967 14.1906C17.651 12.8605 16.5546 12.0561 14.6273 11.7775M12.0834 9.05382C12.3259 9.13047 12.6037 9.16675 12.9167 9.16675C14.3056 9.16675 15 8.45246 15 6.66675C15 4.88103 14.3056 4.16675 12.9167 4.16675C12.6037 4.16675 12.3259 4.20303 12.0834 4.27968M7.91667 11.6667C10.7363 11.6667 12.323 12.4044 12.9763 13.8796C13.4236 14.8896 12.4379 15.8334 11.3333 15.8334H4.5C3.39543 15.8334 2.40976 14.8896 2.85702 13.8796C3.51034 12.4044 5.09706 11.6667 7.91667 11.6667ZM7.91667 9.16675C9.30556 9.16675 10 8.45246 10 6.66675C10 4.88103 9.30556 4.16675 7.91667 4.16675C6.52778 4.16675 5.83333 4.88103 5.83333 6.66675C5.83333 8.45246 6.52778 9.16675 7.91667 9.16675Z"
							stroke="#242424"
							strokeWidth="1.5"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
					</svg>
				}
				filterName={
					isSet ? `Audience reach (${makeKiroText(setting.audienceReach[0])} - ${makeKiroText(setting.audienceReach[1])})` : 'Audience reach'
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
							audienceReach: undefined,
						},
					});
				}}
				preset={preset}
				filterName={'Audience reach'}
				setFilterValue={(nv) => {
					updatePreset({
						...preset,
						setting: {
							...setting,
							audienceReach: [...nv],
						},
					});
				}}
			/>
		</div>
	);
};
