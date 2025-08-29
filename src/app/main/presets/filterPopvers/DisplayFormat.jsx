import {Box, Popover, Typography} from '@mui/material';
import {FilterMenuItem} from './FilterMenuItem';
import PopupState, {bindHover, bindPopover, bindTrigger} from 'material-ui-popup-state';
import {usePopupState} from 'material-ui-popup-state/hooks';
import {FilterValueRangeItem} from './FilterValueItem';
import {displayFilterFormatlabels} from '../PresetFilterItems';

export const CheckItem = ({title, isChecked, setIsChecked}) => {
	const handleToggle = () => {
		setIsChecked(!isChecked);
	};
	return (
		<Box
			className="flex flex-row justify-between w-full items-center cursor-pointer bg-white hover:bg-[#F2F2F2] gap-[8px] py-[6px] px-[8px] rounded-[4px]"
			onClick={handleToggle}
		>
			<span className="font-[500] text-[14px] leading-[20px] text-[#242424]">{title}</span>
			{isChecked ? (
				<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
					<g clip-path="url(#clip0_3512_65536)">
						<rect x="3" y="3" width="14" height="14" rx="2" fill="#242424" />
						<path
							d="M7.08301 10.3332L9.02745 12.3332L12.9163 7.6665"
							stroke="white"
							strokeWidth="1.5"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
					</g>
					<defs>
						<clipPath id="clip0_3512_65536">
							<rect x="3" y="3" width="14" height="14" rx="2" fill="white" />
						</clipPath>
					</defs>
				</svg>
			) : (
				<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
					<rect x="3" y="3" width="14" height="14" rx="2" fill="#DADADA" />
				</svg>
			)}
		</Box>
	);
};
export const FilterPopover = ({handleClose, handleConfirm, handleReset, setFilterValue, preset, filterName, ...rest}) => {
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
					<div className="w-full flex flex-col gap-0">
						{Object.keys(displayFilterFormatlabels).map((formatKey) => (
							<CheckItem
								title={displayFilterFormatlabels[formatKey]}
								isChecked={setting.displayFormat && setting.displayFormat.includes(formatKey)}
								setIsChecked={(val) => {
									setFilterValue(!val ? setting.displayFormat.filter((_) => _ != formatKey) : [...(setting.displayFormat ?? []), formatKey]);
								}}
							/>
						))}
					</div>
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
						onClick={() => handleConfirm(setting.displayFormat)}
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

export const FilterDisplayFormatPopup = ({preset, updatePreset, filterStatus}) => {
	const {displayFormat: isSet} = filterStatus;
	const {setting} = preset;
	const popupState = usePopupState({variant: 'popover', popupId: 'filter-audience-gender-popup-popover'});
	const handleConfirm = (value) => {
		updatePreset({
			...preset,
			setting: {
				...setting,
				displayFormat: [...value],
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
							d="M10 15.0001L6.66667 4.16675H5.83333L2.5 15.0001M3.52564 11.6667H8.97436M12.0833 8.33341C13.3333 7.50008 16.6667 6.66675 16.6667 9.58341C16.6667 12.5001 16.6667 15.0001 16.6667 15.0001M16.6667 10.4167C15.4167 10.8334 11.6667 10.8334 11.6667 13.3334C11.6667 15.8334 15.4167 15.0001 16.6667 12.9167"
							stroke="#242424"
							strokeWidth="1.5"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
					</svg>
				}
				filterName={isSet ? `Display Format ( ${setting.displayFormat.length} )` : 'Display Format'}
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
							displayFormat: undefined,
						},
					});
				}}
				preset={preset}
				filterName={'Display Format'}
				setFilterValue={(nv) => {
					updatePreset({
						...preset,
						setting: {
							...setting,
							displayFormat: [...nv],
						},
					});
				}}
			/>
		</div>
	);
};
