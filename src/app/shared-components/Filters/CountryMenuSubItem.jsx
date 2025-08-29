import { useDispatch } from 'react-redux';
import { StyledMenuItem } from 'app/shared-components/StyleMenuComponents';
import { ComingSoonTooltip } from 'app/shared-components/StyledTooltip';
import StyledMuiBadge from 'app/shared-components/StyledMuiBadge';
import { Box } from '@mui/material';
import ReactCountryFlag from 'react-country-flag';
import StyledNewBadge from 'app/shared-components/StyledNewBadge';
import StyledCheckBox from 'app/shared-components/StyledCheckbox';

const CountryMenuSubItem = ({countryName, countryCode, isNewBadge, disabled, countries, isAdvanced, advancedCountries, isComingSoon = false, dispatchScope, setCountriesFilter, setAdvancedFilter, updateList}) => {
	const dispatch = useDispatch();
	return (
		<StyledMenuItem
			className={`flex items-center justify-between h-28 ${disabled ? 'disabled' : ''}`}
			onClick={() => !isAdvanced && !disabled && updateList(countryCode)}
		>
			<ComingSoonTooltip disabled={isComingSoon}>
				<Box className="flex w-full">
					<Box className="flex items-center flex-1 space-x-12 w-full">
						<StyledMuiBadge
							color="success"
							variant="dot"
							anchorOrigin={{
								vertical: 'top',
								horizontal: 'left',
							}}
							invisible={true}
						>
							<span>
								<ReactCountryFlag
									countryCode={countryCode}
									aria-label={countryCode.toUpperCase()}
									title={countryCode}
									svg
									style={{
										width: '16px',
										height: '16px',
										marginRight: '5px',
									}}
								/>
							</span>
						</StyledMuiBadge>
						<Box className="flex items-center w-full justify-between" color="background.bg_color">
							<span>{countryName}</span>
							{isNewBadge && <StyledNewBadge>New</StyledNewBadge>}
						</Box>
					</Box>
					{isAdvanced ? (
						<Box className={`flex justify-between`}>
							<StyledCheckBox
								checked={advancedCountries.some((val) => val[0] === countryCode && val[1] === 'include')}
								onChange={(event) => {
									if (!disabled) {
										dispatch(
											setAdvancedFilter({
												name: 'advancedCountries',
												subname: 'countries',
												value: [countryCode, 'include'],
											}),
										);
										dispatchScope();
									}
								}}
								className="px-0 min-w-40"
							/>

							<StyledCheckBox
								checked={advancedCountries.some((val) => val[0] === countryCode && val[1] === 'exclude')}
								className="px-0 min-w-40"
								onChange={() => {
									if (!disabled) {
										dispatch(
											setAdvancedFilter({
												name: 'advancedCountries',
												subname: 'countries',
												value: [countryCode, 'exclude'],
											}),
										);
										dispatchScope();
									}
								}}
							/>
						</Box>
					) : (
						<Box className={`flex justify-between`}>
							<StyledCheckBox checked={countries.some((val) => val === countryCode)} className="px-0" />
						</Box>
					)}
				</Box>
			</ComingSoonTooltip>
		</StyledMenuItem>
	);
};

export default CountryMenuSubItem;