import React, {useState, useEffect} from 'react';
import PropTypes from 'prop-types';
import {Button, Dialog, DialogTitle, DialogContent, DialogActions} from '@mui/material';

const AlertDialog = ({title, message, confirmText, cancelText, onConfirm, onCancel, isOpen}) => {
	const [open, setOpen] = useState(isOpen);

	useEffect(() => {
		setOpen(isOpen);
	}, [isOpen]);

	const handleOpen = () => {
		setOpen(true);
	};

	const handleClose = () => {
		if (onCancel) {
			onCancel();
		}
		setOpen(false);
	};

	const handleConfirm = () => {
		if (onConfirm) {
			onConfirm();
		}
		setOpen(false);
	};

	const handleCancel = () => {
		if (onCancel) {
			onCancel();
		}
		setOpen(false);
	};

	return (
		<div>
			<Dialog open={open} onClose={handleClose}>
				<DialogTitle>{title}</DialogTitle>
				<DialogContent>
					<p>{message}</p>
				</DialogContent>
				<DialogActions>
					<Button onClick={handleConfirm} variant="contained" color="error">
						{confirmText}
					</Button>
					<Button onClick={handleCancel} variant="contained" color="primary">
						{cancelText}
					</Button>
				</DialogActions>
			</Dialog>
		</div>
	);
};

AlertDialog.propTypes = {
	title: PropTypes.string.isRequired,
	message: PropTypes.string.isRequired,
	confirmText: PropTypes.string,
	cancelText: PropTypes.string,
	onConfirm: PropTypes.func,
	onCancel: PropTypes.func,
	isOpen: PropTypes.bool.isRequired,
};

AlertDialog.defaultProps = {
	confirmText: 'Confirm',
	cancelText: 'Cancel',
	onConfirm: null,
	onCancel: null,
};

export default AlertDialog;
