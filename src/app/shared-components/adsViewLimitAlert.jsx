import {Button, Typography, Dialog, DialogTitle, DialogContent, DialogActions} from '@mui/material';

export default function AdsViewLimitDialog({open, handleCloseDialog}) {
	return (
		<Dialog open={open} onClose={handleCloseDialog} aria-labelledby="form-dialog-title">
			<DialogTitle className="">Warning</DialogTitle>
			<DialogContent className="">
				<Typography className="text-16 font-bold mt-24 mb-16">Ads view limit exceeded!</Typography>
			</DialogContent>
			<DialogActions>
				<Button color="secondary" variant="contained" onClick={handleCloseDialog}>
					Close
				</Button>
			</DialogActions>
		</Dialog>
	);
}
