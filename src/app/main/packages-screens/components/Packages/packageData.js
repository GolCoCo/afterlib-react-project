export default [
	{
		name: 'monthly',
		intervalId: 0,
		packages: [
			{
				id: 0,
				name: 'Intro',
				intervalPrice: 1,
				currency: '$',
				trialDays: 3,
				price: 79,
				intervalUnit: 'month',
				fastspringId: 'monthly-basic',
				services: [
					{
						isAvailable: true,
						service: 'Limited 10,000 credits',
					},
					{
						isAvailable: true,
						service: 'Store Tracker: 30 stores',
					},
				],
			},
			{
				id: 1,
				name: 'Basic',
				intervalPrice: 1,
				currency: '$',
				trialDays: 3,
				price: 99,
				intervalUnit: 'month',
				fastspringId: 'monthly-pro',
				services: [
					{
						isAvailable: true,
						service: 'Unlimited credits',
					},
					{
						isAvailable: true,
						service: 'Store Tracker: 65 stores',
					},
				],
			},
			{
				id: 2,
				name: 'Pro',
				intervalPrice: 1,
				currency: '$',
				trialDays: 3,
				price: 299,
				intervalUnit: 'month',
				fastspringId: 'monthly-team',
				services: [
					{
						isAvailable: true,
						service: 'Unlimited credits',
					},
					{
						isAvailable: true,
						service: 'Store Tracker: 125 stores',
					},
					{
						isAvailable: true,
						service: '5 team members (5 different IPs simultaneously)',
					},
				],
			},
			{
				id: 3,
				name: 'Diamond',
				intervalPrice: 1,
				currency: '$',
				trialDays: 3,
				price: 299,
				intervalUnit: 'month',
				fastspringId: 'monthly-team',
				services: [
					{
						isAvailable: true,
						service: 'Unlimited credits',
					},
					{
						isAvailable: true,
						service: 'Store Tracker: 125 stores',
					},
					{
						isAvailable: true,
						service: '5 team members (5 different IPs simultaneously)',
					},
				],
			},
		],
	},
	{
		name: 'annually',
		intervalId: 1,
		packages: [
			{
				id: 0,
				name: 'Intro',
				intervalPrice: 1,
				currency: '$',
				trialDays: 3,
				price: 711,
				intervalUnit: 'month',
				fastspringId: 'annual-basic',
				services: [
					{
						isAvailable: true,
						service: 'Limited 10,000 credits',
					},
					{
						isAvailable: true,
						service: 'Store Tracker: 30 stores',
					},
				],
			},
			{
				id: 1,
				name: 'Basic',
				intervalPrice: 1,
				currency: '$',
				trialDays: 3,
				price: 891,
				intervalUnit: 'month',
				fastspringId: 'annual-pro',
				services: [
					{
						isAvailable: true,
						service: 'Unlimited credits',
					},
					{
						isAvailable: true,
						service: 'Store Tracker: 65 stores',
					},
				],
			},
			{
				id: 2,
				name: 'Pro',
				intervalPrice: 1,
				currency: '$',
				trialDays: 3,
				price: 2691,
				intervalUnit: 'month',
				fastspringId: 'annual-team',
				services: [
					{
						isAvailable: true,
						service: 'Unlimited credits',
					},
					{
						isAvailable: true,
						service: 'Store Tracker: 125 stores',
					},
					{
						isAvailable: true,
						service: '5 team members (5 different IPs simultaneously)',
					},
				],
			},
			{
				id: 3,
				name: 'Diamond',
				intervalPrice: 1,
				currency: '$',
				trialDays: 3,
				price: 2691,
				intervalUnit: 'month',
				fastspringId: 'annual-team',
				services: [
					{
						isAvailable: true,
						service: 'Unlimited credits',
					},
					{
						isAvailable: true,
						service: 'Store Tracker: 125 stores',
					},
					{
						isAvailable: true,
						service: '5 team members (5 different IPs simultaneously)',
					},
				],
			},
		],
	},
];
