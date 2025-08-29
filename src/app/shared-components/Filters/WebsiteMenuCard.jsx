import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import websiteList from 'app/shared-components/static/websiteList';
import { isV1User } from 'app/utils/index';
import btnStyle from 'app/shared-components/PrimaryButtonStyle';
import StyledBackIcon from 'app/shared-components/StyledBackIcon';
import StyledButton from 'app/shared-components/StyledPaddingAdvancedFilterButton';
import StyledBox from 'app/shared-components/StyledPaletteBox';
import StyledSearch from 'app/shared-components/StyledSearch';
import { ComingSoonTooltip } from 'app/shared-components/StyledTooltip';
import {useTheme} from '@mui/material/styles';
import {Box, Divider, Button, Typography, useMediaQuery} from '@mui/material';
import {
	GoBackIcon,
	TeamIcon,
	InfoIcon,
	CloseIcon,
} from 'app/shared-components/svgs';
import WebsiteMenuSubItem from 'app/shared-components/Filters/WebsiteMenuSubItem';

const WebsiteMenuItem = ({website, disabled, technologySlugs, isAdvanced, advancedTechnologies, dispatchScope, setFilter, setAdvancedFilter, isNameFilter}) => {
	return (
		<WebsiteMenuSubItem
			website={website}
			disabled={disabled}
			technologySlugs={technologySlugs}
			isAdvanced={isAdvanced}
			advancedTechnologies={advancedTechnologies}
			dispatchScope={dispatchScope}
			setFilter={setFilter}
            setAdvancedFilter={setAdvancedFilter}
			isNameFilter={isNameFilter}
		></WebsiteMenuSubItem>
	);
};

let tempSearch;
const WebsiteMenuCard = ({ is_advanced, is_shortcut, technologySlugs, advancedTechnologies, setAdvancedScopeFilter, setFilter, setAdvancedFilter, isNameFilter }) => {
	const dispatch = useDispatch();
	const [search, setSearch] = useState('');
	const [websiteFilteredList, setWebsiteFilteredList] = useState([...websiteList]);
	const [shopSystemWebsiteList, setShopSystemWebsiteList] = useState([...websiteList.filter(website => website.category === 'shopSystem')]);
	const [funnelsCoWebSiteList, setFunnelsCoWebSiteList] = useState([...websiteList.filter(website => website.category === 'funnels-co')]);
	const [PODWebSiteList, setPODWebSiteList] = useState([...websiteList.filter(website => website.category === 'POD')]);
	const [pixelsTrackingWebsiteList, setpixelsTrackingWebsiteList] = useState([...websiteList.filter(website => website.category === 'pixels-tracking')]);
	const [paymentMethodsWebsiteList, setPaymentMethodsWebsiteList] = useState([...websiteList.filter(website => website.category === 'paymentMethods')]);
	const [otherWebsiteList, setOtherWebsiteList] = useState([...websiteList.filter(website => website.category === 'other')]);
	const [isAdvanced, setIsAdvanced] = useState(is_advanced);
	const [isShowHint, setIsShowHint] = useState(true);
	const [isAnySel, setIsAnySel] = useState(advancedTechnologies?.filterScope === 'any_added');
	const [isAllSel, setIsAllSel] = useState(advancedTechnologies?.filterScope === 'all_added');
	const [isOnlySel, setIsOnlySel] = useState(advancedTechnologies?.filterScope === 'only_added');

	const dispatchScope = () => {
		let value = 'any_added';
		if (isAllSel) value = 'all_added';
		if (isOnlySel) value = 'only_added';
		dispatch(
			setAdvancedScopeFilter({
				name: 'advancedTechnologies',
				value: value,
			}),
		);
	};

	const theme = useTheme();

	useEffect(() => {
		if (tempSearch != search) {
			const filterdList = websiteList.filter((website) => {
				let searchFilter = website.label.replace(/\s/g, '').toLocaleUpperCase().includes(search.toLocaleUpperCase());
				if (!searchFilter) return false;

				return true;
			});
			setWebsiteFilteredList(filterdList);
			setShopSystemWebsiteList(filterdList.filter(item => item.category == 'shopSystem'));
			setPaymentMethodsWebsiteList(filterdList.filter(item => item.category == 'paymentMethods'));
			setFunnelsCoWebSiteList(filterdList.filter(item => item.category == 'funnels-co'));
			setPODWebSiteList(filterdList.filter(item => item.category == 'POD'));
			setpixelsTrackingWebsiteList(filterdList.filter(item => item.category == 'pixels-tracking'));
			setOtherWebsiteList(filterdList.filter(item => item.category == 'other'));
			tempSearch = search;
		}
	}, [search]);

	const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
	const style = is_shortcut
		? {}
		: {
				maxHeight: isMobile ? 'calc(50vh)' : 'calc(100vh - 150px)',
				overflowX: 'hidden',
				overflowY: 'auto',
		  };
	return isAdvanced ? (
		<Box style={{maxWidth: 336, ...style}}>
			<StyledBox className="flex p-4 cursor-pointer">
				<StyledButton
					className="flex items-center justify-start w-full sm:h-72 border-b-1"
					startIcon={
						<StyledBackIcon>
							<GoBackIcon />
						</StyledBackIcon>
					}
					endIcon={
						isV1User() ? (
							<ComingSoonTooltip disabled={isV1User()} text="Exclusive to the pro plan, but as a veteran user, it's available to you.">
								<StyledBackIcon>
									<InfoIcon />
								</StyledBackIcon>
							</ComingSoonTooltip>
						) : null
					}
					onClick={() => setIsAdvanced((prev) => !prev)}
				>
					<Typography className="font-medium text-14" color="text.primary_30">
						Back to simple filters
					</Typography>
				</StyledButton>
			</StyledBox>
			<Divider />
			<Box className="p-12">
				<Box className={`flex items-center justify-between`}>
					<Typography className="text-10" color="text.secondary">
						<span>Matching criteria of</span>
					</Typography>
				</Box>
				<Box className="flex items-center justify-between mt-4">
					<Box className="flex items-center justify-center ">
						<Button
							variant="contained"
							className="mr-4"
							sx={btnStyle(isAnySel, theme)}
							onClick={() => {
								setIsAllSel(false);
								setIsOnlySel(false);
								setIsAnySel(true);
								if (advancedTechnologies.technologies?.length > 0) {
									dispatch(
										setAdvancedScopeFilter({
											name: 'advancedTechnologies',
											value: 'any_added',
										}),
									);
								}
							}}
						>
							Any selection
						</Button>
						<Button
							variant="contained"
							className="mr-8"
							sx={btnStyle(isAllSel, theme)}
							onClick={() => {
								setIsAnySel(false);
								setIsOnlySel(false);
								setIsAllSel(true);
								if (advancedTechnologies.technologies?.length > 0) {
									dispatch(
										setAdvancedScopeFilter({
											name: 'advancedTechnologies',
											value: 'all_added',
										}),
									);
								}
							}}
						>
							All selection
						</Button>
						<Button
							variant="contained"
							className="mr-8"
							sx={btnStyle(isOnlySel, theme)}
							onClick={() => {
								setIsAnySel(false);
								setIsAllSel(false);
								setIsOnlySel(true);
								if (advancedTechnologies.technologies?.length > 0) {
									dispatch(
										setAdvancedScopeFilter({
											name: 'advancedTechnologies',
											value: 'only_added',
										}),
									);
								}
							}}
						>
							Only selection
						</Button>
					</Box>
				</Box>
			</Box>

			{isShowHint && (
				<Box
					className="flex items-start justify-between px-12 py-8 whitespace-normal"
					sx={{
						backgroundColor: theme.palette.primary.main,
						marginLeft: '-4px',
						marginRight: '-4px',
					}}
				>
					<Box className="flex items-start mr-8">
						<Box>
							<InfoIcon size="15" stroke={theme.palette.text.primary_30} />
						</Box>
						<Box className="pl-4">
							<Typography className="text-12" color="text.secondary">
								Choose Include to display selected values in results, or Exclude to hide them from results
							</Typography>
						</Box>
					</Box>
					<Box onClick={() => setIsShowHint(false)} className="cursor-pointer">
						<CloseIcon stroke={theme.palette.text.primary_30} />
					</Box>
				</Box>
			)}
			<Box className="p-4">
				<Box className="mx-8 my-6">
					<StyledSearch
						placeholder="Search Technology"
						disableUnderline
						className="w-full"
						value={search}
						onChange={(e) => setSearch(e.target.value)}
						onKeyDown={(e) => e.stopPropagation()}
					/>
				</Box>
				<Box className={`flex items-center justify-between h-20 px-8 pt-8 pb-4`}>
					<Box>
						<Typography className="text-10" color="text.secondary">
							<span>Advanced filters</span>
						</Typography>
					</Box>
					<Box className="flex justify-between">
						<Typography className="px-4 text-10" color="text.secondary">
							<span>Include</span>
						</Typography>
						<Typography className="px-4 text-10" color="text.secondary">
							<span>Exclude</span>
						</Typography>
					</Box>
				</Box>
				<Box>
					{
						shopSystemWebsiteList.length > 0 &&
						<>
							<Typography className='font-bold text-16 my-2'>Shop System:</Typography>
							{shopSystemWebsiteList.map((website, key) => (
								<WebsiteMenuItem
									website={website}
									key={key}
									technologySlugs={technologySlugs}
									isAdvanced={isAdvanced}
									advancedTechnologies={advancedTechnologies.technologies}
									disabled={false}
									dispatchScope={dispatchScope}
                                    setFilter={setFilter}
                                    setAdvancedFilter={setAdvancedFilter}
                                    isNameFilter={isNameFilter}
                                    />
							))}
							<Divider />
						</>
					}

					{
						funnelsCoWebSiteList.length > 0 &&
						<>
							<Typography className='font-bold text-16 my-2'>Funnels & Co:</Typography>
							{funnelsCoWebSiteList.map((website, key) => (
								<WebsiteMenuItem
									website={website}
									key={key}
									technologySlugs={technologySlugs}
									isAdvanced={isAdvanced}
									advancedTechnologies={advancedTechnologies.technologies}
									disabled={false}
									dispatchScope={dispatchScope}
                                    setFilter={setFilter}
                                    setAdvancedFilter={setAdvancedFilter}
                                    isNameFilter={isNameFilter}
								/>
							))}
							<Divider />
						</>
					}

					{
						PODWebSiteList.length > 0 &&
						<>
							<Typography className='font-bold text-16 my-2'>POD:</Typography>
							{PODWebSiteList.map((website, key) => (
								<WebsiteMenuItem
									website={website}
									key={key}
									technologySlugs={technologySlugs}
									isAdvanced={isAdvanced}
									advancedTechnologies={advancedTechnologies.technologies}
									disabled={false}
									dispatchScope={dispatchScope}
                                    setFilter={setFilter}
                                    setAdvancedFilter={setAdvancedFilter}
                                    isNameFilter={isNameFilter}
								/>
							))}
							<Divider />
						</>
					}

					{
						pixelsTrackingWebsiteList.length > 0 &&
						<>
							<Typography className='font-bold text-16 my-2'>Pixels & Tracking:</Typography>
							{pixelsTrackingWebsiteList.map((website, key) => (
								<WebsiteMenuItem
									website={website}
									key={key}
									technologySlugs={technologySlugs}
									isAdvanced={isAdvanced}
									advancedTechnologies={advancedTechnologies.technologies}
									disabled={false}
									dispatchScope={dispatchScope}
                                    setFilter={setFilter}
                                    setAdvancedFilter={setAdvancedFilter}
                                    isNameFilter={isNameFilter}
								/>
							))}
							<Divider />
						</>
					}

					{
						paymentMethodsWebsiteList.length > 0 &&
						<>
							<Typography className='font-bold text-16 my-2'>Payment Methods:</Typography>
							{paymentMethodsWebsiteList.map((website, key) => (
								<WebsiteMenuItem
									website={website}
									key={key}
									technologySlugs={technologySlugs}
									isAdvanced={isAdvanced}
									advancedTechnologies={advancedTechnologies.technologies}
									disabled={false}
									dispatchScope={dispatchScope}
                                    setFilter={setFilter}
                                    setAdvancedFilter={setAdvancedFilter}
                                    isNameFilter={isNameFilter}
								/>
							))}
							<Divider />
						</>
					}

					{
						otherWebsiteList.length > 0 &&
						<>
							<Typography className='font-bold text-16 my-2'>Other:</Typography>
							{otherWebsiteList.map((website, key) => (
								<WebsiteMenuItem
									website={website}
									key={key}
									technologySlugs={technologySlugs}
									isAdvanced={isAdvanced}
									advancedTechnologies={advancedTechnologies.technologies}
									disabled={false}
									dispatchScope={dispatchScope}
                                    setFilter={setFilter}
                                    setAdvancedFilter={setAdvancedFilter}
                                    isNameFilter={isNameFilter}
								/>
							))}
							<Divider />
						</>
					}
				</Box>
				{websiteFilteredList.length === 0 && (
					<Box className="flex items-center justify-center">
						<Typography className="py-10 font-medium text-center font-14">This technology doesn’t exist.</Typography>
					</Box>
				)}
			</Box>
		</Box>
	) : (
		<Box style={{...style}}>
			<StyledBox className="flex p-4 cursor-pointer">
				<StyledButton
					className="flex items-center justify-start w-full sm:h-72 border-b-1"
					startIcon={
						<StyledBackIcon>
							<TeamIcon />
						</StyledBackIcon>
					}
					onClick={() => setIsAdvanced((prev) => !prev)}
				>
					<Typography className="font-medium text-14" color="#50CD89">
						Go to Advanced filters
					</Typography>
				</StyledButton>
			</StyledBox>
			<Divider />
			<Box className="p-4">
				<Box className="mx-8 my-6">
					<StyledSearch
						placeholder="Search Technology"
						disableUnderline
						className="w-full"
						value={search}
						onChange={(e) => setSearch(e.target.value)}
						onKeyDown={(e) => e.stopPropagation()}
					/>
				</Box>
				{
					shopSystemWebsiteList.length > 0 &&
					<>
						<Typography className='font-bold text-16 my-2'>Shop System:</Typography>
						{shopSystemWebsiteList.map((website, key) => (
							<WebsiteMenuItem website={website} key={key} technologySlugs={technologySlugs} disabled={false} setFilter={setFilter} setAdvancedFilter={setAdvancedFilter} isNameFilter={isNameFilter} />
						))}
						<Divider />
					</>
				}

				{
					funnelsCoWebSiteList.length > 0 &&
					<>
						<Typography className='font-bold text-16 my-2'>Funnels & Co:</Typography>
						{funnelsCoWebSiteList.map((website, key) => (
							<WebsiteMenuItem website={website} key={key} technologySlugs={technologySlugs} disabled={false} setFilter={setFilter} setAdvancedFilter={setAdvancedFilter} isNameFilter={isNameFilter} />
						))}
						<Divider />
					</>
				}

				{
					PODWebSiteList.length > 0 &&
					<>
						<Typography className='font-bold text-16 my-2'>POD:</Typography>
						{PODWebSiteList.map((website, key) => (
							<WebsiteMenuItem website={website} key={key} technologySlugs={technologySlugs} disabled={false} setFilter={setFilter} setAdvancedFilter={setAdvancedFilter} isNameFilter={isNameFilter} />
						))}
						<Divider />
					</>
				}

				{
					pixelsTrackingWebsiteList.length > 0 &&
					<>
						<Typography className='font-bold text-16 my-2'>Pixels & Tracking:</Typography>
						{pixelsTrackingWebsiteList.map((website, key) => (
							<WebsiteMenuItem website={website} key={key} technologySlugs={technologySlugs} disabled={false} setFilter={setFilter} setAdvancedFilter={setAdvancedFilter} isNameFilter={isNameFilter} />
						))}
						<Divider />
					</>
				}

				{
					paymentMethodsWebsiteList.length > 0 &&
					<>
						<Typography className='font-bold text-16 my-2'>Payment Methods:</Typography>
						{paymentMethodsWebsiteList.map((website, key) => (
							<WebsiteMenuItem website={website} key={key} technologySlugs={technologySlugs} disabled={false} setFilter={setFilter} setAdvancedFilter={setAdvancedFilter} isNameFilter={isNameFilter} />
						))}
						<Divider />
					</>
				}

				{
					otherWebsiteList.length > 0 &&
					<>
						<Typography className='font-bold text-16 my-2'>Other:</Typography>
						{otherWebsiteList.map((website, key) => (
							<WebsiteMenuItem website={website} key={key} technologySlugs={technologySlugs} disabled={false} setFilter={setFilter} setAdvancedFilter={setAdvancedFilter} isNameFilter={isNameFilter} />
						))}
						<Divider />
					</>
				}
				
				{websiteFilteredList.length === 0 && (
					<Box className="flex items-center justify-center">
						<Typography className="py-10 font-medium text-center font-14">This technology doesn’t exist.</Typography>
					</Box>
				)}
			</Box>
		</Box>
	);
};

export default WebsiteMenuCard;