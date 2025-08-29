import {memo} from 'react';
import Box from '@mui/material/Box';
import AfterlibLogo from 'app/shared-components/AfterlibLogo';

function FuseSplashScreen() {
	return (
		<div id="fuse-splash-screen">
			<div className="logo">
				<img width="128" src="assets/afterlib/images/logo/logo-splash.svg" alt="logo"></img>
			</div>
			<Box
				id="spinner"
				sx={{
					'& > div': {
						backgroundColor: 'palette.secondary.main',
					},
				}}
			>
				<div className="bounce1" />
				<div className="bounce2" />
				<div className="bounce3" />
			</Box>
		</div>
	);
}

export default memo(FuseSplashScreen);
