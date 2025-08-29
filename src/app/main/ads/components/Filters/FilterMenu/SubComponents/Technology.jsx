import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { Box, Typography, Popover, styled, Divider, useMediaQuery, useTheme, InputAdornment } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import {
    TechnologyIcon,
    ResetIcon,
    ConfirmIcon,
} from 'app/shared-components/svgs';
import {selectAdsFilters, setNewTechnologiesFilter, setAdvancedFilter, setAdvancedScopeFilter} from '../../../../store/filterSlice';
import FilterSubMenuItem from 'app/shared-components/Filters/FilterSubMenuItem';
import websiteList from 'app/shared-components/static/websiteList';
import StyledSearch from 'app/shared-components/StyledSearch';
import WebsiteMenuSubItem from 'app/shared-components/Filters/WebsiteMenuSubItem';

let tempSearch;

const WebsiteMenuItem = ({website, disabled, technologySlugs, isAdvanced, advancedTechnologies, dispatchScope, setFilter, setAdvancedFilter, isNameFilter, updateList}) => {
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
            updateList={updateList}
		></WebsiteMenuSubItem>
	);
};

export default function Technology({ is_advanced = false }) {
    const dispatch = useDispatch();
    const theme = useTheme();
    const [anchorEl, setAnchorEl] = useState(null);
    const open = Boolean(anchorEl);
    const [menuText, setMenuText] = useState("Technology");
    const isNameFilter = false;

    const {technology_slugs, advancedTechnologies} = useSelector(selectAdsFilters);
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

    const [states, setStates] = useState(technology_slugs);

    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
	const style = {
        maxHeight: isMobile ? 'calc(50vh)' : 'calc(100vh - 150px)',
        overflowX: 'hidden',
        overflowY: 'auto',
    };
          
    const handlePopoverOpen = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handlePopoverClose = () => {
        setAnchorEl(null);
    };

    const handleReset = () => {
        dispatch(setNewTechnologiesFilter([]));
        handlePopoverClose();
    };

    const handleConfirm = () => {
        dispatch(setNewTechnologiesFilter(states));
        handlePopoverClose();
    };

    const updateList = (item) => {
        let temp = [...states];
        const index = temp.indexOf(item);
        if (index === -1) {
            temp.push(item);
        } else {
            temp.splice(index, 1);
        }
        setStates(temp);
    };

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

    useEffect(() => {
        if(technology_slugs.length > 0) {
            setMenuText(`Technology (${technology_slugs.length})`);
        } else {
            setMenuText(`Technology`);
        }
    }, [technology_slugs]);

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

	return (
        <>
            <Box
                aria-owns={open ? 'mouse-over-popover' : undefined}
                aria-haspopup="true"
                onMouseEnter={handlePopoverOpen}
                onMouseLeave={handlePopoverClose}
            >
                <FilterSubMenuItem IconComponent={TechnologyIcon} text={menuText} isPopover={open} />
            </Box>
            <Popover
                id="mouse-over-popover"
                open={open}
                anchorEl={anchorEl}
                anchorOrigin={{
                    vertical: 'top',
                    horizontal: 'right',
                }}
                className='cursor-pointer'
                onClose={handlePopoverClose}
                sx={{
                    '& .MuiPaper-elevation': {
                        position: "relative !important",
                        maxWidth: "unset",
                        marginLeft: "15px"
                    }
                }}
            >
                <Box className="p-4">
                    <Box style={{...style}}>
                        <Box className="p-4">
                            <Box className="mx-8 my-6">
                                <StyledSearch
                                    placeholder="Search technology"
                                    disableUnderline
                                    className="w-full"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    onKeyDown={(e) => e.stopPropagation()}
                                    startAdornment={
                                        <InputAdornment position="start">
                                            <SearchIcon sx={{
                                                stroke: '#999999',
                                                width: "16px !important"
                                            }} />
                                        </InputAdornment>
                                    }
                                />
                            </Box>
                            {
                                shopSystemWebsiteList.length > 0 &&
                                <>
                                    <Typography className='font-400 text-10 my-2' color="#3D3D3D">Shop System</Typography>
                                    {shopSystemWebsiteList.map((website, key) => (
                                        <WebsiteMenuItem website={website} key={key} technologySlugs={states} disabled={false} setFilter={setNewTechnologiesFilter} setAdvancedFilter={setAdvancedFilter} isNameFilter={isNameFilter} updateList={updateList} />
                                    ))}
                                    <Divider />
                                </>
                            }

                            {
                                funnelsCoWebSiteList.length > 0 &&
                                <>
                                    <Typography className='font-400 text-10 my-2' color="#3D3D3D">Funnels & Co</Typography>
                                    {funnelsCoWebSiteList.map((website, key) => (
                                        <WebsiteMenuItem website={website} key={key} technologySlugs={states} disabled={false} setFilter={setNewTechnologiesFilter} setAdvancedFilter={setAdvancedFilter} isNameFilter={isNameFilter} updateList={updateList} />
                                    ))}
                                    <Divider />
                                </>
                            }

                            {
                                PODWebSiteList.length > 0 &&
                                <>
                                    <Typography className='font-400 text-10 my-2' color="#3D3D3D">POD</Typography>
                                    {PODWebSiteList.map((website, key) => (
                                        <WebsiteMenuItem website={website} key={key} technologySlugs={states} disabled={false} setFilter={setNewTechnologiesFilter} setAdvancedFilter={setAdvancedFilter} isNameFilter={isNameFilter} updateList={updateList} />
                                    ))}
                                    <Divider />
                                </>
                            }

                            {
                                pixelsTrackingWebsiteList.length > 0 &&
                                <>
                                    <Typography className='font-400 text-10 my-2' color="#3D3D3D">Pixels & Tracking</Typography>
                                    {pixelsTrackingWebsiteList.map((website, key) => (
                                        <WebsiteMenuItem website={website} key={key} technologySlugs={states} disabled={false} setFilter={setNewTechnologiesFilter} setAdvancedFilter={setAdvancedFilter} isNameFilter={isNameFilter} updateList={updateList} />
                                    ))}
                                    <Divider />
                                </>
                            }

                            {
                                paymentMethodsWebsiteList.length > 0 &&
                                <>
                                    <Typography className='font-400 text-10 my-2' color="#3D3D3D">Payment Methods</Typography>
                                    {paymentMethodsWebsiteList.map((website, key) => (
                                        <WebsiteMenuItem website={website} key={key} technologySlugs={states} disabled={false} setFilter={setNewTechnologiesFilter} setAdvancedFilter={setAdvancedFilter} isNameFilter={isNameFilter} updateList={updateList} />
                                    ))}
                                    <Divider />
                                </>
                            }

                            {
                                otherWebsiteList.length > 0 &&
                                <>
                                    <Typography className='font-400 text-10 my-2' color="#3D3D3D">Other</Typography>
                                    {otherWebsiteList.map((website, key) => (
                                        <WebsiteMenuItem website={website} key={key} technologySlugs={states} disabled={false} setFilter={setNewTechnologiesFilter} setAdvancedFilter={setAdvancedFilter} isNameFilter={isNameFilter} updateList={updateList} />
                                    ))}
                                </>
                            }
                            
                            {websiteFilteredList.length === 0 && (
                                <Box className="flex items-center justify-center">
                                    <Typography className="py-10 font-medium text-center font-14">This technology doesn’t exist.</Typography>
                                </Box>
                            )}
                        </Box>
                    </Box>
                </Box>
                <Divider />
                <Box className="flex items-center justify-between p-6" sx={{ background: "#F5F5F5" }}>
                    <Box 
                        className="flex items-center space-x-4 p-4" 
                        sx={{
                            '&:hover': {
                                background: "white",
                                borderRadius: "4px",
                                border: "1px solid #BFBFBF"
                            }
                        }}
                        onClick={handleReset}
                    >
                        <ResetIcon stroke='#242424' width='10' height='12' />
                        <Typography className='text-10 font-medium' color="#3D3D3D">
                            Reset
                        </Typography>
                    </Box>
                    <Box 
                        className="flex items-center space-x-4 p-4" 
                        sx={{
                            '&:hover': {
                                background: "white",
                                borderRadius: "4px",
                                border: "1px solid #BFBFBF"
                            }
                        }}
                        onClick={handleConfirm}
                    >
                        <ConfirmIcon stroke='#242424' width='9' height='10' />
                        <Typography className='text-10 font-medium' color="#3D3D3D">
                            ConfirmIcon
                        </Typography>
                    </Box>
                </Box>
            </Popover>
        </>
	);
}