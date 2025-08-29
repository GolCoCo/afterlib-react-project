import i18next from 'i18next';
import ar from './navigation-i18n/ar';
import en from './navigation-i18n/en';
import tr from './navigation-i18n/tr';
import {
	AdminPanelIcon,
	CollectionsIcon,
	PresetsIcon,
	ThreadsIcon,
	TutorialIcon,
	UpdatesIcon,
	DollarIcon,
	AfterHelperIcon,
	HomePageIcon,
} from './NavIcons';

i18next.addResourceBundle('en', 'navigation', en);
i18next.addResourceBundle('tr', 'navigation', tr);
i18next.addResourceBundle('ar', 'navigation', ar);

const navigationConfig = [
	{
		id: 'homepage-component',
		title: 'Explore',
		type: 'item',
		icon: 'heroicons-outline:star',
		Icon: HomePageIcon,
		url: 'home',
	},
	{
		id: 'collections-component',
		title: 'Collections',
		type: 'item',
		icon: 'heroicons-outline:star',
		Icon: CollectionsIcon,
		url: 'mylibrary',
	},
	{
		id: 'Presets-component',
		title: 'Presets',
		type: 'item',
		icon: 'heroicons-outline:star',
		Icon: PresetsIcon,
		url: 'presets',
	},
	{
		id: 'Threads-component',
		title: 'Threads',
		type: 'item',
		icon: 'heroicons-outline:star',
		Icon: ThreadsIcon,
		url: 'threads',
	},
	{
		id: 'Updates-component',
		title: 'Updates',
		type: 'item',
		icon: 'heroicons-outline:star',
		Icon: UpdatesIcon,
		url: 'updates',
	},
	{
		id: 'AfterHelper-component',
		title: 'After Helper',
		type: 'item',
		icon: 'heroicons-outline:star',
		Icon: AfterHelperIcon,
		url: 'afterHelper',
	},
	{
		id: 'admin-component',
		title: 'Admin Panel',
		type: 'collapse',
		accessors: ['admin'],
		icon: 'heroicons-outline:star',
		Icon: AdminPanelIcon,
		children: [
			{
				id: 'admin-panel-users',
				title: 'Users',
				type: 'item',
				icon: 'heroicons-outline:star',
				url: 'admin-panel/users',
			},
			{
				id: 'admin-panel-adPages',
				title: 'Pages',
				type: 'item',
				icon: 'heroicons-outline:star',
				url: 'admin-panel/adPages',
			},
			{
				id: 'admin-panel-websites',
				title: 'Websites',
				type: 'item',
				icon: 'heroicons-outline:star',
				url: 'admin-panel/collections',
			},
			{
				id: 'admin-panel-collections-keywords',
				title: 'Keywords',
				type: 'item',
				icon: 'heroicons-outline:star',
				url: 'admin-panel/keywords',
			},
			{
				id: 'admin-panel-notifications',
				title: 'Notifications',
				type: 'item',
				icon: 'heroicons-outline:bell',
				url: 'admin-panel/notifications',
			},
			{
				id: 'admin-panel-partnerlinks',
				title: 'PartnerLinks',
				type: 'item',
				icon: 'heroicons-outline:bell',
				url: 'admin-panel/partnerlinks',
			},
			{
				id: 'admin-panel-adminActivityLogs',
				title: 'Activity Logs',
				type: 'item',
				icon: 'heroicons-outline:bell',
				url: 'admin-panel/adminActivityLogs',
			},
		],
	},
];

export default navigationConfig;
