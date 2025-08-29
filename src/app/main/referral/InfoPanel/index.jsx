import React, {useState} from 'react';
import {Paper, Typography, Box, Divider, Popover, styled, Button} from '@mui/material';
import {ClickIcon, ReferralStarIcon, UniqueClickIcon, GrayUserIcon, HelpIcon, GrayHelpIcon, PlusIcon} from 'app/shared-components/svgs';
import ReactCountryFlag from 'react-country-flag';

const PopoverPaper = styled(Paper)(({theme}) => ({
	position: 'relative',
	'&::before': {
		backgroundColor: 'white',
		content: '""',
		display: 'block',
		position: 'absolute',
		width: 12,
		height: 12,
		top: -6,
		transform: 'rotate(45deg)',
		left: 'calc(50%)',
		borderLeft: `1px solid ${theme.palette.divider}`,
		borderTop: `1px solid ${theme.palette.divider}`,
	},
}));

const sources = {
	SOCIAL_MEDIA: 'Social media',
	WEBSITE: 'Technologies',
	EMAIL_CAMPAIGN: 'Email campaign',
	OTHER: 'Other',
};

export default function InfoPanel({statisticsInfo}) {
	const [helpIcon, setHelpIcon] = useState(<GrayHelpIcon />);
	const [anchorEl, setAnchorEl] = useState(null);
	const [endIndex, setEndIndex] = useState(5);

	const handleMouseEnter = (event) => {
		setHelpIcon(<HelpIcon />);
		setAnchorEl(event.currentTarget);
	};

	const handleMouseLeave = () => {
		setHelpIcon(<GrayHelpIcon />);
		setAnchorEl(null);
	};

	const handleShow = () => {
		setEndIndex(endIndex + 5);
	};

	const open = Boolean(anchorEl);

	return (
		<Paper variant="outlined" className="flex">
			<Box className="p-16 w-full md:w-3/12">
				<Box className="flex mb-8 justify-between items-center">
					<Box className="flex items-center">
						<ClickIcon />
						<Typography color="text.primary_30" className="font-bold text-16 ml-4">
							Clicks
						</Typography>
					</Box>
					{/* <Box
            aria-owns={open ? "mouse-over-popover" : undefined}
            aria-haspopup="true"
            onMouseEnter={handleMouseEnter}
            // onMouseLeave={handleMouseLeave}
          >
            {helpIcon}
          </Box> */}
				</Box>
				<Typography color="text.secondary" className="text-16 font-bold">
					{statisticsInfo?.total_clicks}
				</Typography>
			</Box>

			<Divider orientation="vertical" flexItem />

			<Box className="p-16 w-full md:w-3/12">
				<Box className="flex mb-8 items-center">
					<UniqueClickIcon />
					<Typography color="text.primary_30" className="font-bold text-16 ml-4">
						Unique clicks
					</Typography>
				</Box>
				<Typography color="text.secondary" className="text-16 font-bold">
					{statisticsInfo?.total_unique_clicks}
				</Typography>
			</Box>

			<Divider orientation="vertical" flexItem />

			<Box className="p-16 w-full md:w-3/12">
				<Box className="flex mb-8 items-center">
					<GrayUserIcon />
					<Typography color="text.primary_30" className="font-bold text-16 ml-4">
						Sign ups
					</Typography>
				</Box>
				<Typography color="text.secondary" className="text-16 font-bold">
					{statisticsInfo?.signupCounts}
				</Typography>
			</Box>

			<Divider orientation="vertical" flexItem />

			<Box className="p-16 w-full md:w-3/12">
				<Box className="flex mb-8 items-center">
					<ReferralStarIcon />
					<Typography color="text.primary_30" className="font-bold text-16 ml-4">
						Active subscribers
					</Typography>
				</Box>
				<Typography color="text.secondary" className="text-16 font-bold">
					{statisticsInfo?.countActiveSubscription}
				</Typography>
			</Box>

			<Popover
				id="mouse-over-popover"
				PaperProps={{
					style: {
						width: '282px',
						backgroundColor: 'transparent',
						paddingTop: '10px',
						position: 'relative',
					},
					variant: 'none',
					onMouseEnter: () => {},
				}}
				open={open}
				anchorEl={anchorEl}
				anchorOrigin={{
					vertical: 'bottom',
					horizontal: 'left',
				}}
				transformOrigin={{
					vertical: 'top',
					horizontal: 'center',
				}}
				onMouseLeave={handleMouseLeave}
				onClose={handleMouseLeave}
				disableRestoreFocus
			>
				<PopoverPaper variant="outlined">
					<Box className="flex justify-between py-10 px-12">
						<Typography>Overall clicks</Typography>
						<Typography>{statisticsInfo?.total_clicks}</Typography>
					</Box>
					<Divider />
					<Box className="p-4">
						<Box className="px-8 pt-8 pb-4">
							<Typography color="text.primary_30" className="text-10">
								Geography of clicks
							</Typography>
						</Box>
						{statisticsInfo?.clicks_per_location.slice(0, endIndex).map((click, key) => (
							<Box key={key} className="flex justify-between px-8 py-6">
								<Box className="flex items-center space-x-6">
									<ReactCountryFlag countryCode={click.location} svg />
									<Typography>
										{click.location != 'string' && click.location && new Intl.DisplayNames(['en'], {type: 'region'}).of(click.location)}
									</Typography>
								</Box>
								<Typography className="">
									{parseInt(statisticsInfo?.total_clicks) === 0
										? 0
										: ((parseInt(click.clicks) / parseInt(statisticsInfo?.total_clicks)) * 100).toFixed(2)}
									%
								</Typography>
							</Box>
						))}
						<Button startIcon={<PlusIcon />} className="w-full justify-start" onClick={handleShow}>
							Show 5 more
						</Button>
					</Box>
					<Divider />
					<Box className="p-4">
						<Box className="px-8 pt-8 pb-4">
							<Typography color="text.primary_30" className="text-10">
								Referred from
							</Typography>
						</Box>
						{statisticsInfo?.clicks_per_source.map((click, key) => (
							<Box key={key} className="flex justify-between px-8 py-6">
								<Typography>{sources[click.referral_source]}</Typography>
								<Typography className="">{((parseInt(click.clicks) / parseInt(statisticsInfo?.total_clicks)) * 100).toFixed(2)}%</Typography>
							</Box>
						))}
					</Box>
				</PopoverPaper>
			</Popover>
		</Paper>
	);
}
