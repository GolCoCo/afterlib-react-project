import { useDispatch } from 'react-redux';
import { StyledMenuItem } from 'app/shared-components/StyleMenuComponents';
import { Box } from '@mui/material';
import StyledNewBadge from 'app/shared-components/StyledNewBadge';
import StyledCheckBox from 'app/shared-components/StyledCheckbox';

const LanguageMenuSubItem = ({language, disabled, languages, isAdvanced, advancedLanguages, dispatchScope, setFilter, setAdvancedFilter, isNameFilter, filterName = ""}) => {
	const dispatch = useDispatch();
	return (
		<StyledMenuItem
			className={`flex items-center justify-between h-32 ${disabled ? 'opacity-80' : ''}`}
			disabled={disabled}
			onClick={() => !isAdvanced && !disabled && dispatch(setFilter(isNameFilter ? { name: filterName, value: language.value } : language.value))}
		>
			<Box className="flex items-center justify-between w-full space-x-12">
				<span>{language.label}</span>
				{language.newBadge && <StyledNewBadge>New</StyledNewBadge>}
			</Box>
			{isAdvanced ? (
				<Box className={`flex justify-between`}>
					<StyledCheckBox
						checked={advancedLanguages.some((val) => val[0] === language.value && val[1] === 'include')}
						onChange={() => {
							if (!disabled) {
								dispatch(
									setAdvancedFilter({
										name: 'advancedLanguages',
										subname: 'languages',
										value: [language.value, 'include'],
									}),
								);
                                dispatchScope();
							}
						}}
						className="px-9 min-w-40"
					/>

					<StyledCheckBox
						checked={advancedLanguages.some((val) => val[0] === language.value && val[1] === 'exclude')}
						onChange={() => {
							if (!disabled) {
								dispatch(
									setAdvancedFilter({
										name: 'advancedLanguages',
										subname: 'languages',
										value: [language.value, 'exclude'],
									}),
								);
                                dispatchScope();
							}
						}}
						className="px-9 min-w-40"
					/>
				</Box>
			) : (
				<Box className={`flex justify-between`}>
					<StyledCheckBox checked={languages.some((val) => val === language.value)} className="px-0" />
				</Box>
			)}
		</StyledMenuItem>
	);
};

export default LanguageMenuSubItem;