import {useEffect, useRef, useState} from 'react';
import Box from '@mui/material/Box';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import {styled} from '@mui/material';

export const StyledMenu = styled(Menu)(({theme}) => ({
	left: '-18px',
	'& .MuiPaper-root': {
		boxShadow: '0px 0px 1px rgba(0, 0, 0, 0.5), 0px 4px 5px rgba(10, 19, 53, 0.08)',
		borderRadius: '8px',
		minWidth: '282px',
		marginTop: '4px',
		left: '482px',
	},
	'& .MuiList-root': {
		paddingTop: 0,
		paddingBottom: 0,
	},
}));

export const StyledFilterMenu = styled(({minWidth, overFlow, ...otherProps}) => <Menu {...otherProps} />)(
	({theme, minWidth, overFlow}) => ({
		left: '-18px',
		'& .MuiPaper-root': {
			boxShadow: '0px 0px 1px rgba(0, 0, 0, 0.5), 0px 4px 5px rgba(10, 19, 53, 0.08)',
			borderRadius: '8px',
			minWidth: minWidth,
			padding: '4px',
			marginTop: '4px',
			left: '482px',
			overflow: overFlow,
		},
		'& .MuiList-root': {
			padding: '4px',
		},
	}),
);

export const StyledMenuItem = styled(MenuItem)(({theme, itemstate}) => ({
	fontSize: 14,
	fontWeight: 500,
	color: theme.palette.background.bg_color,
	lineHeight: '20px',
	minHeight: 32,
	padding: '6px 4px',
	borderRadius: '4px',
	'&:hover': {
		background: "#F2F2F2",
	},
	'&.disabled': {
		opacity: 0.38,
		cursor: 'default',
		'&:hover': {
			background: 'none',
		},
	},
	...(itemstate === 'active' && {
		background: theme.palette.text.primary_5,
	}),
}));

export const HoverMenu = ({
	open,
	handleClose,
	anchorEl,
	parentMenuItemRef,
	MenuCard,
	type = 'right',
	handleTooltipClose,
	handleTooltipOpen,
	tooltipRef,
	bodyClassName = '',
	...props
}) => {
	const [isParent, setIsParent] = useState(true);
	const [isMenu, setIsMenu] = useState(false);
	const epsX = 20,
		epsY = 5;

	const handleMouseMove = (event) => {
		let MenuNode = parentMenuItemRef?.current;
		while (MenuNode && MenuNode.tagName !== 'UL') {
			MenuNode = MenuNode.parentNode;
		}
		const MenuRect = MenuNode?.getBoundingClientRect();
		const x = event.clientX,
			y = event.clientY;

		if (MenuNode) {
			const mx1 = MenuRect.x - epsX;
			const mx2 = MenuRect.x + MenuRect.width + epsX;
			const my1 = MenuRect.y - epsY;
			const my2 = MenuRect.y + MenuRect.height + epsY;
			if (parentMenuItemRef && x >= mx1 && x <= mx2 && y >= my1 && y <= my2) {
				const rect = parentMenuItemRef.current.getBoundingClientRect();
				const minX = rect.x - epsX;
				const maxX = type == 'right' ? rect.x + rect.width + rect.width / 2 + epsX : rect.x + rect.width + epsX;
				const minY = rect.y - epsY;
				const maxY = type == 'bottom' ? rect.y + rect.height * 2 + epsY : rect.y + rect.height + epsY;
				if (!(x >= minX && x <= maxX && y >= minY && y <= maxY)) {
					setIsParent(false);
					effectHandleClose(false, isMenu);
				} else {
					setIsParent(true);
				}
			}
		}

		if (tooltipRef) {
			const rect = tooltipRef.current.getBoundingClientRect();
			const minX = rect.x - epsX;
			const maxX = rect.x + rect.width + epsX;
			const minY = rect.y - epsY;
			const maxY = rect.y + rect.height + epsY;
			if (!(x >= minX && x <= maxX && y >= minY && y <= maxY)) {
				handleTooltipClose();
			} else {
				handleTooltipOpen();
			}
		}
	};

	useEffect(() => {
		if (open) {
		}
	}, [open]);

	const effectHandleClose = (p, m) => {
		if (!(p || m)) {
			handleClose();
		}
	};
	return (
		<StyledFilterMenu
			id="format-menu"
			anchorEl={anchorEl}
			open={open}
			onClose={handleClose}
			minWidth="298px"
			anchorOrigin={{
				horizontal: type == 'right' ? 'right' : 'bottom',
				vertical: type == 'right' ? 'center' : 'bottom',
			}}
			MenuListProps={{
				'aria-labelledby': 'd-format-button',
			}}
			onMouseMove={handleMouseMove}
			{...props}
		>
			<Box
				onMouseLeave={() => {
					setIsMenu(false);
					effectHandleClose(isParent, false);
				}}
				onMouseEnter={() => {
					setIsMenu(true);
				}}
				className={bodyClassName}
			>
				{MenuCard()}
			</Box>
		</StyledFilterMenu>
	);
};

export const StyledScrollBox = styled(Box)(({theme}) => ({
	zIndex: 1000,
	position: 'absolute',
	transformOrigin: 'center',
	maxWidth: '600px !important',
	'& > div': {
		backgroundColor: theme.palette.background.paper,
		borderRadius: '8px',
	},
	'&::-webkit-scrollbar-thumb': {
		boxShadow: `inset 0 0 0 20px ${theme.palette.mode === 'light' ? 'rgba(0, 0, 0, 0.24)' : 'rgba(255, 255, 255, 0.24)'}`,
	},
	'&::-webkit-scrollbar-thumb:active': {
		boxShadow: `inset 0 0 0 20px ${theme.palette.mode === 'light' ? 'rgba(0, 0, 0, 0.37)' : 'rgba(255, 255, 255, 0.37)'}`,
	},
}));
