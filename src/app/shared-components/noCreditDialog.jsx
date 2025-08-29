import {useState} from 'react';
import {Button, Typography, Dialog, DialogTitle, DialogContent, DialogActions, Box} from '@mui/material';
import {CloseIconBig} from 'app/shared-components/svgs';
import Card from '@mui/material/Card';
import IconButton from '@mui/material/IconButton';
import CardContent from '@mui/material/CardContent';
import styled from 'styled-components';
import {openTidio} from 'app/utils/index';

const StyledCard = styled('div')(() => ({
	display: 'flex',
	columnGap: '7px',
	width: 'fit-content',
	border: '1px solid lightgrey',
	borderRadius: '4px',
	padding: '5px 10px',
	fontWeight: 500,
	fontSize: '14px',
}));

const StyledButton = styled('a')(() => ({
	backgroundColor: '#50CD89',
	color: '#12121F !important',
	marginTop: '30px',
	width: '100%',
	fontSize: '20px',
	fontWeight: '700',
	height: '56px',
	borderRadius: '10px',
	textDecoration: 'none !important',
	display: 'flex',
	justifyContent: 'center',
	alignItems: 'center',
	cursor: 'pointer',
}));

const StyledIconButton = styled(IconButton)(({theme}) => ({
	padding: '8px',
	borderRadius: '8px',
	background: '#f1f1f1',
	position: 'relative',
	left: '255px',
	alignItems: 'center',
	width: '40px',
	height: '40px',
	':hover': {backgroundColor: 'white'},
}));

export default function NoCreditDialog({open, subModel, limitReached}) {
	const [flag, setFlag] = useState(open);
	const handleClose = () => {
		setFlag(false);
	};
	return (
		<Dialog
			open={flag}
			onClose={handleClose}
			aria-labelledby="form-dialog-title"
			fullWidth={true}
			sx={{
				'& .MuiBackdrop-root': {backgroundColor: 'rgba(255, 255, 255, 0.9)'},
				'& .MuiPaper-root': {boxShadow: 'none', textAlign: 'center'},
			}}
		>
			<DialogTitle className="">
				<Box>
					<StyledIconButton className="w-32 h-32" onClick={handleClose}>
						<CloseIconBig />
					</StyledIconButton>
				</Box>
				{subModel < 4 && !limitReached ? (
					<>
						<Typography className="text-32 font-bold" sx={{color: '#12121F'}}>
							You've hit the monthly credit limit
						</Typography>
						<Typography variant="text-18">
							Credit limit is reached, but your potential isn't.
							<br />
							Upgrade your plan to have access to
						</Typography>
					</>
				) : (
					<>
						<Typography className="text-32 font-bold" sx={{color: '#12121F'}}>
							Usage threshold is reached
						</Typography>
						<Typography variant="text-18">
							Usage threshold specified by internal policy reached.
							<br />
							Please get in touch with support for further assistance
						</Typography>
					</>
				)}
			</DialogTitle>
			<DialogContent className="">
				<Box sx={{display: 'flex', columnGap: '5px', padding: '2px 20px'}}>
					<StyledCard>
						<img src="assets/images/etc/Point.png" />
						Advanced filters
					</StyledCard>
					<StyledCard>
						<img src="assets/images/etc/Point.png" />
						Unlimited favourites
					</StyledCard>
					<StyledCard>
						<img src="assets/images/etc/Point.png" />
						Up to 200 000 views
					</StyledCard>
				</Box>
				<Box sx={{display: 'flex', columnGap: '5px', padding: '2px  20px', justifyContent: 'center'}}>
					<StyledCard>
						<img src="assets/images/etc/Point.png" />
						Team space
					</StyledCard>
					<StyledCard>
						<img src="assets/images/etc/Point.png" />
						Priority support
					</StyledCard>
				</Box>
				{subModel < 4 && !limitReached ? (
					<StyledButton href="/subscription-packages">Upgrade Your Plan</StyledButton>
				) : (
					<StyledButton onClick={openTidio}>Contact Support</StyledButton>
				)}
				<Box sx={{marginTop: '20px'}}>
					<Typography variant="text-18">Dive into the data and make your business thrive!</Typography>
				</Box>
			</DialogContent>
		</Dialog>
	);
}
