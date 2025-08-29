import React, {useEffect} from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import {CurrentProgressionIcon, DegreeCap, TickSuccessIcon} from 'app/shared-components/svgs';
import {FilterBarsIcon} from 'app/shared-components/svgs';
import {PerformanceIcon} from 'app/shared-components/svgs';
import {ShopIcon} from 'app/shared-components/svgs';
import {LinkIcon} from 'app/shared-components/svgs';
import TutorialVideo from './TutorialVideo';
import {useFinishTourMutation} from '../../../ReactTour/api';
import {useSnackbar} from 'notistack';
import {useNavigate} from 'react-router-dom';

const videos = [
	{
		id: 1,
		name: 'Sort by audience reach',
		Icon: null,
		url: `<div class="wistia_responsive_padding" style="padding:56.25% 0 0 0;position:relative;"><div class="wistia_responsive_wrapper" style="height:100%;left:0;position:absolute;top:0;width:100%;"><div class="wistia_embed wistia_async_c0irmiryhw seo=true videoFoam=true" style="height:100%;position:relative;width:100%"><div class="wistia_swatch" style="height:100%;left:0;opacity:0;overflow:hidden;position:absolute;top:0;transition:opacity 200ms;width:100%;"><img src="https://fast.wistia.com/embed/medias/c0irmiryhw/swatch" style="filter:blur(5px);height:100%;object-fit:contain;width:100%;" alt="" aria-hidden="true" onload="this.parentNode.style.opacity=1;" /></div></div></div></div>`,
		isFinished: true,
		scriptUrl: `https://fast.wistia.com/embed/medias/c0irmiryhw.jsonp`,
	},
	{
		id: 2,
		name: 'Sort by Active ads percentage change',
		Icon: FilterBarsIcon,
		url: `<div class="wistia_responsive_padding" style="padding:56.25% 0 0 0;position:relative;"><div class="wistia_responsive_wrapper" style="height:100%;left:0;position:absolute;top:0;width:100%;"><div class="wistia_embed wistia_async_edh167iga2 seo=true videoFoam=true" style="height:100%;position:relative;width:100%"><div class="wistia_swatch" style="height:100%;left:0;opacity:0;overflow:hidden;position:absolute;top:0;transition:opacity 200ms;width:100%;"><img src="https://fast.wistia.com/embed/medias/edh167iga2/swatch" style="filter:blur(5px);height:100%;object-fit:contain;width:100%;" alt="" aria-hidden="true" onload="this.parentNode.style.opacity=1;" /></div></div></div></div>`,
		isFinished: true,
		scriptUrl: `https://fast.wistia.com/embed/medias/edh167iga2.jsonp`,
	},
	{
		id: 3,
		name: 'Sort by performance',
		Icon: CurrentProgressionIcon,
		url: `<div class="wistia_responsive_padding" style="padding:56.25% 0 0 0;position:relative;"><div class="wistia_responsive_wrapper" style="height:100%;left:0;position:absolute;top:0;width:100%;"><div class="wistia_embed wistia_async_8o7mac967p seo=true videoFoam=true" style="height:100%;position:relative;width:100%"><div class="wistia_swatch" style="height:100%;left:0;opacity:0;overflow:hidden;position:absolute;top:0;transition:opacity 200ms;width:100%;"><img src="https://fast.wistia.com/embed/medias/8o7mac967p/swatch" style="filter:blur(5px);height:100%;object-fit:contain;width:100%;" alt="" aria-hidden="true" onload="this.parentNode.style.opacity=1;" /></div></div></div></div>`,
		isFinished: true,
		scriptUrl: `https://fast.wistia.com/embed/medias/8o7mac967p.jsonp`,
	},
	{
		id: 4,
		name: 'Sort by trending',
		Icon: PerformanceIcon,
		url: `<div class="wistia_responsive_padding" style="padding:56.25% 0 0 0;position:relative;"><div class="wistia_responsive_wrapper" style="height:100%;left:0;position:absolute;top:0;width:100%;"><div class="wistia_embed wistia_async_w4hnuasq4e seo=true videoFoam=true" style="height:100%;position:relative;width:100%"><div class="wistia_swatch" style="height:100%;left:0;opacity:0;overflow:hidden;position:absolute;top:0;transition:opacity 200ms;width:100%;"><img src="https://fast.wistia.com/embed/medias/w4hnuasq4e/swatch" style="filter:blur(5px);height:100%;object-fit:contain;width:100%;" alt="" aria-hidden="true" onload="this.parentNode.style.opacity=1;" /></div></div></div></div>`,
		isFinished: true,
		scriptUrl: `https://fast.wistia.com/embed/medias/w4hnuasq4e.jsonp`,
	},
	{
		id: 5,
		name: 'Pages library',
		Icon: LinkIcon,
		url: `<div class="wistia_responsive_padding" style="padding:56.25% 0 0 0;position:relative;"><div class="wistia_responsive_wrapper" style="height:100%;left:0;position:absolute;top:0;width:100%;"><div class="wistia_embed wistia_async_ouoeoae79u seo=true videoFoam=true" style="height:100%;position:relative;width:100%"><div class="wistia_swatch" style="height:100%;left:0;opacity:0;overflow:hidden;position:absolute;top:0;transition:opacity 200ms;width:100%;"><img src="https://fast.wistia.com/embed/medias/ouoeoae79u/swatch" style="filter:blur(5px);height:100%;object-fit:contain;width:100%;" alt="" aria-hidden="true" onload="this.parentNode.style.opacity=1;" /></div></div></div></div>`,
		isFinished: true,
		scriptUrl: `https://fast.wistia.com/embed/medias/ouoeoae79u.jsonp`,
	},
];

export default function TutorialHomePage() {
	const [finishTour, {data, isSuccess}] = useFinishTourMutation();
	const navigate = useNavigate();
	const {enqueueSnackbar} = useSnackbar();

	useEffect(() => {
		if (!isSuccess) {
			data?.message &&
				enqueueSnackbar(data?.message, {
					variant: `${isSuccess ? 'success' : 'error'}`,
				});
		}
	}, [data]);

	useEffect(() => {
		let script = document.createElement('script');
		script.src = 'https://fast.wistia.com/assets/external/E-v1.js';
		script.async = true;
		document.body.appendChild(script);
		videos.map((video) => {
			script = document.createElement('script');
			script.src = video.scriptUrl;
			script.async = true;
			document.body.appendChild(script);
		});
	}, []);

	const takeTheTour = async () => {
		await finishTour(true);
		navigate(`/ads`);
	};

	return (
		<Box>
			{/* Headings */}
			<Box className="text-center">
				<Typography color="text.secondary" className="text-32 leading-5 font-bold mb-14">
					Guides
				</Typography>
				<Typography color="text.primary" className="text-14 mb-8 leading-5">
					Here, you'll find answers to your questions and learn about the AfterLib interface. It's crucial to watch these videos; otherwise,
					whether you're new or experienced, you'll likely use AfterLib incorrectly most of the time. So, make sure to watch them!
				</Typography>
				{/* <Typography
          color="text.primary"
          className="text-14 mb-8 flex items-center justify-center space-x-4 leading-5"
        >
          <span>You have finished all tutorials</span>
          <span>
            <TickSuccessIcon />
          </span>
        </Typography> */}
			</Box>
			{/* Take a tour section */}
			<Paper className="rounded-8 shadow-0 border-1 p-16 flex flex-col md:flex-row items-center my-32">
				<Box className="flex-1 text-center md:text-left md:w-9/12">
					<Typography color="text.secondary" className="text-18 font-bold leading-5">
						AfterLib interactive guide
					</Typography>
					<Typography color="text.primary" className="text-14 leading-4 py-10">
						Explore the app's features and functionalities in an interactive showcase. Enhance your understanding of the software by taking a
						guided tour.
					</Typography>
				</Box>
				<Box className="md:w-3/12 flex justify-end">
					<Button color="cta" variant="contained" startIcon={<DegreeCap />} onClick={() => takeTheTour()}>
						Take the Tour
					</Button>
				</Box>
			</Paper>
			{videos.map((video, key) => (
				<TutorialVideo video={video} key={key} index={key} />
			))}
		</Box>
	);
}
