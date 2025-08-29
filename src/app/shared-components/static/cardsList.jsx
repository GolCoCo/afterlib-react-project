import React from 'react';
import {styled} from '@mui/material';

const StyledSpan = styled('div')(({theme}) => ({
	background: theme.palette.cta.main,
	height: '16px',
	borderRadius: '4px',
	fontSize: '8px',
	minWidth: '20px !important',
	fontWeight: 500,
	fontStyle: 'italic',
	color: 'white',
	padding: '2px 4px',
	textAlign: 'center',
	alignItems: 'center',
	paddingBottom: 8,
}));

export const countryList = [
	{
		id: 'visa',
		element: <img src="/assets/afterlib/images/payment-cards/visa.svg" />,
	},
	{
		id: 'master-card',
		element: <img src="/assets/afterlib/images/payment-cards/master.svg" />,
	},
];

export const GetCardIcon = (name) => {
	const card = countryList.find((singleCard) => singleCard.id === name);
	if (!Boolean(card)) {
		return <StyledSpan>{name || 'Test'}</StyledSpan>;
	}
	return card.element;
};
