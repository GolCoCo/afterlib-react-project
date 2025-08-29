import {Popover, Typography} from '@mui/material';
import {FilterMenuItem} from './FilterMenuItem';
import PopupState, {bindHover, bindPopover, bindTrigger} from 'material-ui-popup-state';
import {usePopupState} from 'material-ui-popup-state/hooks';
import {CreationDateRangePicker} from '../components/CreationDateRangePicker';
import {format} from 'date-fns';
import moment from 'moment';
import {useState} from 'react';

export const FilterPopover = ({handleClose, handleConfirm, handleReset, setFilterValue, preset, filterName, ...rest}) => {
	const {setting} = preset;
	const [updatedDateRange, setUpdated] = useState(setting.dateRange ?? []);
	const handleDateRangeChange = (range) => {
		setUpdated([...range]);
	};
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
					<CreationDateRangePicker dateRange={updatedDateRange} onChange={handleDateRangeChange} />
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
						onClick={() => handleConfirm(...updatedDateRange)}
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

export const FilterCreationDatePopup = ({preset, updatePreset, filterStatus}) => {
	const {dateRange: isSet} = filterStatus;
	const {setting} = preset;
	const popupState = usePopupState({variant: 'popover', popupId: 'filter-trend-factor-popup-popover'});
	const handleConfirm = (min, max) => {
		updatePreset({
			...preset,
			setting: {
				...setting,
				dateRange: [min, max],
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
							d="M16.6668 7.5H3.3335M5.8335 2.5V4.16667M14.1668 2.5V4.16667M5.33349 17.5H14.6668C15.7714 17.5 16.6668 16.6046 16.6668 15.5V6.16667C16.6668 5.0621 15.7714 4.16667 14.6668 4.16667H5.3335C4.22893 4.16667 3.3335 5.0621 3.3335 6.16666V15.5C3.3335 16.6046 4.22892 17.5 5.33349 17.5Z"
							stroke="#242424"
							strokeWidth="1.5"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
					</svg>
				}
				filterName={
					isSet
						? `Creation Date (${moment(setting.dateRange[0]).format('DD.MM.yyyy')} - ${moment(setting.dateRange[1]).format('DD.MM.yyyy')})`
						: 'Creation Date'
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
							dateRange: undefined,
						},
					});
				}}
				preset={preset}
				filterName={'Creation Date'}
				setFilterValue={(nv) => {
					updatePreset({
						...preset,
						setting: {
							...setting,
							dateRange: [...nv],
						},
					});
				}}
			/>
		</div>
	);
};
