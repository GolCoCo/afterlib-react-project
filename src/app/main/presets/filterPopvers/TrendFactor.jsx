import {Popover, Typography} from '@mui/material';
import {FilterMenuItem} from './FilterMenuItem';
import PopupState, {bindHover, bindPopover, bindTrigger} from 'material-ui-popup-state';
import {usePopupState} from 'material-ui-popup-state/hooks';
import {FilterValueRangeItem} from './FilterValueItem';
import {CollapsableCustomRange} from '../components/CollapsableCustomRange';

const suggestedFilters = [
	{
		min: 0,
		max: 10,
	},
	{
		min: 10,
		max: 30,
	},
	{
		min: 30,
		max: 60,
	},
	{
		min: 60,
		max: 100,
	},
];

const suggestedFilterIndex = ({setting}) => {
	if (!setting || !setting.trendFactor || setting.trendFactor.length != 2) return -1;
	return suggestedFilters.findIndex((_) => _.min == setting.trendFactor[0] && _.max == setting.trendFactor[1]);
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
						value={setting.trendFactor ?? [0, 100]}
						min={0}
						max={100}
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
						onClick={() => handleConfirm(setting.trendFactor[0], setting.trendFactor[1])}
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

export const FilterTrendFactorPopup = ({preset, updatePreset, filterStatus}) => {
	const {trendFactor: isSet} = filterStatus;
	const {setting} = preset;
	const popupState = usePopupState({variant: 'popover', popupId: 'filter-trend-factor-popup-popover'});
	const handleConfirm = (min, max) => {
		updatePreset({
			...preset,
			setting: {
				...setting,
				trendFactor: [min, max],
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
						<g clipPath="url(#clip0_4501_2479)">
							<path
								d="M14.1668 10C13.2299 10.9369 9.5835 13.75 9.5835 13.75M14.1668 10C16.6668 7.5 16.6668 5.83333 16.6668 3.33333C14.1668 3.33333 12.5002 3.33333 10.0002 5.83333M14.1668 10L14.4754 11.5427C14.8032 13.182 14.2901 14.8767 13.108 16.0588L12.6043 16.5626C12.1345 17.0324 11.3456 16.9219 11.023 16.3411L9.5835 13.75M10.0002 5.83333L6.25016 10.4167M10.0002 5.83333L8.45745 5.52479C6.81815 5.19693 5.12345 5.71004 3.94134 6.89216L3.4376 7.3959C2.96781 7.86569 3.07829 8.65451 3.65906 8.97716L6.25016 10.4167M6.25016 10.4167L9.5835 13.75M12.9168 7.08374L12.0835 7.91707M2.50016 17.5L5.19436 16.9612C6.05054 16.7899 6.66683 16.0382 6.66683 15.165V15.165C6.66683 14.1534 5.84675 13.3333 4.83513 13.3333V13.3333C3.96199 13.3333 3.21024 13.9496 3.039 14.8058L2.50016 17.5Z"
								stroke="#242424"
								strokeWidth="1.5"
								strokeLinecap="round"
								strokeLinejoin="round"
							/>
						</g>
						<defs>
							<clipPath id="clip0_4501_2479">
								<rect width="20" height="20" fill="white" />
							</clipPath>
						</defs>
					</svg>
				}
				filterName={isSet ? `Trend factor (${setting.trendFactor[0]} - ${setting.trendFactor[1]})` : 'Trend factor'}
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
							trendFactor: undefined,
						},
					});
				}}
				preset={preset}
				filterName={'Trend factor'}
				setFilterValue={(nv) => {
					updatePreset({
						...preset,
						setting: {
							...setting,
							trendFactor: [...nv],
						},
					});
				}}
			/>
		</div>
	);
};
