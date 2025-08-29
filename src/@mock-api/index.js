import './api/auth-api';
import './api/notifications-api';
import history from '@history';
import mock from './mock';

mock.onAny().passThrough();

if (import.meta.env.NODE_ENV === 'development' && module?.hot?.status() === 'apply') {
	const {pathname} = history.location;
	history.push('/loading');
	history.push({pathname});
}
