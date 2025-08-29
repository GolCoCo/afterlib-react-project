import { useDispatch } from 'react-redux';
import { StyledMenuItem } from 'app/shared-components/StyleMenuComponents';
import StyledNewBadge from 'app/shared-components/StyledNewBadge';
import { Box } from '@mui/material';
import StyledCheckBox from 'app/shared-components/StyledCheckbox';

const WebsiteMenuSubItem = ({website, disabled, technologySlugs, isAdvanced, advancedTechnologies, dispatchScope, setFilter, setAdvancedFilter, isNameFilter, updateList}) => {
	const dispatch = useDispatch();

	const handleClickItem = () => {
		if (isAdvanced || disabled) return;
		updateList(website.slug);
		// dispatch(setFilter(isNameFilter ? {
        //     name: 'technologySlugs',
        //     value: website.slug,
        // }: website.slug));
	};

	return (
		<StyledMenuItem
			className={`flex items-center justify-between h-32 mx-0 ${disabled ? 'opacity-80' : ''}`}
			disabled={isAdvanced && disabled}
			onClick={handleClickItem}
		>
			<Box className="flex items-center space-x-12" color="background.bg_color">
				<img className="w-24 h-24" src={`/assets/afterlib/images/tech-icons/${website.slug}.png`} alt={website.slug} />
				<span>{website.label}</span>
				{website.newBadge && <StyledNewBadge>New</StyledNewBadge>}
			</Box>
			{isAdvanced && (
				<Box className={`flex justify-between`}>
					<StyledCheckBox
						checked={advancedTechnologies.some((val) => val[0] === website.slug && val[1] === 'include')}
						onChange={() => {
							{
								if (!disabled) {
									dispatch(
										setAdvancedFilter({
											name: 'advancedTechnologies',
											subname: 'technologies',
											value: [website.slug, 'include'],
										}),
									);
									dispatchScope();
								}
							}
						}}
						className="px-0 min-w-40"
					/>

					<StyledCheckBox
						checked={advancedTechnologies.some((val) => val[0] === website.slug && val[1] === 'exclude')}
						onChange={() => {
							{
								if (!disabled) {
									dispatch(
										setAdvancedFilter({
											name: 'advancedTechnologies',
											subname: 'technologies',
											value: [website.slug, 'exclude'],
										}),
									);
									dispatchScope();
								}
							}
						}}
						className="px-0 min-w-40"
					/>
				</Box>
			)}
			{!isAdvanced && (
				<Box className={`flex justify-between`}>
					<StyledCheckBox checked={technologySlugs.some((val) => val === website.slug)} className="px-0" />
				</Box>
			)}
		</StyledMenuItem>
	);
};

export default WebsiteMenuSubItem;