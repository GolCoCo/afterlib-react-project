import React, {useState} from 'react';
import {Box, Button} from '@mui/material';
import {LanguageIcon} from 'app/shared-components/svgs';
import {LanguagesMenu} from '../AllFilters/Language';
import {ThemeColor} from '../util';

const LanguagesSC = React.memo(() => {
	const [anchorEl, setAnchorEl] = useState(null);
	const open = Boolean(anchorEl);
	const handleClick = (event) => {
		setAnchorEl(event.currentTarget);
	};
	const handleClose = () => {
		setAnchorEl(null);
	};
	return (
		<Box>
			<Box
				className="flex items-center justify-between px-10 font-medium border cursor-pointer text-12 py-7"
				id="lang-list-menu-sc"
				aria-controls={open ? 'lang-menu-sc' : undefined}
				aria-haspopup="true"
				aria-expanded={open ? 'true' : undefined}
				itemstate={open ? 'active' : undefined}
				onClick={handleClick}
				style={{borderRadius: 4, marginRight: 6}}
			>
				<LanguageIcon className="mr-8" stroke={ThemeColor('primary')} />
				Languages
			</Box>
			<LanguagesMenu
				open={open}
				anchorEl={anchorEl}
				handleClose={handleClose}
				className="!max-h-512"
				anchorOrigin={{
					horizontal: 16,
					vertical: 30,
				}}
				is_shortcut={true}
			/>
		</Box>
	);
});

export default LanguagesSC;
