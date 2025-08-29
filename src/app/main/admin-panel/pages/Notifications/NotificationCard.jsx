import * as React from 'react';
import {styled} from '@mui/material/styles';
import ArrowForwardIosSharpIcon from '@mui/icons-material/ArrowForwardIosSharp';
import MuiAccordion from '@mui/material/Accordion';
import MuiAccordionSummary from '@mui/material/AccordionSummary';
import MuiAccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import {Box, CircularProgress, Divider, IconButton, Paper, Skeleton} from '@mui/material';
import {selectNotification} from '../../store/notificationSlice';
import EditIcon from '@mui/icons-material/Edit';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import {useFinishNotificationMutation} from '../../api';
import {useDispatch} from 'react-redux';
import {openTopbarNotification} from 'app/store/fuse/topbarNotificationSlice';
import EditNotificationDialog from './EditNotificationDialog';
import StyledIconButton from 'app/shared-components/StyledIconButton';

const Accordion = styled((props) => <MuiAccordion disableGutters elevation={0} square {...props} />)(({theme}) => ({
	border: `1px solid ${theme.palette.divider}`,
	marginBottom: '8px',
	'&:not(:last-child)': {
		borderBottom: 0,
	},
	'&:before': {
		display: 'none',
	},
}));

const AccordionSummary = styled((props) => (
	<MuiAccordionSummary expandIcon={<ArrowForwardIosSharpIcon sx={{fontSize: '0.9rem'}} />} {...props} />
))(({theme}) => ({
	backgroundColor: theme.palette.mode === 'dark' ? theme.palette.background.paper : theme.palette.background.default,
	flexDirection: 'row-reverse',
	'& .MuiAccordionSummary-expandIconWrapper.Mui-expanded': {
		transform: 'rotate(90deg)',
	},
	'& .MuiAccordionSummary-content': {
		marginLeft: theme.spacing(1),
	},
}));

const AccordionDetails = styled(MuiAccordionDetails)(({theme}) => ({
	padding: theme.spacing(2),
	background: theme.palette.background.default,
	border: `1px solid ${theme.palette.background.paper}`,
}));

export default function NotificationCard({notification}) {
	const [finishNotification, {data, isSuccess, isError, isLoading}] = useFinishNotificationMutation();
	const dispatch = useDispatch();
	const [expanded, setExpanded] = React.useState('panel2');
	const [dialog, setDialog] = React.useState({
		open: false,
		data: null,
	});

	const handleClose = () => {
		setDialog({open: false, data: null});
	};
	const handleOpen = (data) => {
		setDialog({
			open: true,
			data: data,
		});
	};

	const handleChange = (panel) => (event, newExpanded) => {
		setExpanded(newExpanded ? panel : false);
	};

	React.useEffect(() => {
		if (isSuccess && !isLoading) {
			dispatch(
				openTopbarNotification({
					variant: 'success',
					message: 'Notification has been finished',
					autoClose: true,
				}),
			);
		}
	}, [isSuccess]);

	return (
		<>
			<EditNotificationDialog open={dialog.open} data={dialog.data} handleClose={handleClose} />
			<Accordion expanded={expanded === 'panel1'} onChange={handleChange('panel1')}>
				<AccordionSummary aria-controls="panel1d-content" id="panel1d-header">
					<Box className="flex items-center justify-between w-full">
						<Box className="flex flex-col">
							<Typography>{notification.title}</Typography>
							<Typography className="text-xs">{notification.type}</Typography>
						</Box>
						<Box className="flex items-center">
							<StyledIconButton
								onClick={(e) => {
									e.stopPropagation();
									handleOpen(notification);
								}}
							>
								<EditIcon />
							</StyledIconButton>
							<StyledIconButton
								onClick={(e) => {
									e.stopPropagation();
									alert(notification.id);
									finishNotification(notification.id);
								}}
								disabled={isLoading}
							>
								{isLoading ? <CircularProgress color="success" size={18} /> : <CheckCircleOutlineIcon />}
							</StyledIconButton>
						</Box>
					</Box>
				</AccordionSummary>
				<AccordionDetails>
					<Typography>{notification.message}</Typography>
					<Divider />
					<Box className="flex flex-col py-10">
						<Typography variant="p" className="text-12">
							Created at:
							<span className="italic"> {notification.createdAt}</span>
						</Typography>
						<Typography variant="p" className="text-12">
							Finished at:
							<span className="italic"> {notification.createdAt}</span>
						</Typography>
					</Box>
				</AccordionDetails>
			</Accordion>
		</>
	);
}

export const NotificationCardSkeleton = () => {
	const size = 40;
	return (
		<Paper variant="rectangular" height={70} className="rounded-0 h-56 p-12 px-20 flex items-center justify-between mb-10">
			<Box>
				<Skeleton variant="rounded" className="h-20 mb-4" width={200} />
				<Skeleton variant="rounded" className="h-12" width={150} />
			</Box>
			<Box className="flex space-x-4">
				<Skeleton variant="rounded" height={size} width={size} />
				<Skeleton variant="rounded" height={size} width={size} />
			</Box>
		</Paper>
	);
};
