import React, {useEffect, useState} from 'react';
import {useNavigate, useParams} from 'react-router-dom';
import axios from 'axios';
import {useSnackbar} from 'notistack';
import {Box, List, ListItemButton, ListItemText, Paper, Typography, styled} from '@mui/material';

import AfterlibLogo from 'app/shared-components/AfterlibLogo';
import JwtService from '../../auth/services/jwtService';

const sources = {
	SOCIAL_MEDIA: 'Social media',
	WEBSITE: 'Technologies',
	EMAIL_CAMPAIGN: 'Email campaign',
	OTHER: 'Other',
};

const StyledListItemButton = styled(ListItemButton)(({theme}) => ({
	'&:hover': {
		backgroundColor: theme.palette.divider,
	},
	'&.Mui-selected': {
		backgroundColor: theme.palette.divider,
	},
	'&.Mui-selected:hover': {
		backgroundColor: theme.palette.divider,
	},
}));

export default function RefLinkPage() {
	const navigate = useNavigate();
	const {name} = useParams();
	const {enqueueSnackbar} = useSnackbar();

	const [country, setCountry] = useState('');

	const getGeoInfo = () => {
		axios
			.get('https://ipapi.co/json/')
			.then((response) => {
				let data = response.data;
				setCountry(data.country);
			})
			.catch((error) => {
				console.log(error);
			});
	};

	const handleClick = (key) => () => {
		JwtService.addClicks({
			link: name,
			geolocation: country,
			referral_source: key,
		})
			.then(() => {})
			.catch((error) => {
				enqueueSnackbar(error?.message, {variant: 'error'});
			})
			.finally(() => {
				localStorage.setItem('ref-name', name);
				navigate('/sign-up');
			});
	};

	useEffect(() => {
		getGeoInfo();
	}, []);

	return (
		<Box className="flex items-center justify-center h-screen w-full">
			<Box className="flex flex-col justify-between px-12 w-full md:w-1/3 md:px-0">
				{/* logo */}
				<Box className="flex justify-center">
					<AfterlibLogo className="h-32" />
				</Box>
				<Paper variant="outlined" className="mt-16 py-16">
					<Typography color="text.primary_30" className="text-center text-20">
						Where did you hear that?
					</Typography>
					<List>
						{Object.keys(sources).map((key, index) => {
							return (
								<StyledListItemButton key={index} onClick={handleClick(key)}>
									<ListItemText primary={sources[key]} />
								</StyledListItemButton>
							);
						})}
					</List>
				</Paper>
			</Box>
		</Box>
	);
}
