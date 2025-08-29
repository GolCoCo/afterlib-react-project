import FuseNavigation from '@fuse/core/FuseNavigation';
import clsx from 'clsx';
import {memo, useState, useEffect, useMemo} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {selectNavigation} from 'app/store/fuse/navigationSlice';
import useThemeMediaQuery from '@fuse/hooks/useThemeMediaQuery';
import {navbarCloseMobile} from 'app/store/fuse/navbarSlice';
import {selectIsAdmin, selectUserEmail} from 'app/store/userSlice';
import {
	setTempTab,
	setTempTabType,
	setTempTabId,
	setActiveMenu,
	setIsIncrement,
	setIsExistingSingleTabArray,
	userTabState,
	setIsTabLeave,
} from 'app/theme-layouts/store/internalTabSlice';
import {useAddUserTabMutation} from '../layout1/api';
import {saveActiveItem} from 'app/utils/index';
import {changeIsShowMylibrary} from 'app/main/Mylibrary/store/collectionSlice';

function Navigation(props) {
	const navigation = useSelector(selectNavigation);
	const isAdmin = useSelector(selectIsAdmin);
	const email = useSelector(selectUserEmail);
	const isMobile = useThemeMediaQuery((theme) => theme.breakpoints.down('lg'));
	let filteredNavigation = [];
	if (!isAdmin) {
		filteredNavigation = navigation.filter((nav) => nav.accessors?.join('') !== 'admin');
	} else {
		filteredNavigation = navigation;
	}
	const dispatch = useDispatch();

	const [tempItem, setTempItem] = useState([]);
	const {isExistingSingleTabArray} = useSelector(userTabState);
	const [addUserTab, {data: addTabData, isSuccess: addTabIsSuccsess, isError: addTabIsError}] = useAddUserTabMutation();

	useEffect(() => {
		if (tempItem.url && tempItem.url.startsWith('admin-panel')) {
			const isExist =
				isExistingSingleTabArray.length !== 0 ? isExistingSingleTabArray?.some((obj) => obj.hasOwnProperty(tempItem.url)) : false;
			const newTab = {
				tabType: tempItem.url,
				lastFilter: {},
			};
			if (!isExist) {
				addUserTab(newTab);
				dispatch(setTempTab(newTab));
				const updateIsExistingSingleTabArray = [...isExistingSingleTabArray, {[tempItem.url]: true}];
				dispatch(setIsExistingSingleTabArray(updateIsExistingSingleTabArray));
			} else {
				dispatch(setActiveMenu(tempItem.url));
			}
			saveActiveItem({tabData: newTab, etcData: {}});
		} else if (tempItem.url !== undefined) {
			dispatch(changeIsShowMylibrary(true));
			dispatch(setIsTabLeave(true));
		}
	}, [tempItem]);

	useEffect(() => {
		if (addTabIsSuccsess) {
			dispatch(setTempTabType(addTabData.data.result.tabType));
			dispatch(setTempTabId(addTabData.data.result.id));
			dispatch(setIsIncrement(true));
		}
	}, [addTabIsSuccsess]);

	return useMemo(() => {
		function handleItemClick(item) {
			setTempItem(item);

			if (isMobile) {
				dispatch(navbarCloseMobile());
			}
		}

		return (
			<FuseNavigation
				className={clsx('navigation', props.className)}
				navigation={filteredNavigation}
				layout={props.layout}
				dense={props.dense}
				active={props.active}
				onItemClick={handleItemClick}
			/>
		);
	}, [dispatch, isMobile, navigation, props.active, props.className, props.dense, props.layout]);
}

Navigation.defaultProps = {
	layout: 'vertical',
};

export default memo(Navigation);
