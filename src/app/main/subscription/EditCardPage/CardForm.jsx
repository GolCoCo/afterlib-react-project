import React from 'react';
import {Box, Typography, Button} from '@mui/material';
import {useForm, Controller} from 'react-hook-form';
import * as yup from 'yup';
import InputMask from 'react-input-mask';
import {get} from 'lodash';
import {yupResolver} from '@hookform/resolvers/yup';
import valid from 'card-validator';
import HookTextFieldBold, {StyledInput} from 'app/shared-components/HookFormComponents/HookTextFieldBold';
import {ArrowBackIcon, LockIcon} from 'app/shared-components/svgs';
import {Link} from 'react-router-dom';

const StartAdorement = () => {
	return (
		<Box className="mr-16 h-full flex items-center">
			<img src="/assets/afterlib/images/payment-cards/visa.svg" alt="visa card" className="w-20 h-20" />
		</Box>
	);
};

const defaultValues = {
	card_name: '',
	card_number: '',
	expire_date: '12/26',
	cvv: 0,
};

const schema = yup.object().shape({
	card_name: yup
		.string()
		.required('Please enter your card name')
		.test('Validating holder name', (value) => valid.cardholderName(value).isValid)
		.min(4, 'Card name must be minimum 4 charecters long'),
	card_number: yup
		.string()
		.test('test-number', 'Credit card is not valid', (value) => valid.number(value).isValid)
		.required('Please enter your credit card number.'),
	expire_date: yup.string().required('Please enter expiry date (mm/yy)'),
	cvv: yup
		.number()
		// .test("Validating cvv", (value) => valid.cvv(value).isValid)
		// .typeError("Please enter cvv in numbers")
		.required('Plese enter cvv number'),
});

export default function CardForm() {
	const {
		handleSubmit,
		control,
		formState: {errors},
	} = useForm({
		defaultValues,
		resolver: yupResolver(schema),
		mode: 'onChange',
	});

	const onSubmit = (data) => {};

	return (
		<Box>
			<form onSubmit={handleSubmit(onSubmit)} id="edit-card-form">
				<HookTextFieldBold name="card_name" errors={errors} control={control} label="Card holder name" />
				<Box className="flex items-center space-x-16 w-full">
					<Controller
						control={control}
						name="card_number"
						render={({field}) => (
							<Box className="flex flex-col space-y-6 mb-16 h-80 w-full">
								<Typography color="text.secondary" className="text-14 font-bold">
									Card Number
								</Typography>
								<InputMask mask="9999 9999 9999 9999" maskChar=" " alwaysShowMask={false} {...field}>
									{() => (
										<StyledInput
											className="mb-24"
											autoFocus
											error={Boolean(get(errors, 'card_number'))}
											helpertext={get(errors, 'card_number')?.message}
											variant="outlined"
											fullWidth={true}
											color="primary"
											autoComplete="off"
											inputMode="numeric"
											inputProps={{
												pattern: '[0-9]*',
											}}
											InputProps={{
												startAdornment: <StartAdorement />,
											}}
										/>
									)}
								</InputMask>
							</Box>
						)}
					/>

					{/* CVV */}
					<Controller
						control={control}
						name="expire_date"
						render={({field}) => (
							<Box className="flex flex-col space-y-6 mb-16 w-112 h-80">
								<Typography color="text.secondary" className="text-14 font-bold">
									Expire date
								</Typography>
								<InputMask mask="99/99" maskChar="_" alwaysShowMask={false} {...field}>
									{() => (
										<StyledInput
											className="mb-24"
											autoFocus
											error={Boolean(get(errors, 'expire_date'))}
											helpertext={get(errors, 'expire_date')?.message}
											variant="outlined"
											fullWidth
											color="primary"
											autoComplete="off"
											inputMode="numeric"
											inputProps={{
												pattern: '\\d{2}/\\d{2}',
											}}
										/>
									)}
								</InputMask>
							</Box>
						)}
					/>
					<Box className="w-92 h-100">
						<HookTextFieldBold name="cvv" label="CVV" control={control} errors={errors} />
					</Box>
				</Box>
			</form>
			<Typography color="text.primary" className="flex items-center space-x-12 text-14 mt-12">
				<span>
					<LockIcon />
				</span>
				<span>Your card payments will be encrypted by 128-bit SSL</span>
			</Typography>
			<Box className="flex items-center justify-between mt-32">
				<Button color="secondary" variant="outlined" startIcon={<ArrowBackIcon />} className="w-76" LinkComponent={Link} to="/subscription">
					Return
				</Button>
				<Button color="cta" variant="contained" className="w-120" type="submit" form="edit-card-form">
					Save
				</Button>
			</Box>
		</Box>
	);
}
