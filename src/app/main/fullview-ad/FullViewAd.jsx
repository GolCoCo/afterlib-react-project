import React, {useState, useEffect} from 'react';
import axios from 'axios';
import {useLocation} from 'react-router-dom';
import FusePageSimple from '@fuse/core/FusePageSimple';
import { Box, useTheme, styled } from '@mui/material';
import HiddenSuccessToast from 'app/shared-components/HiddenSuccessToast';
import CollectionNew from 'app/shared-components/collectionPageComponents/CollectionNew';
import FullViewContent from './FullViewContent';

export default function FullViewAd() {
	const theme = useTheme();
	const location = useLocation();
	const [allCardData, setAllCardData] = useState([]);
	const [cardData, setCardData] = useState(null);
	const searchParams = new URLSearchParams(location.search);
	const adId = searchParams.get('adId') ?? undefined;
	const collationId = searchParams.get('collation_id') ?? undefined;
	const affiliateLink = searchParams.get('affiliate_link');

	const Root = styled(FusePageSimple)(({theme}) => ({
		'& .FusePageSimple-header': {
			backgroundColor: theme.palette.background.paper,
			borderBottomWidth: 1,
			borderStyle: 'solid',
			borderColor: theme.palette.divider,
		},
		'& .FusePageSimple-toolbar': {},
		'& .FusePageSimple-content': {
			maxWidth: 'none !important',
		},
		'& .FusePageSimple-sidebarHeader': {},
		'& .FusePageSimple-sidebarContent': {},
	}));

	useEffect(() => {
		async function fetchData() {
			try {
				let data = JSON.stringify({
					adId: adId,
					collationId,
				});

				let config = {
					method: 'post',
					maxBodyLength: Infinity,
					url: `${import.meta.env.REACT_APP_API_URL}/shared_ad`,
					headers: {
						'Content-Type': 'application/json',
					},
					data: data,
				};

				const response = await axios.request(config);
				const cardItems = response.data.data.items;

				let filteredCardData = [];
				cardItems.forEach((item) => {
					if (item.id === adId || item.collationId === collationId) {
						setCardData(item);
					} else {
						filteredCardData.push(item);
					}
				});
				setAllCardData(filteredCardData);
			} catch (error) {
				console.log(error);
			}
		}

		fetchData();
	}, [adId, location.search]);

	return (
		<Root
			id="scrollableDiv"
			content={
				<Box className="w-full my-36">
					<FullViewContent cardData={cardData} allCardData={allCardData} affiliateLink={affiliateLink} />
					<HiddenSuccessToast type='adsLibrary' />
					<CollectionNew />
				</Box>
			}
			scroll="content"
		/>
	);
}