import {useState, useEffect} from 'react';
import {Dialog, Card, Typography, styled} from '@mui/material';
import {Box} from '@mui/system';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import Avatar from '@mui/material/Avatar';

export default function WelcomePopUp({handleWelcomePopUpClose}) {
	const [open, setOpen] = useState(true);

	const StyledImg = styled('img')(() => ({
		width: '24px',
		height: '24px',
	}));

	const StyledButton = styled('button')(() => ({
		backgroundColor: '#50CD89',
		color: '#12121F',
		padding: '16px',
		width: 'fit-content',
		borderRadius: '12px',
		fontWeight: '700',
	}));

	const handleClose = async () => {
		setOpen(false);
		handleWelcomePopUpClose();
	};
	return (
		<Dialog open={open}>
			<img src="/assets/images/cards/welcomePop.png" className="w-full" />
			<Box className="p-24 text-center">
				<Typography className="text-24 font-bold text-black">Welcome to the AfterLib!</Typography>
				<Typography className="text-18 mt-8 font-normal text-black">
					You're about to explore a range of powerful features
				</Typography>
				{/* <Typography className="text-2xl font-bold text-black">Welcome to the AfterLib 2.0</Typography>
				<Typography className="text-md mt-6 font-normal">
					We have updated platform and enhanced overall experience for your daily activity! Explore updated library with a radically better
					platform{' '}
				</Typography>
				<List className="leading-3">
					<ListItem className="px-0 pb-6">
						<ListItemAvatar className="min-w-min">
							<StyledImg src="/assets/images/etc/welcomeBullet1.png" className="rounded-md" />
						</ListItemAvatar>
						<Typography className="font-semibold px-4">Reworked filters</Typography>
					</ListItem>

					<ListItem className="px-0 pb-6">
						<ListItemAvatar className="min-w-min">
							<StyledImg src="/assets/images/etc/welcomeBullet2.png" className="rounded-md" />
						</ListItemAvatar>
						<Typography className="font-semibold px-4">Shortcuts for filters</Typography>
					</ListItem>

					<ListItem className="px-0 pb-6">
						<ListItemAvatar className="min-w-min">
							<StyledImg src="/assets/images/etc/welcomeBullet3.png" className="rounded-md" />
						</ListItemAvatar>
						<Typography className="font-semibold px-4">Improved readability</Typography>
					</ListItem>

					<ListItem className="px-0 pb-6">
						<ListItemAvatar className="min-w-min">
							<StyledImg src="/assets/images/etc/welcomeBullet4.png" className="rounded-md" />
						</ListItemAvatar>
						<Typography className="font-semibold px-4">Professional ad's overview</Typography>
					</ListItem>
				</List> */}

				<StyledButton variant="contained" onClick={handleClose} className='mt-24'>
					Great, let's explore
				</StyledButton>
			</Box>
		</Dialog>
	);
}
