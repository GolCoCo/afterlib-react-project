import React, {useEffect, useState} from 'react';
import {Box, styled, IconButton, Typography} from '@mui/material';
import {CloseIcon} from './svgs';
import {makeKiroText} from '../utils';
import StyledWebsiteGroup from 'app/shared-components/StyledWebsiteGroup';

export default function SelectedRangeGroup({range, onClose = () => {}, onClick = () => {}, Icon, noLimit, limit, timePeriod}) {
	const [show, setShow] = useState(false);

	useEffect(() => {
		if (Array.isArray(range)) {
			setShow(range.length >= 2);
		}
	}, [range]);
	if (!show || !Boolean(range)) {
		return <></>;
	}

	let title = '';
	let noLimitArray = Array.isArray(noLimit) ? noLimit : [noLimit];
	let timePeriodArray = Array.isArray(timePeriod) ? timePeriod : [timePeriod];
	range.forEach((val, idx) => {
		if (idx % 2 === 0) title += (idx > 0 ? '---' : '') + makeKiroText(val);
		else {
			title += ' - ' + (val === noLimitArray[Math.floor(idx / 2)] ? makeKiroText(val) + '+' : makeKiroText(val));
		}
		if (timePeriod && timePeriodArray.length > 0 && idx % 2 === 1) {
			if (timePeriodArray[Math.floor(idx / 2)] && timePeriodArray[Math.floor(idx / 2)] !== 'all') {
				title += ', ' + timePeriodArray[Math.floor(idx / 2)] + ' days';
			}
		}
	});
	let titleList = title.split('---');

	return (
		<>
			{titleList.map((title, idx) => {
				if (title === '0 to ' + (noLimit ? makeKiroText(noLimitArray[Math.ceil(idx / 2)]) + '+' : makeKiroText(limit)))
					return <Box key={idx}></Box>;
				return (
					<StyledWebsiteGroup className="flex items-center" key={idx}>
						{Icon && <Box className="flex items-center justify-center w-24 h-24 px-4 link-icon rounded-s-8">{Icon}</Box>}

						<Box className="flex items-center h-24 pr-6 gap-2 py-4 space-x-4 font-medium websites-groups rounded-e-8">
							<Typography color="#242424" className="font-medium capitalize cursor-pointer text-12 whitespace-nowrap" onClick={onClick}>
								{title}
							</Typography>
							<Box className="bg-[#F5F5F5] min-w-[1.6rem] h-[1.6rem] flex items-center justify-center rounded-4">
								<IconButton
									className="w-14 h-14 flex items-center px-3 !mr-0"
									onClick={(evt) => {
										evt.stopPropagation();
										evt.preventDefault();
										onClose(idx);
									}}
								>
									<CloseIcon />
								</IconButton>
							</Box>
						</Box>
					</StyledWebsiteGroup>
				);
			})}
		</>
	);
}
