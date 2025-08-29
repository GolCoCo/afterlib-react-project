import {Box, Divider, Popover, Typography} from '@mui/material';
import {FilterMenuItem} from './FilterMenuItem';
import PopupState, {bindHover, bindPopover, bindTrigger} from 'material-ui-popup-state';
import {usePopupState} from 'material-ui-popup-state/hooks';
import {useEffect, useMemo, useState} from 'react';
import countriesList from 'app/shared-components/static/countriesList';
import ReactCountryFlag from 'react-country-flag';
import countryCodeLookup from 'country-code-lookup';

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
				<ReactCountryFlag
					countryCode={data.value}
					aria-label={data.value.toUpperCase()}
					title={data.value}
					svg
					style={{
						width: '16px',
						height: '16px',
						// ...(index == data.length || (index == 2 && {marginRight: '4px'})),
					}}
				/>
				{/* <img className="w-24 h-24" src={`/assets/afterlib/images/tech-icons/${data.value}.png`} alt={data.value} /> */}
				<span className="font-[500] text-[14px] leading-[20px] text-[#242424]">{data.name}</span>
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
export const FilterPopover = ({handleClose, handleConfirm, handleReset, setFilterValue, preset, filterName, allCountries, ...rest}) => {
	const {setting} = preset;
	const [searchText, setSearchText] = useState('');

	const topCountryList = useMemo(
		() => [...allCountries.filter((_) => _.status === 'top5' && _.name.toLocaleLowerCase().includes(searchText.toLocaleLowerCase()))],
		[searchText],
	);
	const europeanCountryList = useMemo(
		() => [...allCountries.filter((_) => _.status === 'european' && _.name.toLocaleLowerCase().includes(searchText.toLocaleLowerCase()))],
		[searchText],
	);
	const asianCountryList = useMemo(
		() => [...allCountries.filter((_) => _.status === 'asian' && _.name.toLocaleLowerCase().includes(searchText.toLocaleLowerCase()))],
		[searchText],
	);
	const southAmericanCountryList = useMemo(
		() => [
			...allCountries.filter((_) => _.status === 'southAmerican' && _.name.toLocaleLowerCase().includes(searchText.toLocaleLowerCase())),
		],
		[searchText],
	);
	const africanCountryList = useMemo(
		() => [...allCountries.filter((_) => _.status === 'african' && _.name.toLocaleLowerCase().includes(searchText.toLocaleLowerCase()))],
		[searchText],
	);
	const upcomingCountryList = useMemo(
		() => [...allCountries.filter((_) => _.status === 'upcoming' && _.name.toLocaleLowerCase().includes(searchText.toLocaleLowerCase()))],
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
								placeholder="Search country"
								onChange={(e) => setSearchText(e.target.value)}
								value={searchText}
							></input>
						</div>
					</div>
					<div className="w-full flex flex-col gap-0">
						{topCountryList.length > 0 && (
							<Typography className="font-[400] text-[10px] leading-[14px] text-[#3D3D3D] p-[8px] pb-[4px]">Popular</Typography>
						)}
						{topCountryList.length > 0 &&
							topCountryList.map((country, index) => (
								<CheckItem
									key={index}
									data={country}
									isChecked={setting.countries && setting.countries.includes(country.value)}
									setIsChecked={(val) => {
										setFilterValue(!val ? setting.countries.filter((_) => _ != country.value) : [...(setting.countries ?? []), country.value]);
									}}
								/>
							))}
						{topCountryList.length > 0 && <Divider style={{marginTop: 4, marginBottom: 4, marginLeft: '-12px', marginRight: '-12px'}} />}
						{europeanCountryList.length > 0 && (
							<Typography className="font-[400] text-[10px] leading-[14px] text-[#3D3D3D] p-[8px] pb-[4px]">Europe</Typography>
						)}
						{europeanCountryList.length > 0 &&
							europeanCountryList.map((country, index) => (
								<CheckItem
									key={index}
									data={country}
									isChecked={setting.countries && setting.countries.includes(country.value)}
									setIsChecked={(val) => {
										setFilterValue(!val ? setting.countries.filter((_) => _ != country.value) : [...(setting.countries ?? []), country.value]);
									}}
								/>
							))}
						{europeanCountryList.length > 0 && <Divider style={{marginTop: 4, marginBottom: 4, marginLeft: '-12px', marginRight: '-12px'}} />}
						{asianCountryList.length > 0 && (
							<Typography className="font-[400] text-[10px] leading-[14px] text-[#3D3D3D] p-[8px] pb-[4px]">Asia</Typography>
						)}
						{asianCountryList.length > 0 &&
							asianCountryList.map((country, index) => (
								<CheckItem
									key={index}
									data={country}
									isChecked={setting.countries && setting.countries.includes(country.value)}
									setIsChecked={(val) => {
										setFilterValue(!val ? setting.countries.filter((_) => _ != country.value) : [...(setting.countries ?? []), country.value]);
									}}
								/>
							))}
						{asianCountryList.length > 0 && <Divider style={{marginTop: 4, marginBottom: 4, marginLeft: '-12px', marginRight: '-12px'}} />}
						{southAmericanCountryList.length > 0 && (
							<Typography className="font-[400] text-[10px] leading-[14px] text-[#3D3D3D] p-[8px] pb-[4px]">South America</Typography>
						)}
						{southAmericanCountryList.length > 0 &&
							southAmericanCountryList.map((country, index) => (
								<CheckItem
									key={index}
									data={country}
									isChecked={setting.countries && setting.countries.includes(country.value)}
									setIsChecked={(val) => {
										setFilterValue(!val ? setting.countries.filter((_) => _ != country.value) : [...(setting.countries ?? []), country.value]);
									}}
								/>
							))}
						{southAmericanCountryList.length > 0 && (
							<Divider style={{marginTop: 4, marginBottom: 4, marginLeft: '-12px', marginRight: '-12px'}} />
						)}
						{africanCountryList.length > 0 && (
							<Typography className="font-[400] text-[10px] leading-[14px] text-[#3D3D3D] p-[8px] pb-[4px]">Africa</Typography>
						)}
						{africanCountryList.length > 0 &&
							africanCountryList.map((country, index) => (
								<CheckItem
									key={index}
									data={country}
									isChecked={setting.countries && setting.countries.includes(country.value)}
									setIsChecked={(val) => {
										setFilterValue(!val ? setting.countries.filter((_) => _ != country.value) : [...(setting.countries ?? []), country.value]);
									}}
								/>
							))}
						{africanCountryList.length > 0 && <Divider style={{marginTop: 4, marginBottom: 4, marginLeft: '-12px', marginRight: '-12px'}} />}
						{upcomingCountryList.length > 0 && (
							<Typography className="font-[400] text-[10px] leading-[14px] text-[#3D3D3D] p-[8px] pb-[4px]">Upcoming</Typography>
						)}
						{upcomingCountryList.length > 0 &&
							upcomingCountryList.map((country, index) => (
								<CheckItem
									key={index}
									data={country}
									isChecked={setting.countries && setting.countries.includes(country.value)}
									setIsChecked={(val) => {
										setFilterValue(!val ? setting.countries.filter((_) => _ != country.value) : [...(setting.countries ?? []), country.value]);
									}}
								/>
							))}
						{upcomingCountryList.length > 0 && <Divider style={{marginTop: 4, marginBottom: 4, marginLeft: '-12px', marginRight: '-12px'}} />}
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
						onClick={() => handleConfirm(setting.countries)}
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

export const FilterCountriesPopup = ({preset, updatePreset, filterStatus}) => {
	const {countries: isSet} = filterStatus;
	const {setting} = preset;
	const popupState = usePopupState({variant: 'popover', popupId: 'filter-audience-gender-popup-popover'});
	const handleConfirm = (value) => {
		updatePreset({
			...preset,
			setting: {
				...setting,
				countries: [...value],
			},
		});
		setTimeout(() => {
			popupState.close();
		}, 500);
	};

	const allCountries = useMemo(() => {
		const {REACT_APP_AVAILABLE_COUNTRIES, REACT_APP_EUROPE_AVAILABLE_COUNTRIES} = import.meta.env;
		const availabeCountries = JSON.parse(REACT_APP_AVAILABLE_COUNTRIES);
		const europeanCountries = JSON.parse(REACT_APP_EUROPE_AVAILABLE_COUNTRIES);
		const top5Countries = ['US', 'AU', 'GB', 'CA', 'NZ'];
		const southAmericanCountries = ['AR', 'BR', 'CL', 'CO', 'PE', 'PY', 'UY', 'VE'];

		const asianCountries = ['AE', 'ID', 'SA', 'SG', 'TR', 'VN'];

		const africanCountries = ['NG'];
		let upcomingList = [];
		let newCountriesList = [
			'AE',
			'AR',
			'BR',
			'CL',
			'CO',
			'ID',
			'MX',
			'NG',
			'PE',
			'PY',
			'SA',
			'SG',
			'TR',
			'UY',
			'VE',
			'VN',
			'AT',
			'BE',
			'BG',
			'CH',
			'CZ',
			'EE',
			'ES',
			'GR',
			'HR',
			'HU',
			'LT',
			'LV',
			'MT',
			'PL',
			'PT',
			'RO',
			'SI',
			'SK',
			'NO',
			'FI',
		];
		let europeList = europeanCountries.filter((item) => upcomingList.indexOf(item) < 0);

		let countryList = asianCountries.map((value) => ({
			value: value,
			status: 'asian',
			label: countryCodeLookup.byIso(value).country,
			newBadge: false,
		}));
		countryList = countryList.concat(
			europeList.map((value) => ({
				value: value,
				status: 'european',
				label: countryCodeLookup.byIso(value).country,
				newBadge: false,
			})),
		);
		countryList = countryList.concat(
			upcomingList.map((value) => ({
				value: value,
				status: 'upcoming',
				label: countryCodeLookup.byIso(value).country,
				newBadge: false,
			})),
		);
		countryList = countryList.concat(
			southAmericanCountries.map((value) => ({
				value: value,
				status: 'southAmerican',
				label: countryCodeLookup.byIso(value).country,
				newBadge: false,
			})),
		);
		countryList = countryList.concat(
			africanCountries.map((value) => ({
				value: value,
				status: 'african',
				label: countryCodeLookup.byIso(value).country,
				newBadge: false,
			})),
		);
		countryList = countryList.concat(
			top5Countries.map((value) => ({
				value: value,
				status: 'top5',
				label: countryCodeLookup.byIso(value).country,
				newBadge: false,
			})),
		);
		countryList.map((item) => {
			if (newCountriesList.indexOf(item.value) >= 0) {
				item.newBadge = true;
			}
		});
		return countriesList;
	}, []);
	return (
		<div>
			<FilterMenuItem
				icon={
					<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
						<path
							d="M5 4.16667H10.0049C10.5353 4.16667 11.044 4.37738 11.4191 4.75245L11.9142 5.24755C12.2893 5.62262 12.798 5.83333 13.3284 5.83333H14.6667C15.7712 5.83333 16.6667 6.72876 16.6667 7.83333V10.5C16.6667 11.6046 15.7712 12.5 14.6667 12.5H12.4951C11.9647 12.5 11.456 12.2893 11.0809 11.9142L10.5858 11.4191C10.2107 11.044 9.70201 10.8333 9.17157 10.8333H5M5 2.5V17.5"
							stroke="#242424"
							strokeWidth="1.5"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
					</svg>
				}
				filterName={isSet ? `Countries ( ${setting.countries.length} )` : 'Countries'}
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
							countries: undefined,
						},
					});
				}}
				preset={preset}
				filterName={'Countries'}
				setFilterValue={(nv) => {
					updatePreset({
						...preset,
						setting: {
							...setting,
							countries: [...nv],
						},
					});
				}}
				allCountries={allCountries}
			/>
		</div>
	);
};
