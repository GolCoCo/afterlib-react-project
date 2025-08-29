import Drawer from '@mui/material/Drawer';
import Hidden from '@mui/material/Hidden';
import SwipeableDrawer from '@mui/material/SwipeableDrawer';
import clsx from 'clsx';
import {forwardRef, useCallback, useEffect, useImperativeHandle, useState} from 'react';
import FusePageSimpleSidebarContent from './FusePageSimpleSidebarContent';

const FusePageSimpleSidebar = forwardRef((props, ref) => {
	const {open, position, onClose, variant, rootRef, sidebarWidth} = props;

	const [isOpen, setIsOpen] = useState(open);

	useImperativeHandle(ref, () => ({
		toggleSidebar: handleToggleDrawer,
	}));

	const handleToggleDrawer = useCallback((val) => {
		setIsOpen(val);
	}, []);

	useEffect(() => {
		handleToggleDrawer(open);
	}, [handleToggleDrawer, open]);

	return (
		<>
			<Hidden lgUp={variant === 'permanent'}>
				<SwipeableDrawer
					variant="temporary"
					anchor={position}
					open={isOpen}
					onOpen={(ev) => {}}
					onClose={() => props?.onClose()}
					disableSwipeToOpen
					classes={{
						root: clsx('FusePageSimple-sidebarWrapper', variant),
						paper: clsx('FusePageSimple-sidebar', variant, position === 'left' ? 'FusePageSimple-leftSidebar' : 'FusePageSimple-rightSidebar'),
					}}
					sx={{
						'& .MuiPaper-root': {
							width: sidebarWidth,
							maxWidth: '100%',
							height: '-webkit-fill-available',
							borderRadius: 4,
							top: 40,
							margin: 1,
						},
					}}
					ModalProps={{
						keepMounted: true, // Better open performance on mobile.
					}}
					// container={rootRef.current}
					BackdropProps={{
						classes: {
							root: 'FusePageSimple-backdrop',
						},
					}}
					style={{position: 'absolute'}}
				>
					<FusePageSimpleSidebarContent {...props} />
				</SwipeableDrawer>
			</Hidden>

			{variant === 'permanent' && (
				<Hidden lgDown>
					<Drawer
						variant="permanent"
						anchor={position}
						className={clsx(
							'FusePageSimple-sidebarWrapper !border-none',
							variant,
							isOpen ? 'opened' : 'closed',
							position === 'left' ? 'FusePageSimple-leftSidebar' : 'FusePageSimple-rightSidebar',
						)}
						sx={{
							'& .MuiPaper-root': {
								maxHeight: '-webkit-fill-available',
								borderRadius: 4,
								margin: 1,
								border: position === 'right' && '1px solid #D0D0D0',
							},
						}}
						open={isOpen}
						onClose={props?.onClose}
						classes={{
							paper: clsx(`FusePageSimple-sidebar border-0 ${position === 'left' && '!bg-[#f5f5fa]'}`, variant),
						}}
					>
						<FusePageSimpleSidebarContent {...props} />
					</Drawer>
				</Hidden>
			)}
		</>
	);
});

FusePageSimpleSidebar.defaultProps = {
	open: true,
};

export default FusePageSimpleSidebar;
