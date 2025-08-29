import {Popover} from '@mui/material';
import {FilterDuplicatesPopup} from './filterPopvers/Duplicates';
import {FilterTrendFactorPopup} from './filterPopvers/TrendFactor';
import {FilterPerformanceFactorPopup} from './filterPopvers/PerformanceFactor';
import {FilterAudienceReachPopup} from './filterPopvers/AudienceReach';
import {filterUsageStatus} from './PresetFilterContainer';
import {useMemo, useState} from 'react';
import {FilterAudienceGenderPopup} from './filterPopvers/AudienceGender';
import {FilterCreationDatePopup} from './filterPopvers/CreationDate';
import {FilterDisplayFormatPopup} from './filterPopvers/DisplayFormat';
import {FilterTechnologiesPopup} from './filterPopvers/TechnologySlugs';
import {FilterCountriesPopup} from './filterPopvers/Countries';

export const EditFilterPopover = ({open, anchorEl, handleClose, handleSave, preset}) => {
	const [updatedPreset, setUpdatedPreset] = useState(preset);
	const filterStatus = useMemo(() => filterUsageStatus(updatedPreset), [updatedPreset]);
	return (
		<Popover
			anchorOrigin={{
				vertical: 'bottom',
				horizontal: 'center',
			}}
			transformOrigin={{
				vertical: 'top',
				horizontal: 'center',
			}}
			open={open}
			anchorEl={anchorEl}
			onClose={() => handleClose()}
			PaperProps={{
				style: {marginTop: '5px'},
			}}
			disableAutoFocus
		>
			<div className="flex w-full flex-col justify-center items-start p-0 max-h-[500px] bg-[#FFF] border-[1px] border-solid border-[#D0D0D0] rounded-[8px] overflow-hidden top-[10px]">
				<div className="w-full flex flex-row justify-between items-center p-[6px] gap-[6px] text-[#3D3D3D] font-[600] leading-[14px] text-[11px] bg-[#F5F5F5] border-b-[1px] border-solid border-[#D0D0D0] rounded-t-[8px]">
					<div
						className="p-[4px] gap-[4px] m-0 rounded-[4px] cursor-pointer border-0 hover:border-[2px] border-solid border-[#BFBFBF] hover:p-[2px] hover:bg-[#FFF] select-none"
						onClick={() => handleClose()}
					>
						Cancel
					</div>
					<div
						className="flex flex-row justify-center items-center p-[4px] gap-[4px] m-0 rounded-[4px] cursor-pointer border-0 hover:border-[2px] border-solid border-[#BFBFBF] hover:p-[2px] hover:bg-[#FFF] select-none"
						onClick={() => handleSave(updatedPreset)}
					>
						<svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
							<path d="M3.5 6.28571L5.16667 8L8.5 4" stroke="#242424" strokeLinecap="round" strokeLinejoin="round" />
						</svg>
						<span>Save</span>
					</div>
				</div>
				<div className="p-[4px]">
					<FilterDuplicatesPopup preset={updatedPreset} updatePreset={setUpdatedPreset} filterStatus={filterStatus} />
					<FilterTrendFactorPopup preset={updatedPreset} updatePreset={setUpdatedPreset} filterStatus={filterStatus} />
					<FilterPerformanceFactorPopup preset={updatedPreset} updatePreset={setUpdatedPreset} filterStatus={filterStatus} />
					<FilterAudienceReachPopup preset={updatedPreset} updatePreset={setUpdatedPreset} filterStatus={filterStatus} />
					<FilterAudienceGenderPopup preset={updatedPreset} updatePreset={setUpdatedPreset} filterStatus={filterStatus} />
					<FilterDisplayFormatPopup preset={updatedPreset} updatePreset={setUpdatedPreset} filterStatus={filterStatus} />
					<FilterCreationDatePopup preset={updatedPreset} updatePreset={setUpdatedPreset} filterStatus={filterStatus} />
					<FilterTechnologiesPopup preset={updatedPreset} updatePreset={setUpdatedPreset} filterStatus={filterStatus} />
					<FilterCountriesPopup preset={updatedPreset} updatePreset={setUpdatedPreset} filterStatus={filterStatus} />
				</div>
			</div>
		</Popover>
	);
};
