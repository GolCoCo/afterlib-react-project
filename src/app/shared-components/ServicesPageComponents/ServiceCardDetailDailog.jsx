import React, {useState, useEffect} from 'react';
import PropTypes from 'prop-types';
import {Button, Dialog, DialogTitle, DialogContent, DialogActions} from '@mui/material';
import {CloseServiceCardDialogIcon, ServiceClockIcon, ServiceDesktopIcon, ServiceInfoIcon, ServiceRocketLaunchIcon} from '../svgs';
import AliceCarousel from 'react-alice-carousel';
const responsive = {
	superLargeDesktop: {
		// the naming can be any, depends on you.
		breakpoint: {max: 4000, min: 3000},
		items: 1,
		partialVisibilityGutter: -100,
	},
	desktop: {
		breakpoint: {max: 3000, min: 1024},
		items: 1,
		partialVisibilityGutter: 100,
	},
	tablet: {
		breakpoint: {max: 1024, min: 464},
		items: 1,
	},
	mobile: {
		breakpoint: {max: 464, min: 0},
		items: 1,
	},
};
const ServiceCardDetailDialog = ({onConfirm, onCancel, isOpen, data}) => {
	const handleClose = () => {
		onCancel();
	};

	const handleConfirm = () => {
		if (onConfirm) {
			onConfirm(data?.link);
		}
		onCancel();
	};

	const handleCancel = () => {
		if (onCancel) {
			onCancel();
		}
	};

	return (
		<div>
			<Dialog open={isOpen} onClose={handleClose} className="font-['Roboto'] text-[14px] leading-[20px] font-[400] text-[#12121F] ">
				<DialogTitle className="border-solid border-b-[1px] border-[#ECEFF5] p-[16px]">
					<div className="p-[0px] flex items-center">
						<img
							src={data?.serviceIconPath}
							alt=""
							className="box-border md:w-[64px] md:h-[64px] sm:w-[62px] sm:h-[62px] rounded-[8px] border-solid border-[1px] border-[#ECEFF5]"
						/>
						<div className="mx-32 flex flex-col">
							<span className="text-[24px] leading-[40px] font-[700] text-[#12121F]">{data?.title}</span>
							<div className="text-[12px] leading-[16px] font-[400] flex flex-row gap-[4px]">
								<div>{data?.subTitle}</div> <ServiceInfoIcon />
							</div>
						</div>
					</div>
					<button
						className="w-[40px] h-[40px] right-[8px] top-[8px] bg-[#F5F5FA] rounded-[8px] absolute flex flex-row items-center justify-center p-[8px] min-h-[40px] max-h-[40px]"
						onClick={handleClose}
					>
						<CloseServiceCardDialogIcon className="m-[12px]" />
					</button>
				</DialogTitle>
				<DialogContent className="p-0 border-solid border-b-[1px] border-[#ECEFF5]">
					{data.specs && data.specs.length ? (
						<div className="flex border-solid border-b-[1px] border-[#ECEFF5]">
							<div className="py-[12px] flex flex-col w-full">
								<AliceCarousel
									mouseTracking
									items={data?.specs.map((_, specKey) => (
										<div className="gap-[5px] flex w-fit pl-[24px]  pr-[15px] items-center cursor-pointer" key={specKey}>
											<div className="mt-[4px]">{_.icon}</div>
											<div className="px-[0px] pt-[6px]">
												<span className="font-[500] select-none">{_.title}</span>
											</div>
										</div>
									))}
									autoWidth
									infinite
									autoPlay
									animationType="fadeout"
									autoPlayInterval={1000}
									animationDuration={1000}
									disableButtonsControls
									disableDotsControls
									swipeDelta={"10px"}
								/>
							</div>
						</div>
					) : (
						<></>
					)}
					{data.specialOffer && (
						<div className="bg-[#F5F5FA] rounded-[16px] p-[16px] mx-[24px] mt-[24px]">
							<p className="font-800 text-[16px]">Special Offer</p>
							<p className="font-500 text-[15px] mt-[4px]">{data.specialOffer}</p>
						</div>
					)}
					<div className="mx-[24px]  mt-[24px] font-[500]">{data.fullDesc}</div>
				</DialogContent>
				<DialogActions className="p-[24px] flex items-center justify-center">
					<Button
						disabled={!data.link}
						onClick={handleConfirm}
						variant="contained"
						color="cta"
						className="px-[16px] py-[24px] w-full text-[18px] font-[700]"
					>
						Check Service & Get Offer
					</Button>
				</DialogActions>
			</Dialog>
		</div>
	);
};

export default ServiceCardDetailDialog;
