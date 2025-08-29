import {Box, Popover, Typography} from '@mui/material';
import {FilterMenuItem} from './FilterMenuItem';
import PopupState, {bindHover, bindPopover, bindTrigger} from 'material-ui-popup-state';
import {usePopupState} from 'material-ui-popup-state/hooks';
import websiteList from 'app/shared-components/static/websiteList';
import {displayFilterFormatlabels} from '../PresetFilterItems';
import {useEffect, useMemo, useState} from 'react';

export const CheckItem = ({data, isChecked, setIsChecked}) => {
	const handleToggle = () => {
		setIsChecked(!isChecked);
	};
	return (
		<Box
			className="flex flex-row justify-between w-full items-center cursor-pointer bg-white hover:bg-[#F2F2F2] gap-[8px] py-[6px] px-[8px] rounded-[4px]"
			onClick={handleToggle}
		>
			<div className="flex flex-row gap-[8px]">
				<img className="w-24 h-24" src={`/assets/afterlib/images/tech-icons/${data.slug}.png`} alt={data.slug} />
				<span className="font-[500] text-[14px] leading-[20px] text-[#242424]">{data.label}</span>
			</div>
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
	const [searchText, setSearchText] = useState('');
	const shopSystemWebsiteList = useMemo(
		() => [
			...websiteList.filter(
				(website) => website.category === 'shopSystem' && website.label.toLocaleLowerCase().includes(searchText.toLocaleLowerCase()),
			),
		],
		[searchText],
	);
	const funnelsCoWebSiteList = useMemo(
		() => [
			...websiteList.filter(
				(website) => website.category === 'funnels-co' && website.label.toLocaleLowerCase().includes(searchText.toLocaleLowerCase()),
			),
		],
		[searchText],
	);
	const PODWebSiteList = useMemo(
		() => [
			...websiteList.filter(
				(website) => website.category === 'POD' && website.label.toLocaleLowerCase().includes(searchText.toLocaleLowerCase()),
			),
		],
		[searchText],
	);
	const pixelsTrackingWebsiteList = useMemo(
		() => [
			...websiteList.filter(
				(website) => website.category === 'pixels-tracking' && website.label.toLocaleLowerCase().includes(searchText.toLocaleLowerCase()),
			),
		],
		[searchText],
	);
	const paymentMethodsWebsiteList = useMemo(
		() => [
			...websiteList.filter(
				(website) => website.category === 'paymentMethods' && website.label.toLocaleLowerCase().includes(searchText.toLocaleLowerCase()),
			),
		],
		[searchText],
	);
	const otherWebsiteList = useMemo(
		() => [
			...websiteList.filter(
				(website) => website.category === 'other' && website.label.toLocaleLowerCase().includes(searchText.toLocaleLowerCase()),
			),
		],
		[searchText],
	);

	useEffect(() => {
		setSearchText('');
	}, []);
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
				<div className="flex flex-col p-[12px] gap-[6px] w-full overflow-auto">
					<div className="rounded-[8px] bg-[#FFF] border-[1.5px] p-[0] border-solid border-[#BFBFBF] overflow-hidden flex flex-col items-center min-h-[32px] max-h-[32px]">
						<div className="w-[350px] p-[8px] gap-[6px] min-h-[32px] max-h-[32px] flex flex-row items-center bg-[#FFF]">
							<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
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
								placeholder="Search technology"
								onChange={(e) => setSearchText(e.target.value)}
								value={searchText}
							></input>
						</div>
					</div>
					<div className="w-full flex flex-col gap-0">
						{shopSystemWebsiteList.length > 0 && (
							<Typography className="font-[400] text-[10px] leading-[14px] text-[#3D3D3D] p-[8px] pb-[4px]">Shop System</Typography>
						)}
						{shopSystemWebsiteList.length > 0 &&
							shopSystemWebsiteList.map((website, index) => (
								<CheckItem
									key={index}
									data={website}
									isChecked={setting.technology_slugs && setting.technology_slugs.includes(website.slug)}
									setIsChecked={(val) => {
										setFilterValue(
											!val ? setting.technology_slugs.filter((_) => _ != website.slug) : [...(setting.technology_slugs ?? []), website.slug],
										);
									}}
								/>
							))}
						{funnelsCoWebSiteList.length > 0 && (
							<Typography className="font-[400] text-[10px] leading-[14px] text-[#3D3D3D] p-[8px] pb-[4px]">Funnels & Co</Typography>
						)}
						{funnelsCoWebSiteList.length > 0 &&
							funnelsCoWebSiteList.map((website, index) => (
								<CheckItem
									key={index}
									data={website}
									isChecked={setting.technology_slugs && setting.technology_slugs.includes(website.slug)}
									setIsChecked={(val) => {
										setFilterValue(
											!val ? setting.technology_slugs.filter((_) => _ != website.slug) : [...(setting.technology_slugs ?? []), website.slug],
										);
									}}
								/>
							))}
						{PODWebSiteList.length > 0 && (
							<Typography className="font-[400] text-[10px] leading-[14px] text-[#3D3D3D] p-[8px] pb-[4px]">POD</Typography>
						)}
						{PODWebSiteList.length > 0 &&
							PODWebSiteList.map((website, index) => (
								<CheckItem
									key={index}
									data={website}
									isChecked={setting.technology_slugs && setting.technology_slugs.includes(website.slug)}
									setIsChecked={(val) => {
										setFilterValue(
											!val ? setting.technology_slugs.filter((_) => _ != website.slug) : [...(setting.technology_slugs ?? []), website.slug],
										);
									}}
								/>
							))}
						{pixelsTrackingWebsiteList.length > 0 && (
							<Typography className="font-[400] text-[10px] leading-[14px] text-[#3D3D3D] p-[8px] pb-[4px]">Pixels & Tracking</Typography>
						)}
						{pixelsTrackingWebsiteList.length > 0 &&
							pixelsTrackingWebsiteList.map((website, index) => (
								<CheckItem
									key={index}
									data={website}
									isChecked={setting.technology_slugs && setting.technology_slugs.includes(website.slug)}
									setIsChecked={(val) => {
										setFilterValue(
											!val ? setting.technology_slugs.filter((_) => _ != website.slug) : [...(setting.technology_slugs ?? []), website.slug],
										);
									}}
								/>
							))}
						{paymentMethodsWebsiteList.length > 0 && (
							<Typography className="font-[400] text-[10px] leading-[14px] text-[#3D3D3D] p-[8px] pb-[4px]">Payment Methods</Typography>
						)}
						{paymentMethodsWebsiteList.length > 0 &&
							paymentMethodsWebsiteList.map((website, index) => (
								<CheckItem
									key={index}
									data={website}
									isChecked={setting.technology_slugs && setting.technology_slugs.includes(website.slug)}
									setIsChecked={(val) => {
										setFilterValue(
											!val ? setting.technology_slugs.filter((_) => _ != website.slug) : [...(setting.technology_slugs ?? []), website.slug],
										);
									}}
								/>
							))}
						{otherWebsiteList.length > 0 && (
							<Typography className="font-[400] text-[10px] leading-[14px] text-[#3D3D3D] p-[8px] pb-[4px]">Other</Typography>
						)}
						{otherWebsiteList.length > 0 &&
							otherWebsiteList.map((website, index) => (
								<CheckItem
									key={index}
									data={website}
									isChecked={setting.technology_slugs && setting.technology_slugs.includes(website.slug)}
									setIsChecked={(val) => {
										setFilterValue(
											!val ? setting.technology_slugs.filter((_) => _ != website.slug) : [...(setting.technology_slugs ?? []), website.slug],
										);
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
						onClick={() => handleConfirm(setting.technology_slugs)}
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

export const FilterTechnologiesPopup = ({preset, updatePreset, filterStatus}) => {
	const {technology_slugs: isSet} = filterStatus;
	const {setting} = preset;
	const popupState = usePopupState({variant: 'popover', popupId: 'filter-audience-gender-popup-popover'});
	const handleConfirm = (value) => {
		updatePreset({
			...preset,
			setting: {
				...setting,
				technology_slugs: [...value],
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
							d="M11.6665 10.0001C11.6665 11.841 10.1741 13.3334 8.33317 13.3334H4.99984C3.15889 13.3334 1.6665 11.841 1.6665 10.0001C1.6665 8.15913 3.15889 6.66675 4.99984 6.66675H6.6665M8.33317 10.0001C8.33317 8.15913 9.82556 6.66675 11.6665 6.66675H14.9998C16.8408 6.66675 18.3332 8.15913 18.3332 10.0001C18.3332 11.841 16.8408 13.3334 14.9998 13.3334H13.3332"
							stroke="#242424"
							strokeWidth="1.5"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
					</svg>
				}
				filterName={isSet ? `Technologies ( ${setting.technology_slugs.length} )` : 'Technologies'}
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
							technology_slugs: undefined,
						},
					});
				}}
				preset={preset}
				filterName={'Technologies'}
				setFilterValue={(nv) => {
					updatePreset({
						...preset,
						setting: {
							...setting,
							technology_slugs: [...nv],
						},
					});
				}}
			/>
		</div>
	);
};
