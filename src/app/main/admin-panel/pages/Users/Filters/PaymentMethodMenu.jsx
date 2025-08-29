import React, {useState} from 'react';
import {Box, Divider, styled, Button, Typography} from '@mui/material';

import {selectUsers, setPaymentMethodFilter, togglePaymentMethodFilter} from '../../../store/userSlice';

import {HoverMenu, StyledMenuItem} from 'app/shared-components/StyleMenuComponents';
import {paymentMethodData} from 'app/shared-components/static/adminFilterData';
import StyledCheckBox from 'app/shared-components/StyledCheckbox';
import {useDispatch, useSelector} from 'react-redux';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import StyledBox from 'app/shared-components/StyledPaletteBox';
import StyledButton from 'app/shared-components/StyledAdvancedFilterButton';

const PaymentMethodItem = ({paymentMethod, selectedMethods, disabled}) => {
	const dispatch = useDispatch();
	return (
		<StyledMenuItem
			className={`flex items-center justify-between h-32 ${disabled ? 'opacity-80' : ''}`}
			disabled={disabled}
			onClick={() => !disabled && dispatch(setPaymentMethodFilter(paymentMethod.name))}
		>
			<Box className="flex items-center space-x-12">
				<span>{paymentMethod.label}</span>
			</Box>
			<Box className={`flex justify-between`}>
				<StyledCheckBox checked={selectedMethods.indexOf(paymentMethod.name) > -1} className="px-0" />
			</Box>
		</StyledMenuItem>
	);
};
const MenuCard = () => {
	const {paymentMethods: selectedMethods} = useSelector(selectUsers);
	const [search, setSearch] = useState('');
	const dispatch = useDispatch();
	return (
		<Box>
			<StyledBox className="flex p-4 cursor-pointer">
				<StyledButton
					className="flex items-center justify-start w-full sm:h-72 border-b-1 py-6 px-8"
					startIcon={
						<FilterAltIcon>
							<FilterAltIcon />
						</FilterAltIcon>
					}
					sx={{padding: 0}}
				>
					<Typography className="font-medium text-14" color="#50CD89">
						Payment Method
					</Typography>
				</StyledButton>
				<StyledCheckBox
					indeterminate={!!(selectedMethods && selectedMethods.length && selectedMethods.length !== paymentMethodData.length)}
					checked={selectedMethods && selectedMethods.length === paymentMethodData.length}
					className="px-4"
					onClick={() => dispatch(togglePaymentMethodFilter())}
				/>
			</StyledBox>
			<Divider />
			<Box className="p-4">
				<Box className="my-6 mx-8"></Box>
				{paymentMethodData.map((paymentMethod, key) => (
					<PaymentMethodItem paymentMethod={paymentMethod} key={key} selectedMethods={selectedMethods} disabled={false} />
				))}
			</Box>
		</Box>
	);
};

export const PaymentMethodMenu = ({open, handleClose, anchorEl, parentMenuItemRef, ...props}) => {
	return <HoverMenu {...{open, handleClose, anchorEl, parentMenuItemRef, ...props}} MenuCard={() => <MenuCard />} />;
};
