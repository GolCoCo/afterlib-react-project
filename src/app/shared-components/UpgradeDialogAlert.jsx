import {Button, Typography, Dialog, DialogTitle, DialogContent, DialogActions} from '@mui/material';
import {useDispatch} from 'react-redux';
import {useNavigate} from 'react-router-dom';
import {setShowUpgradePlanModal} from '../main/ads/store/adsSlice';
import {setShowUpgradePlanModal as setShowUpgradePlanModalPage} from '../main/pages-page/store/pagesSlice';

export function DisabledDialogAlert({open, handleCloseDialog, text = 'This option is currently unavailable. It will be coming soon.'}) {
	return (
		<Dialog open={open} onClose={handleCloseDialog} aria-labelledby="form-dialog-title">
			<DialogTitle className="py-8">Warning</DialogTitle>
			<DialogContent className="py-0 mb-0">
				<Typography className="mt-1 mb-16 font-medium text-16">{text}</Typography>
			</DialogContent>
			<DialogActions>
				<Button color="secondary" variant="contained" onClick={handleCloseDialog}>
					Close
				</Button>
			</DialogActions>
		</Dialog>
	);
}

export default function UpgradeDialogAlert({open, handleCloseDialog}) {
	const navigate = useNavigate();
	const dispatch = useDispatch();

	const handleUpgradePlan = () => {
		navigate('/subscription');
		dispatch(setShowUpgradePlanModal(false));
		dispatch(setShowUpgradePlanModalPage(false));
	};

	return (
		<Dialog open={open} onClose={handleCloseDialog} aria-labelledby="form-dialog-title" sx={{zIndex: 10000}}>
			<DialogTitle className="py-8">Warning</DialogTitle>
			<DialogContent className="py-0 mb-0">
				<Typography className="mt-1 mb-16 font-medium text-16">Only available to users with a pro plan</Typography>
			</DialogContent>
			<DialogActions>
				<Button color="secondary" variant="contained" onClick={handleUpgradePlan}>
					Upgrade
				</Button>
				<Button color="secondary" variant="contained" onClick={handleCloseDialog}>
					Close
				</Button>
			</DialogActions>
		</Dialog>
	);
}
