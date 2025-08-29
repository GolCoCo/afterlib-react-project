import React, {useEffect, useState} from 'react';
import {useNavigate, useParams} from 'react-router-dom';
import axios from 'axios';
import {useSnackbar} from 'notistack';
import {Box, List, ListItemButton, ListItemText, Paper, Typography, styled} from '@mui/material';

import AfterlibLogo from 'app/shared-components/AfterlibLogo';
import ServiceCard from 'app/shared-components/ServicesPageComponents/ServiceCard';
import {
	ServiceCheckIcon,
	ServiceClockIcon,
	ServiceDesktopIcon,
	ServiceDiamondIcon,
	ServiceDollarIcon,
	ServiceRocketLaunchIcon,
	ServiceStarIcon,
	ServiceThunderIcon,
	ServiceTrophyIcon,
} from 'app/shared-components/svgs';
import FusePageSimple from '@fuse/core/FusePageSimple';

const Root = styled(FusePageSimple)(({theme}) => ({
	'& .FusePageSimple-header': {
		backgroundColor: theme.palette.background.paper,
		borderBottomWidth: 1,
		borderStyle: 'solid',
		borderColor: theme.palette.divider,
	},
	'& .FusePageSimple-toolbar': {},
	'& .FusePageSimple-content': {},
	'& .FusePageSimple-sidebarHeader': {},
	'& .FusePageSimple-sidebarContent': {},
}));

export default function ServicesPage() {
	const navigate = useNavigate();
	const {name} = useParams();
	const {enqueueSnackbar} = useSnackbar();

	return (
		<Root
			content={
				<div className="w-full p-[8px]">
					<Box>
						<img alt="services-banner" src="/assets/afterlib/images/services/banner.svg" className="w-full" />
					</Box>
					<div className="flex justify-center flex-col items-center font-600 text-[18px] mt-[16px]">
						<p>We are known for our transparency and integrity, and many of you have asked about the tools and services we trust.</p>
						<p>Below is a list of a few that we or our close friends have been using for a long time. We only recommend things that we've</p>
						<p>personally used or where we know the people behind them well. We might add more to this list in the future.</p>
					</div>
					<div className="flex mt-[16px] md:flex-row flex-col">
						<Box className="flex flex-col sm:w-full md:w-3/6 flex-wrap gap-[8px] md:mr-[16px]">
							<ServiceCard
								data={{
									title: 'USADrop',
									subTitle: 'Fullfilment service',
									serviceIconPath: '/assets/afterlib/images/services/usa-drop.webp',
									description: (
										<p>
											Sam and his team are well-known in the high-level dropshipping community. Whether you're an OG familiar with Wiio or a newbie who
											has heard of USADrop, you should know that Sam is a trusted figure in the dropshipping space.
										</p>
									),
									fullDesc: (
										<span>
											<p>
												Sam and his team are well-known in the high-level dropshipping community. Whether you're an OG familiar with Wiio or a newbie
												who has heard of USADrop, you should know that Sam is a trusted figure in the dropshipping space. While I haven't fulfilled huge
												volume with him personally since I've had my own supplier from day one, four of my Ecom colleagues who each do seven figures
												monthly and two Afterlib users doing $300k-$500k monthly have been working with him for over four years. He flew from China and
												I met him personally in Germany to form my own opinion, and I can confidently recommend him as a legitimate supplier with
												extensive experience.
											</p>
											<p className="font-800 mt-10">Key features</p>
											<p>• Competitive & Transparent Pricing</p>
											<p>• Transparent & Honest Quality Checks</p>
											<p>• Fast Delivery</p>
											<p>• Warehouses in the US/UK/EU/CA/AU</p>
											<p>• Automated Fulfillment</p>
											<p>• Branding and Customization</p>
											<p>• Ready to Scale</p>
										</span>
									),
									specialOffer: `To start our partnership on the right foot, we have negotiated something for you. You will receive VIP Support and
										a $300 coupon to use on all your orders with USADrop. For every item they fulfill for you, a part of the total amount will be
										deducted until the $300 is fully used.`,
									specs: [
										{
											title: 'Used by 8-Figures Ecom Friends of me since years',
											icon: <ServiceStarIcon />,
										},
										{
											title: 'Very good pricing',
											icon: <ServiceDollarIcon />,
										},
										{
											title: 'Fast communication',
											icon: <ServiceThunderIcon />,
										},
									],
									link: 'https://t.usadrop.com/p/MjA3Njgx',
								}}
							></ServiceCard>
							<ServiceCard
								data={{
									title: 'My supplier',
									subTitle: 'Fullfilment service',
									serviceIconPath: '/assets/afterlib/images/services/my-supplier.png',
									description: (
										<p>
											Those who work with my supplier and her team know she's a true insider in the industry. She's selective about her
											collaborations—you need at least 20 orders daily and a track record of success. Trust me, she has you covered for everything you
											can think of.
										</p>
									),
									fullDesc: (
										<span>
											<p>
												Those who work with my supplier and her team know she's a true insider in the industry. She's selective about her
												collaborations—you need at least 20 orders daily and a track record of success. Trust me, she has you covered for everything you
												can think of.
											</p>
											<p className="mt-10">
												After six years and 8-figures in revenue in the e-commerce game, I can confidently say, for me, there's no better supplier out
												there. She is like family to me; I built my fortune with her from my first order until now, and I fully recommend her. If a
												product isn’t available in good quality, she tells you not to sell it because she cares about your payment gateway accounts.
												It's not always about the prices; it's about the whole package she brings to the table.
											</p>
											<p className="mt-10">
												Five Afterlib users already work with her, and two of them have built their brands with her help, now achieving $10k days. Many
												of my friends have scaled multiple shops with her assistance. Her communication speed might not be the best initially, but as
												with many things, the more orders you place, the better her communication will be.
											</p>
											<p className="font-800 mt-10">Key features</p>
											<p>
												<ul>
													<ol> • Competitive & Transparent Pricing</ol>
													<ol> • Transparent & Honest Quality Checks</ol>
													<ol> • Fast Deliver</ol>
													<ol> • US/EU Warehouses (for bulk orders)</ol>
													<ol> • Automated Fulfillment</ol>
													<ol> • Amazon FBA Service</ol>
													<ol> • Ready to Scale</ol>
												</ul>
											</p>
										</span>
									),
									specs: [
										{
											title: 'Fullfilled +1000000 Orders for me and friends since 2018',
											icon: <ServiceStarIcon />,
										},
										{
											title: '100% honest and transparent ',
											icon: <ServiceCheckIcon />,
										},
										{
											title: 'Ready to Scale',
											icon: <ServiceRocketLaunchIcon />,
										},
									],
								}}
							></ServiceCard>
							<ServiceCard
								data={{
									title: 'Shrine Solution',
									subTitle: 'Fullfilment service',
									serviceIconPath: '/assets/afterlib/images/services/shrine-solutions.png',
									description: (
										<p>
											Shrine Solutions is a leading company specializing in premium Shopify themes. They provide advanced, feature-rich themes designed
											to enhance the functionality and aesthetics of Shopify stores.
										</p>
									),
									fullDesc: (
										<span>
											<p>
												Shrine Solutions is a leading company specializing in premium Shopify themes. They provide advanced, feature-rich themes
												designed to enhance the functionality and aesthetics of Shopify stores. Shrine Solutions focuses on offering high-quality,
												customizable themes that cater to various business needs, helping store owners create a professional and engaging online
												presence. Their themes are known for their flexibility, ease of use, and seamless integration with Shopify, making them a
												popular choice among e-commerce businesses looking to upgrade their online stores.
											</p>
										</span>
									),
									specialOffer: 'Save 20% instead of just 10% with the code Afterlib20',
									specs: [
										{
											title: 'One time payment',
											icon: <ServiceStarIcon />,
										},
										{
											title: 'Super fast loading speeds',
											icon: <ServiceThunderIcon />,
										},
										{
											title: 'Super customizable',
											icon: <ServiceDiamondIcon />,
										},
									],
									link: 'https://shrinesolutions.com/discount/AFTERLIB20?ref=afterlib',
								}}
							></ServiceCard>
						</Box>
						<Box className="flex flex-col sm:w-full md:w-3/6 flex-wrap gap-[8px]">
							<ServiceCard
								data={{
									title: 'KH Brokers',
									subTitle: 'Broker For Dropshipping & D2C Brands',
									serviceIconPath: '/assets/afterlib/images/services/kh-broker.jpeg',
									description: (
										<div>
											<p>Attention Shopify Store Owners</p>
											<p className="mt-5">If you're no longer interested in running your store or if you fancy a big payday, listen up.</p>
											<p className="mt-5">
												Our recommended partner, KH Brokers, currently has over 150 potential investors actively looking to buy Shopify stores,
												including those involved in dropshipping.
											</p>
										</div>
									),
									fullDesc: (
										<div>
											<p className="font-800"> Attention Shopify Store Owners</p>

											<p className="mt-10">If you're no longer interested in running your store or if you fancy a big payday, listen up.</p>
											<p className="mt-5">
												Our recommended partner, KH Brokers, currently has over 150 potential investors actively looking to buy Shopify stores,
												including those involved in dropshipping.
											</p>
											<p className="mt-10">Requirements for selling your store:</p>
											<p>• Minimum age of 4 months</p>
											<p>• Minimum total revenue of $30,000</p>
											<p>• Active status (no dead stores)</p>
											<p>• Profitable</p>
											<p className="mt-10">If your store meets these requirements, they are confident that they can sell it!</p>
										</div>
									),
									specialOffer: `Mention Afterlib to pay up to 3% less broker commission. Scale products you find on Afterlib and sell your store with KH Brokers after a few months. I helped multiple Afterlib users
										already selling a Store through them. Don’t miss out on this opportunity to cash in on your hard work!`,
									specs: [
										{
											title: 'Easy to work with',
											icon: <ServiceStarIcon />,
										},
										{
											title: 'Fast Execution ',
											icon: <ServiceThunderIcon />,
										},
										{
											title: 'Transparent & Trustworthy',
											icon: <ServiceCheckIcon />,
										},
									],
									link: 'https://form.typeform.com/to/nxSkAr0e',
								}}
							></ServiceCard>
							<ServiceCard
								data={{
									title: 'Disputifier',
									subTitle: 'Chargeback Prevention',
									serviceIconPath: '/assets/afterlib/images/services/disputifier.webp',
									description: (
										<div>
											<p>Attention Shopify Store Owners</p>
											<p className="mt-5">
												Tired of dealing with chargebacks? Want to focus more on growing your business instead of fighting disputes? Listen up.
											</p>
											<p className="mt-5">
												Our recommended partner, Disputifier, offers an automated solution to handle and prevent chargebacks, making your life easier
												and boosting your revenue.
											</p>
										</div>
									),
									fullDesc: (
										<span>
											<p className="font-800"> Attention Shopify Store Owners</p>
											<p className="mt-10">
												Tired of dealing with chargebacks? Want to focus more on growing your business instead of fighting disputes? Listen up.
											</p>
											<p className="mt-10">
												Our recommended partner, Disputifier, offers an automated solution to handle and prevent chargebacks, making your life easier
												and boosting your revenue. We use them ourselves, and let me tell you, life is so much calmer. It's a no-brainer service. Plus,
												the owner is a cool guy, and we should support honest and useful tools.
											</p>

											<p className="mt-10 font-800">Features of Disputifier:</p>

											<p className="mt-3">
												Automated Chargeback Responses: Custom responses generated and submitted automatically to increase your dispute win rate.
											</p>

											<p className="mt-3">Chargeback Alerts: Prevent chargebacks on autopilot with instant alerts and refunds.</p>

											<p className="mt-3">Fraud Prevention: AI-powered tools to detect and prevent fraudulent orders.</p>

											<p className="mt-3">Order Not Received Prevention: Proactively manage and resolve shipping issues to reduce disputes.</p>

											<p className="mt-10 font-800">Why Choose Disputifier?</p>

											<p className="mt-3">Success-Based Pricing: Only pay when they recover your revenue. No setup or monthly fees.</p>

											<p className="mt-3">Detailed Evidence: Comprehensive and dynamic responses with all necessary evidence points.</p>

											<p className="mt-3">Integration: Works seamlessly with all e-commerce platforms and payment processors.</p>

											<p className="mt-10">Forget about chargebacks and let Disputifier handle them for you.</p>
										</span>
									),
									specialOffer: `Mention Afterlib in their Livechat to get priority support and 15% off for the first 6 months.`,
									specs: [
										{
											title: 'Great support',
											icon: <ServiceCheckIcon />,
										},
										{
											title: 'Easy to implement',
											icon: <ServiceThunderIcon />,
										},
										{
											title: 'Must-have Service',
											icon: <ServiceStarIcon />,
										},
									],
									link: 'https://disputifier.typeform.com/to/MAC4FQNr',
								}}
							></ServiceCard>
							<ServiceCard
								data={{
									title: 'Hongkong Setup',
									subTitle: 'Payment Solutions',
									serviceIconPath: '/assets/afterlib/images/services/openstore.svg',
									description: (
										<p>
											If you know me personally, you know my morals but also if you don’t know me you see that we are the only tool that does not try
											to mislead you with fake claims or fake data. I can help you with an HK Setup (HK Ltd/Bank Accounts like Airwallex, PayPal HK
											with Account Manager, CC & multiple other APMs like Klarna/Ideal, and much more).
										</p>
									),
									fullDesc: (
										<span>
											<p>
												If you know me personally, you know my morals but also if you don’t know me you see that we are the only tool that does not try
												to mislead you with fake claims or fake data.
											</p>
											<p className="mt-2">
												I can help you with an HK Setup (HK Ltd/Bank Accounts like Airwallex, PayPal HK with Account Manager, CC & multiple other APMs
												like Klarna/Ideal, and much more). I have been setting these up since early 2019, long before most people even knew it existed I
												was the first in the industry to establish these connections through my Chinese friends. I was also the first foreign
												dropshipper allowed to test Airwallex, thanks to my connections with the old General Manager of Airwallex. The service isn't
												free and costs a few thousand dollars, depending on which services you need.
											</p>

											<p className="mt-2">Contact us if you have questions and want to set up your own structure. </p>
											<p className="mt-2">
												PS: You know what's fascinating? The guys who are making big money by selling HK Setups? Well, guess where they got their
												information from. :)
											</p>
										</span>
									),
									specs: [
										{
											title: 'Used by High Level Ecom Entrepreneurs',
											icon: <ServiceTrophyIcon />,
										},
										{
											title: 'Reliable & great support',
											icon: <ServiceCheckIcon />,
										},
										{
											title: 'Easy to work with',
											icon: <ServiceStarIcon />,
										},
									],
								}}
							></ServiceCard>
						</Box>
					</div>
				</div>
			}
			scroll="content"
		/>
	);
}
