import {Box, Button, styled} from '@mui/material';
import React, {useState} from 'react';
import ServiceCardDetailDialog from './ServiceCardDetailDailog';
import {ServiceClockIcon, ServiceDesktopIcon, ServiceInfoIcon, ServiceRocketLaunchIcon} from '../svgs';

export const ServiceReadMoreButton = styled(Button)({
	background: '#ECEFF5',
	// boxShadow: '0px 0px 0.5px rgba(0, 0, 0, 0.64), 0px 0px 0.5px rgba(0, 0, 0, 0.4), 0px 0.5px 0.8px rgba(10, 19, 53, 0.08)',
	borderRadius: '12px',
	height: '56px',
	maxHeight: '56px',
	margin: '0 auto',
	padding: '16px 24px',
	fontSize: '18px',
	lineHeight: '24px',
	textAlign: 'center',
	fontWeight: 700,
	color: '#3E3E66',
	border: '0px solid #FFF',
});

export default ({data}) => {
	const [detailDialog, setDetailDialog] = useState({
		open: false,
	});

	const handleClickReadMore = () => {
		setDetailDialog({open: true});
	};

	const handleClickCancel = () => {
		setDetailDialog({open: false});
	};

	const handleViewService = (link) => {
		if (link) {
			var newTab = window.open(link, '_blank');
			newTab.focus();
		}
	};

	return (
		<Box className="rounded-lg bg-white h-fit border-solid border-[1px] border-[#ECEFF5] font-['Roboto'] text-[14px] leading-[20px] font-[400] text-[#12121F] subpixel-antialiased">
			{detailDialog.open && (
				<ServiceCardDetailDialog
					title={'Dialog'}
					message={'Dialog'}
					onCancel={handleClickCancel}
					isOpen={true}
					data={data}
					onConfirm={handleViewService}
				/>
			)}
			<div className="px-[40px] pt-[40px] pb-[24px] flex items-center border-solid border-b-[1px] border-[#ECEFF5]">
				<img
					src={data?.serviceIconPath}
					alt=""
					className="box-border w-[123px] h-[123px] rounded-[8px] border-solid border-[1px] border-[#ECEFF5]"
				/>
				<div className="mx-32 flex flex-col">
					<span className="text-[32px] leading-[40px] font-[700] text-[#12121F]">{data?.title}</span>
					<div className="text-[12px] leading-[16px] font-[400] flex flex-row gap-[4px]">
						<div>{data?.subTitle}</div> <ServiceInfoIcon />
					</div>
				</div>
			</div>
			<div className="flex border-solid border-b-[1px] border-[#ECEFF5]">
				<div
					className={`px-[24px] pt-[24px] pb-[40px] ${
						data.specs && data.specs.length ? 'w-3/6' : 'w-full'
					} flex flex-col border-solid border-r-[1px] font-[450] border-[#ECEFF5] max-h-[200px] min-h-[200px] overflow-hidden`}
				>
					{data?.description}
				</div>
				{data.specs && data.specs.length ? (
					<div className="pl-[24px] pr-[40px] py-[24px] w-3/6 flex flex-col">
						{data?.specs.map((_, specKey) => (
							<div
								className={
									specKey == 0
										? 'border-solid border-b-[1px] border-[#ECEFF5] gap-[16px] flex'
										: specKey != data.specs.length - 1
										? 'border-solid border-b-[1px] border-[#ECEFF5] ty-[16px] gap-[16px] flex'
										: 'gap-[16px] flex'
								}
								key={specKey}
							>
								<div className={specKey == 0 ? '' : 'mt-[14px]'}>{_.icon}</div>
								<div
									className={
										specKey == 0 ? 'px-[0px] pt-[2px] pb-[16px]' : specKey != data.specs.length - 1 ? 'px-[0px] py-[16px]' : 'px-[0px] pt-[16px]'
									}
								>
									<span className="font-[450]">{_.title}</span>
								</div>
							</div>
						))}
					</div>
				) : (
					<></>
				)}
			</div>
			<div className="p-[40px] flex border-solid border-b-[1px] border-[#ECEFF5]">
				<ServiceReadMoreButton fullWidth={true} onClick={handleClickReadMore} onCancel={handleClickCancel}>
					Read More
				</ServiceReadMoreButton>
			</div>
		</Box>
	);
};
