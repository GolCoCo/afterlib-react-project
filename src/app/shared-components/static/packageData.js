export const BasicFilterTip = [
	'Simple filtering options.',
	'Ideal for quick and straightforward searches.',
	'Limited customization features.',
	'Limited Filters help you find general information easily.',
];

export const AdvancedFilterTip = [
	'Robust filtering capabilities.',
	'Tailored for in-depth and precise searches.',
	'Offers access to advertorial and funnel filters.',
	'Advanced filters empower you to fine-tune your search results for specific needs.',
];

export const TeamMemberTip = ['+$39 member/month'];

export default [
	{
		name: 'monthly',
		intervalId: 0,
		packages: [
			{
				id: 2,
				name: 'Intro',
				isVisible: false,
				intervalPrice: 1,
				currency: '$',
				trialDays: 3,
				price: 9,
				intervalUnit: 'month',
				fastspringId: 'monthly-intro',
				description: "If you're not sure and you want to give us a try",
				services: [
					{
						isAvailable: true,
						service: '1000 Credits',
					},
					{
						isAvailable: true,
						service: 'Full Library Access',
					},
					{
						isAvailable: true,
						service: '1,000 unique ads/pages',
					},
					{
						isAvailable: true,
						service: 'Limited Filters',
						question: true,
						detail: BasicFilterTip,
					},
					{
						isAvailable: false,
						service: 'Team Space for $39 a month',
					},
					{
						isAvailable: false,
						service: 'Priority Support',
					},
				],
			},
			{
				id: 2.1,
				name: 'Starter',
				isVisible: true,
				intervalPrice: 1,
				currency: '$',
				trialDays: 3,
				price: 49,
				intervalUnit: 'month',
				fastspringId: 'monthly-starter',
				description: "If you're not sure and you want to give us a try",
				services: [
					{
						isAvailable: true,
						service: '1000 Credits',
						cardOnly : true
					},
					{
						isAvailable: true,
						service: 'Full Library Access',
						tableOnly : true
					},
					{
						isAvailable: true,
						service: '5,000 unique ads/pages',
						tableOnly : true
					},
					{
						isAvailable: true,
						service: 'Limited Filters',
						question: true,
						detail: BasicFilterTip,
					},
					{
						isAvailable: false,
						service: 'No Team Space',
					},
					{
						isAvailable: false,
						service: 'No Priority Support',
					},
				],
			},
			{
				id: 3,
				name: 'Basic',
				isVisible: true,
				intervalPrice: 1,
				currency: '$',
				trialDays: 3,
				price: 89,
				intervalUnit: 'month',
				fastspringId: 'monthly-basic',
				description: 'Get started with essential tools',
				services: [
					{
						isAvailable: true,
						service: '10 000 Credits',
						cardOnly : true
					},
					{
						isAvailable: true,
						service: 'Full Library Access',
						tableOnly : true
					},
					{
						isAvailable: true,
						service: '10,000 unique ads/pages',
						tableOnly : true
					},
					{
						isAvailable: true,
						service: 'Limited Filters',
						question: true,
						detail: BasicFilterTip,
					},
					{
						isAvailable: false,
						service: 'Team Space for $39 a month',
					},
					{
						isAvailable: false,
						service: 'No Priority Support',
					},
				],
			},
			{
				id: 4,
				name: 'Pro',
				isVisible: true,
				intervalPrice: 1,
				currency: '$',
				trialDays: 3,
				price: 119,
				intervalUnit: 'month',
				fastspringId: 'monthly-pro',
				description: 'The ultimate advertising solution',
				services: [
					{
						isAvailable: true,
						service: '100 000 Credits',
						cardOnly : true
					},
					{
						isAvailable: true,
						service: 'Full Library Access',
						tableOnly : true
					},
					{
						isAvailable: true,
						service: 'Unlimited unique ads/pages',
						tableOnly : true
					},
					{
						isAvailable: true,
						service: 'Advanced filters',
						question: true,
						detail: AdvancedFilterTip,
					},
					{
						isAvailable: true,
						service: '1 Team Space',
						detail: TeamMemberTip,
						question: true,
					},
					{
						isAvailable: false,
						service: 'No Priority Support',
					},
				],
			},
			{
				id: 5,
				name: 'Team',
				isVisible: true,
				intervalPrice: 1,
				currency: '$',
				trialDays: 3,
				price: 299,
				intervalUnit: 'month',
				fastspringId: 'monthly-team',
				description: 'For those who want everything',
				services: [
					{
						isAvailable: true,
						service: '200 000 Credits',
						cardOnly : true
					},
					{
						isAvailable: true,
						service: 'Full Library Access',
						tableOnly : true
					},
					{
						isAvailable: true,
						service: 'Unlimited unique ads/pages',
						tableOnly : true
					},
					{
						isAvailable: true,
						service: 'Advanced filters',
						question: true,
						detail: AdvancedFilterTip,
					},
					{
						isAvailable: true,
						service: '3 Team Space',
						question: true,
						detail: TeamMemberTip,
					},
					{
						isAvailable: true,
						service: 'Priority Support',
					},
				],
			},
			{
				id: 6,
				name: 'Diamond',
				isVisible: false,
				intervalPrice: 1,
				currency: '$',
				trialDays: 3,
				price: 499,
				intervalUnit: 'month',
				fastspringId: 'monthly-diamond',
				description: 'For those who want everything',
				services: [
					{
						isAvailable: true,
						service: 'Full Library Access',
					},
					{
						isAvailable: true,
						service: 'Unlimited unique ads/pages',
					},
					{
						isAvailable: true,
						service: 'Advanced filters',
						question: true,
						detail: AdvancedFilterTip,
					},
					{
						isAvailable: true,
						service: '4 team member',
						question: true,
						detail: TeamMemberTip,
					},
					{
						isAvailable: true,
						service: 'Priority Support',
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
				id: 2,
				name: 'Intro',
				isVisible: false,
				intervalPrice: 1,
				currency: '$',
				trialDays: 3,
				price: 81,
				intervalUnit: 'year',
				fastspringId: 'annual-intro',
				description: "If you're not sure and you want to give us a try",
				services: [
					{
						isAvailable: true,
						service: 'Full Library Access',
					},
					{
						isAvailable: true,
						service: '1,000 unique ads/pages',
					},
					{
						isAvailable: true,
						service: 'Limited Filters',
						question: true,
						detail: BasicFilterTip,
					},
					{
						isAvailable: false,
						service: 'Team Space for $39 a month',
					},
					{
						isAvailable: false,
						service: 'No Priority Support',
					},
				],
			},
			{
				id: 2.1,
				name: 'Starter',
				isVisible: true,
				intervalPrice: 1,
				currency: '$',
				trialDays: 3,
				price: 441,
				intervalUnit: 'year',
				fastspringId: 'annual-starter',
				description: "If you're not sure and you want to give us a try",
				services: [
					{
						isAvailable: true,
						service: '1000 Credits',
						cardOnly : true
					},
					{
						isAvailable: true,
						service: 'Full Library Access',
						tableOnly : true
					},
					{
						isAvailable: true,
						service: '5,000 unique ads/pages',
						tableOnly : true
					},
					{
						isAvailable: true,
						service: 'Limited Filters',
						question: true,
						detail: BasicFilterTip,
					},
					{
						isAvailable: false,
						service: 'No Team Space',
					},
					{
						isAvailable: false,
						service: 'No Priority Support',
					},
				],
			},
			{
				id: 3,
				name: 'Basic',
				isVisible: true,
				intervalPrice: 1,
				currency: '$',
				trialDays: 3,
				price: 801,
				intervalUnit: 'year',
				fastspringId: 'annual-basic',
				description: 'Get started with essential tools',
				services: [
					{
						isAvailable: true,
						service: '10 000 Credits',
						cardOnly : true
					},
					{
						isAvailable: true,
						service: 'Full Library Access',
						tableOnly : true
					},
					{
						isAvailable: true,
						service: '10,000 unique ads/pages',
						tableOnly : true
					},
					{
						isAvailable: true,
						service: 'Limited Filters',
						question: true,
						detail: BasicFilterTip,
					},
					{
						isAvailable: false,
						service: 'Team Space for $39 a month',
					},
					{
						isAvailable: false,
						service: 'No Priority Support',
					},
				],
			},
			{
				id: 4,
				name: 'Pro',
				isVisible: true,
				intervalPrice: 1,
				currency: '$',
				trialDays: 3,
				price: 1071,
				intervalUnit: 'year',
				fastspringId: 'annual-pro',
				description: 'The ultimate advertising solution',
				services: [
					{
						isAvailable: true,
						service: '100 000 Credits',
						cardOnly : true
					},
					{
						isAvailable: true,
						service: 'Full Library Access',
						tableOnly : true
					},
					{
						isAvailable: true,
						service: 'Unlimited unique ads/pages',
						tableOnly : true
					},
					{
						isAvailable: true,
						service: 'Advanced filters',
						question: true,
						detail: AdvancedFilterTip,
					},
					{
						isAvailable: true,
						service: '1 Team Space',
						question: true,
						detail: TeamMemberTip,
					},
					{
						isAvailable: false,
						service: 'No Priority Support',
					},
				],
			},
			{
				id: 5,
				name: 'Team',
				isVisible: true,
				intervalPrice: 1,
				currency: '$',
				trialDays: 3,
				price: 2691,
				intervalUnit: 'year',
				fastspringId: 'annual-team',
				description: 'For those who want everything',
				services: [
					{
						isAvailable: true,
						service: '200 000 Credits',
						cardOnly : true
					},
					{
						isAvailable: true,
						service: 'Full Library Access',
						tableOnly : true
					},
					{
						isAvailable: true,
						service: 'Unlimited unique ads/pages',
						tableOnly : true
					},
					{
						isAvailable: true,
						service: 'Advanced filters',
						question: true,
						detail: AdvancedFilterTip,
					},
					{
						isAvailable: true,
						service: '3 Team Space',
						question: true,
						detail: TeamMemberTip,
					},
					{
						isAvailable: true,
						service: 'Priority Support',
					},
				],
			},
			{
				id: 6,
				name: 'Diamond',
				isVisible: false,
				intervalPrice: 1,
				currency: '$',
				trialDays: 3,
				price: 4941,
				intervalUnit: 'year',
				fastspringId: 'annual-diamond',
				description: 'For those who want everything',
				services: [
					{
						isAvailable: true,
						service: 'Full Library Access',
					},
					{
						isAvailable: true,
						service: 'Unlimited unique ads/pages',
					},
					{
						isAvailable: true,
						service: 'Advanced filters',
						question: true,
						detail: AdvancedFilterTip,
					},
					{
						isAvailable: true,
						service: '4 team member',
						question: true,
						detail: TeamMemberTip,
					},
					{
						isAvailable: true,
						service: 'Priority Support',
					},
				],
			},
		],
	},
];
