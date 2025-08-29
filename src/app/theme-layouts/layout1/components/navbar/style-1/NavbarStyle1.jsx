import Hidden from '@mui/material/Hidden';
import {styled, Box} from '@mui/material';
import SwipeableDrawer from '@mui/material/SwipeableDrawer';
import {useDispatch, useSelector} from 'react-redux';
import {navbarCloseMobile, selectFuseNavbar, menuClose, menuOpen} from 'app/store/fuse/navbarSlice';
import {selectFuseCurrentLayoutConfig} from 'app/store/fuse/settingsSlice';
import NavbarStyle1Content from './NavbarStyle1Content';
import React, {useEffect, useRef, useState} from 'react';
import {changeIsShowNavigation} from 'app/main/Mylibrary/store/collectionSlice';
import {collectionState} from 'app/main/Mylibrary/store/collectionSlice';
import FusePageSimple from '@fuse/core/FusePageSimple';

const navbarWidth = 12;
const navbarWidthCollapse = 0;

const StyledNavBar = styled('div')(({theme, open, position}) => ({
	width: navbarWidthCollapse,
	transition: theme.transitions.create('width', {
		easing: theme.transitions.easing.easeOut,
		duration: theme.transitions.duration.leavingScreen,
	}),
	'& .logo-icon': {
		width: 24,
	},
	'&.hover': {
		boxShadow: '4px 0px 24px 0px #0A133552',
		width: navbarWidth,
		transition: theme.transitions.create('width', {
			easing: theme.transitions.easing.easeOut,
			duration: theme.transitions.duration.enteringScreen,
		}),
		'& .logo-icon': {
			width: 'auto',
		},
	},
}));

const StyledNavBarMobile = styled(SwipeableDrawer)(({theme}) => ({
	'& .MuiDrawer-paper': {
		minWidth: navbarWidth,
		width: navbarWidth,
		maxWidth: navbarWidth,
	},
}));

function NavbarStyle1(props) {
	const dispatch = useDispatch();
	const config = useSelector(selectFuseCurrentLayoutConfig);
	const navbar = useSelector(selectFuseNavbar);

	const [closePopover, setClosePopover] = useState(0);
	const sideBarRef = useRef();
	const [firstLoad, setFirstLoad] = useState(true);

	const {isShowNavigation} = useSelector(collectionState);

	useEffect(() => {
		if (firstLoad) dispatch(menuClose());
		setFirstLoad(false);
	}, []);

	const onMouseEnter = () => {
		dispatch(menuOpen());
	};

	const onMouseLeave = (event) => {
		setClosePopover(closePopover + 1);
		dispatch(menuClose());
	};

	const onClosePopover = (evt) => {
		let sideBar = sideBarRef?.current;
		const x = evt.clientX,
			y = evt.clientY;

		if (sideBar) {
			const rect = sideBar.getBoundingClientRect();

			const mx1 = rect.x;
			const mx2 = rect.x + rect.width;
			const my1 = rect.y;
			const my2 = rect.y + rect.height;

			if (sideBar && x >= mx1 && x <= mx2 && y >= my1 && y <= my2) {
			} else {
				dispatch(menuClose());
			}
		} else {
			dispatch(menuClose());
		}
	};

	const showNavigation = () => {
		dispatch(changeIsShowNavigation(true));
		onMouseLeave();
	};

	return (
		<>
			{/* <div className="relative">
				<div
					className={`absolute top-0 left-0 min-w-[25.6rem] z-20 h-screen transform transition-transform duration-500 ease-in-out ${
						isShowNavigation ? 'translate-x-0' : '-translate-x-full'
					}`}
				>
					<NavbarStyle1Content closePopover={closePopover} onClosePopover={onClosePopover} />
				</div>
			</div> */}
			
			<NavbarStyle1Content closePopover={closePopover} onClosePopover={onClosePopover} />
			{!isShowNavigation && (
				<Hidden lgDown>
					<StyledNavBar
						ref={sideBarRef}
						className={`flex-col flex-auto overflow-hidden h-screen shrink-0 top-40 z-999 border-r fixed ${navbar.isMenuOpen ? 'hover' : ''}`}
						open={navbar.open}
						position={config.navbar.position}
						onMouseEnter={onMouseEnter}
						onMouseLeave={onMouseLeave}
					>
						<Box className="bg-[#CF0C0C] w-[1.2rem] h-full" onClick={showNavigation}></Box>
					</StyledNavBar>
				</Hidden>
			)}
			{/* <Hidden lgUp>
				<StyledNavBarMobile
					classes={{
						paper: 'flex-col flex-auto h-full',
					}}
					anchor={config.navbar.position}
					variant="temporary"
					open={navbar.mobileOpen}
					onClose={() => dispatch(navbarCloseMobile())}
					onOpen={() => {}}
					disableSwipeToOpen
					ModalProps={{
						keepMounted: true, // Better open performance on mobile.
					}}
				>
					<NavbarStyle1Content closePopover={closePopover} onClosePopover={onClosePopover} />
				</StyledNavBarMobile>
			</Hidden> */}
		</>
	);
}

export default NavbarStyle1;
