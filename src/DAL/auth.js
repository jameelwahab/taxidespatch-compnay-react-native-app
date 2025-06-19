import invokeApi from "../functions/invokeApi";

export const LOGIN = ({ data }) => invokeApi({
	path: "api/app_api/login",
	method: "POST",
	postData: { ...data, type: 1 },
})

export const EMAIL_VERIFY = ({ data }) => invokeApi({
	path: "api/app_api/email_verification",
	method: "POST",
	postData: { ...data, type: 1 },
})

export const CODE_VERIFY = ({ data }) => invokeApi({
	path: "api/app_api/code_verification",
	method: "POST",
	postData: { ...data, type: 1 },
})

export const RESET_PASSWORD = ({ data }) => invokeApi({
	path: "api/app_api/reset_password",
	method: "POST",
	postData: { ...data, type: 1 },
})

export const CHANGE_PASSWORD = ({ data }) => invokeApi({
	path: "api/app_api/change_password",
	method: "PUT",
	postData: { ...data, type: 1 },
})

export const LOGOUT = () => invokeApi({
	path: "api/app_api/logout",
	hasToken,
	headers: {
		"logout_from": "all",
	}
})




