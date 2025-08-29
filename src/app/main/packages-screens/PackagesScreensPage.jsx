import _ from '@lodash';
import Box from '@mui/material/Box';
import packageData from './components/Packages/packageData';
import {useState} from 'react';
import {Grid} from '@mui/material';
import PackageCard from './components/Packages/PackageCard';

function PackagesScreensPage(props) {
	const [packageInterval, setPackageInterval] = useState(0);
	const [packageNo, setPackageNo] = useState(1);

	return (
		<Box className={'h-screen'}>
			<Box
				className="relative md:flex flex-auto items-center justify-center h-screen md:h-screen p-16 lg:px-112 overflow-hidden"
				// sx={{ backgroundColor: "cta.dark" }}
			>
				<svg
					className="absolute inset-0 pointer-events-none"
					viewBox="0 0 960 540"
					width="100%"
					height="100%"
					preserveAspectRatio="xMidYMax slice"
					xmlns="http://www.w3.org/2000/svg"
				>
					<Box component="g" sx={{color: 'primary.light'}} className="opacity-20" fill="none" stroke="currentColor" strokeWidth="100">
						<circle r="234" cx="196" cy="23" />
						<circle r="234" cx="790" cy="491" />
					</Box>
				</svg>
				<Box className="w-full md:w-full">
					<Grid container spacing={{md: 1, sm: 6}} justifyContent="center">
						{packageData[packageInterval].packages.map((pkg, key) => (
							<Grid item sm={12} md={3} key={key} className="!w-full">
								<PackageCard active={(pkg.id === packageNo).toString()} packagePrice={pkg} setPackageNo={setPackageNo} />
							</Grid>
						))}
					</Grid>
				</Box>
			</Box>
		</Box>
	);
}

export default PackagesScreensPage;
