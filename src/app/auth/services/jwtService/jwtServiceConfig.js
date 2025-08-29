const jwtServiceConfig = {
	signIn: '/user/login',
	signUp: '/user/register',
	confirm: '/user/confirm',
	resendConfimation: '/user/resend_confirmation',
	refreshToken: '/user/refresh_token',
	forgetPassword: '/user/forgot_password',
	resetPassword: '/user/reset_password',
	updateUser: 'api/auth/user/update',
	confirmInvitation: '/confirm-invitation',
	signUpWithInvitation: '/user/register-with-invitation',
	verifyDevice: '/user/verify_device',
	resendVerifyDeviceEmail: '/user/resend_device_verify_email',
};

export default jwtServiceConfig;
