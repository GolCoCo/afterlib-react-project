import {fetchBaseQuery} from '@reduxjs/toolkit/query/react';
import JwtService from '../auth/services/jwtService';

const customFetchBaseQuery = fetchBaseQuery({
	baseUrl: import.meta.env.REACT_APP_API_URL,
	prepareHeaders: (headers) => {
		if (JwtService.getAccessToken()) {
			headers.set('Authorization', `Bearer ${JwtService.getAccessToken()}`);
		} else {
			headers.delete('Authorization');
		}
		return headers;
	},
	validateStatus: (response, result) => {
		if (response.status === 401) {
			localStorage.removeItem('jwt_access_token');
			window.location.href = '/';
		}

		return response.status.toString().startsWith('2');
	},
});

export default customFetchBaseQuery;
